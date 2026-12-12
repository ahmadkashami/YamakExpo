export type AppEnvironment = 'development' | 'integration' | 'test' | 'production';

const APPROVED_PRODUCTION_API_BASE_URL = 'https://yamak-kw.com/api/mobile/v1/';
const APPROVED_LOCAL_INTEGRATION_API_BASE_URL = 'http://127.0.0.1:8000/api/mobile/v1/';

const ALLOWED_ENVIRONMENTS: readonly AppEnvironment[] = ['development', 'integration', 'test', 'production'];

function normalizeBaseUrl(value: string): string {
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    throw new Error('YAMAK API config: EXPO_PUBLIC_API_URL is required.');
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error('YAMAK API config: EXPO_PUBLIC_API_URL is malformed.');
  }

  if (parsed.username || parsed.password) {
    throw new Error('YAMAK API config: API URL must not contain credentials.');
  }
  if (parsed.search || parsed.hash) {
    throw new Error('YAMAK API config: API URL must not contain query or fragment.');
  }

  const pathname = parsed.pathname.endsWith('/') ? parsed.pathname : `${parsed.pathname}/`;
  return `${parsed.origin}${pathname}`;
}

function resolveAppEnvironment(value: string | undefined): AppEnvironment {
  const normalized = (value ?? '').trim().toLowerCase();
  if (!normalized) {
    throw new Error('YAMAK API config: EXPO_PUBLIC_APP_ENV is required (development|integration|test|production).');
  }
  if ((ALLOWED_ENVIRONMENTS as readonly string[]).includes(normalized)) {
    return normalized as AppEnvironment;
  }
  throw new Error(`YAMAK API config: unknown EXPO_PUBLIC_APP_ENV "${normalized}".`);
}

function assertAllowedApiDestination(env: AppEnvironment, apiBaseUrl: string): string {
  if (env === 'production') {
    if (apiBaseUrl !== APPROVED_PRODUCTION_API_BASE_URL) {
      throw new Error('YAMAK API config: production requires the approved production API URL.');
    }
    return apiBaseUrl;
  }

  // development/integration/test: fixed guarded local backend only.
  if (apiBaseUrl !== APPROVED_LOCAL_INTEGRATION_API_BASE_URL) {
    throw new Error('YAMAK API config: non-production environments require the approved local integration API URL (http://127.0.0.1:8000/api/mobile/v1/).');
  }
  return apiBaseUrl;
}

export function resolveApiConfig(env: NodeJS.ProcessEnv = process.env): {
  appEnv: AppEnvironment;
  apiBaseUrl: string;
} {
  const appEnv = resolveAppEnvironment(env.EXPO_PUBLIC_APP_ENV);
  const apiBaseUrl = assertAllowedApiDestination(appEnv, normalizeBaseUrl(env.EXPO_PUBLIC_API_URL ?? ''));
  return { appEnv, apiBaseUrl };
}

// Backward-compatible export kept for existing callers; no production fallback.
export function resolveApiBaseUrl(envValue: string | undefined = process.env.EXPO_PUBLIC_API_URL): string {
  const appEnv = resolveAppEnvironment(process.env.EXPO_PUBLIC_APP_ENV);
  return assertAllowedApiDestination(appEnv, normalizeBaseUrl(envValue ?? ''));
}

const resolved = resolveApiConfig(process.env);

export const APP_ENV: AppEnvironment = resolved.appEnv;
export const API_BASE_URL = resolved.apiBaseUrl;

export function getApiConfig(): { appEnv: AppEnvironment; apiBaseUrl: string } {
  return { appEnv: APP_ENV, apiBaseUrl: API_BASE_URL };
}

export function buildApiUrl(path: string, baseUrl: string = API_BASE_URL): string {
  const trimmedPath = path.trim();
  if (trimmedPath.length === 0) {
    return baseUrl;
  }

  const root = normalizeBaseUrl(baseUrl);
  const rootUrl = new URL(root);

  const isAbsoluteLike = /^[a-zA-Z][a-zA-Z\d+.-]*:/.test(trimmedPath) || trimmedPath.startsWith('//');
  let resolvedUrl: URL;
  try {
    resolvedUrl = isAbsoluteLike ? new URL(trimmedPath) : new URL(trimmedPath.replace(/^\/+/, ''), root);
  } catch {
    throw new Error('YAMAK API config: API path is malformed.');
  }

  if (resolvedUrl.username || resolvedUrl.password) {
    throw new Error('YAMAK API config: API URL must not contain credentials.');
  }
  if (resolvedUrl.hash) {
    throw new Error('YAMAK API config: API URL must not contain a fragment.');
  }
  if (resolvedUrl.protocol !== 'http:' && resolvedUrl.protocol !== 'https:') {
    throw new Error('YAMAK API config: unsupported API URL scheme.');
  }
  if (resolvedUrl.origin !== rootUrl.origin || !resolvedUrl.pathname.startsWith(rootUrl.pathname)) {
    throw new Error('YAMAK API config: resolved API URL is outside the approved API base path.');
  }

  // Return normalized resolved URL; query params are preserved for legitimate API use.
  return resolvedUrl.toString();
}

export function validateApiConfigForStartup(env: NodeJS.ProcessEnv = process.env): { appEnv: AppEnvironment; apiBaseUrl: string } {
  return resolveApiConfig(env);
}
