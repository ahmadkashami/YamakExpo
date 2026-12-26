import { apiPost, apiPut } from './http-client';

export type PushPermissionState = 'granted' | 'denied' | 'undetermined' | 'provisional';

export type RegisterPushInstallationRequest = {
  deviceInstallationId: string;
  expoPushToken: string;
  platform?: 'android' | 'ios';
  appPackage?: string;
  permissionState?: PushPermissionState;
};

type PushRequestOptions = {
  /** Pin the authenticated session used for this request (stale-operation guard). */
  accessToken: string;
  signal?: AbortSignal;
};

export type PushInstallationResponse = {
  success: boolean;
  message?: string;
  data: {
    id?: number;
    deviceInstallationId: string | null;
    platform?: string | null;
    appPackage?: string | null;
    permissionState?: string | null;
    isActive: boolean;
    lastRegisteredAt?: string | null;
    lastSeenAt?: string | null;
    revokedAt?: string | null;
    revoked?: boolean;
  } | null;
  errors?: unknown;
};

function authHeaders(options: PushRequestOptions): Record<string, string> {
  return { Authorization: `Bearer ${options.accessToken}` };
}

export function registerPushInstallation(
  request: RegisterPushInstallationRequest,
  options: PushRequestOptions,
): Promise<PushInstallationResponse> {
  // Server binds ownership to the authenticated Sanctum mobile session only.
  return apiPut<PushInstallationResponse, RegisterPushInstallationRequest>(
    'push-installations/register',
    request,
    { headers: authHeaders(options), signal: options.signal },
  );
}

export function revokePushInstallation(
  deviceInstallationId: string,
  options: PushRequestOptions,
): Promise<PushInstallationResponse> {
  return apiPost<PushInstallationResponse, { deviceInstallationId: string }>(
    'push-installations/revoke',
    { deviceInstallationId },
    { headers: authHeaders(options), signal: options.signal },
  );
}
