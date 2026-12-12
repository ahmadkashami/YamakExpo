#!/usr/bin/env node
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const args = process.argv.slice(2);
const envNameArg = args.find((a) => a.startsWith('--env='));
const requestedEnv = (envNameArg ? envNameArg.slice('--env='.length) : (process.env.EXPO_PUBLIC_APP_ENV || '')).trim().toLowerCase();
const allowed = new Set(['development', 'integration', 'test', 'production']);
const approvedProduction = 'https://yamak-kw.com/api/mobile/v1/';
const approvedLocal = 'http://127.0.0.1:8000/api/mobile/v1/';

function parseDotenv(filePath) {
  const out = {};
  if (!existsSync(filePath)) return { exists: false, values: out };
  const text = readFileSync(filePath, 'utf8');
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#') || !line.includes('=')) continue;
    const idx = line.indexOf('=');
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    out[key] = value;
  }
  return { exists: true, values: out };
}

function normalizeBaseUrl(value) {
  const trimmed = (value || '').trim();
  if (!trimmed) return { ok: false, error: 'EXPO_PUBLIC_API_URL is required.' };
  let url;
  try { url = new URL(trimmed); } catch { return { ok: false, error: 'EXPO_PUBLIC_API_URL is malformed.' }; }
  if (url.username || url.password) return { ok: false, error: 'API URL must not contain credentials.' };
  if (url.search || url.hash) return { ok: false, error: 'API URL must not contain query or fragment.' };
  const pathname = url.pathname.endsWith('/') ? url.pathname : `${url.pathname}/`;
  return { ok: true, value: `${url.origin}${pathname}` };
}

function validate(appEnv, apiUrl) {
  if (!allowed.has(appEnv)) return { ok: false, error: `EXPO_PUBLIC_APP_ENV must be one of development|integration|test|production (got "${appEnv || 'missing'}").` };
  const norm = normalizeBaseUrl(apiUrl);
  if (!norm.ok) return norm;
  if (appEnv === 'production') {
    if (norm.value !== approvedProduction) return { ok: false, error: 'Production requires the approved production API URL.' };
    return { ok: true, value: norm.value };
  }
  if (norm.value !== approvedLocal) return { ok: false, error: 'Non-production requires the approved local integration API URL (http://127.0.0.1:8000/api/mobile/v1/).' };
  return { ok: true, value: norm.value };
}

function candidateFilesForEnv(env) {
  if (env === 'development') return ['.env.development', '.env'];
  return [`.env.${env}`];
}

const candidates = requestedEnv ? candidateFilesForEnv(requestedEnv) : ['.env'];
const selected = candidates.map((name) => ({ name, ...parseDotenv(path.join(root, name)) })).find((c) => c.exists) || { name: candidates[0], exists: false, values: {} };
const envFile = selected.name;
const parsed = { exists: selected.exists, values: selected.values };
const fileAppEnv = (parsed.values.EXPO_PUBLIC_APP_ENV || '').trim().toLowerCase();
const fileApiUrl = parsed.values.EXPO_PUBLIC_API_URL || '';

const report = {
  check: 'yamak-expo-env-check',
  requestedEnv: requestedEnv || null,
  selectedEnvFile: envFile,
  candidateEnvFiles: candidates,
  envFileExists: parsed.exists,
  fileAppEnv: fileAppEnv || null,
  apiBaseUrl: null,
  safe: false,
  error: null,
  note: 'Sanitized dotenv-file check only. Not effective bundled runtime config. No network request performed. EXPO_PUBLIC_* values are client-bundled; never store secrets.',
};

if (!requestedEnv || !allowed.has(requestedEnv)) {
  report.error = `Requested --env must be one of development|integration|test|production (got "${requestedEnv || 'missing'}").`;
} else if (!parsed.exists) {
  report.error = `${envFile} is missing.`;
} else if (!fileAppEnv) {
  report.error = 'EXPO_PUBLIC_APP_ENV is required in the selected env file.';
} else if (fileAppEnv !== requestedEnv) {
  report.error = `EXPO_PUBLIC_APP_ENV (${fileAppEnv}) does not match requested --env (${requestedEnv}).`;
} else {
  // Detect conflicting inherited process env values (they can affect runtime/startup).
  const inheritedAppEnv = (process.env.EXPO_PUBLIC_APP_ENV || '').trim().toLowerCase();
  const inheritedApiUrl = (process.env.EXPO_PUBLIC_API_URL || '').trim();
  if (inheritedAppEnv && inheritedAppEnv !== requestedEnv) {
    report.error = `Inherited EXPO_PUBLIC_APP_ENV conflicts with requested --env (${requestedEnv}).`;
  } else if (inheritedApiUrl) {
    const normInherited = normalizeBaseUrl(inheritedApiUrl);
    const normFile = normalizeBaseUrl(fileApiUrl);
    if (!normInherited.ok) {
      report.error = `Inherited EXPO_PUBLIC_API_URL is invalid: ${normInherited.error}`;
    } else if (normFile.ok && normInherited.value !== normFile.value) {
      report.error = 'Inherited EXPO_PUBLIC_API_URL conflicts with selected env file.';
    } else if (!normFile.ok) {
      // fall through to file validation below
    }
  }

  if (!report.error) {
    const result = validate(requestedEnv, fileApiUrl);
    if (result.ok) {
      report.safe = true;
      report.apiBaseUrl = result.value;
    } else {
      report.error = result.error;
    }
  }
}

console.log(JSON.stringify(report, null, 2));
if (!report.safe) {
  console.error(`FAIL: ${report.error}`);
  process.exit(1);
}
console.log('PASS: Expo env file is safe for the selected mode (dotenv-file check).');
