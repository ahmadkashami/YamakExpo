import * as SecureStore from 'expo-secure-store';
import Constants from 'expo-constants';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import {
  registerPushInstallation,
  revokePushInstallation,
} from '@/api/push-installations';
import {
  createPushRevocationCoordinator,
  isPushPermissionGranted,
  isPushSessionSnapshot,
  samePushSession,
  shouldRefreshPushRegistration,
  type PushPermissionState,
  type PushRegistrationReason,
  type PushRegistrationSnapshot,
  type PushSessionSnapshot,
  type PushRevocationResult,
} from './push-safety';

const DEVICE_INSTALLATION_ID_KEY = 'yamak_push_device_installation_id_v1';
const ANDROID_CHANNEL_ID = 'yamak-default';
const LOGOUT_REVOKE_TIMEOUT_MS = 3000;

type Listener = (state: { lastError: string | null; permissionState: PushPermissionState | null }) => void;

type InternalState = {
  session: PushSessionSnapshot | null;
  permissionState: PushPermissionState | null;
  lastRegistered: PushRegistrationSnapshot | null;
  inFlight: Promise<void> | null;
  lastError: string | null;
  listeners: Set<Listener>;
};

const state: InternalState = {
  session: null,
  permissionState: null,
  lastRegistered: null,
  inFlight: null,
  lastError: null,
  listeners: new Set(),
};

const revocationCoordinator = createPushRevocationCoordinator(async (target, signal) => {
  await revokePushInstallation(target.deviceInstallationId, {
    accessToken: target.accessToken,
    signal,
  });
});

let configured = false;
let receivedSub: { remove: () => void } | null = null;
let responseSub: { remove: () => void } | null = null;
let tokenSub: { remove: () => void } | null = null;
let activeLogoutRevoke: {
  session: PushSessionSnapshot;
  controller: AbortController;
  timer: ReturnType<typeof setTimeout>;
} | null = null;

function emit() {
  const snapshot = { lastError: state.lastError, permissionState: state.permissionState };
  for (const listener of state.listeners) listener(snapshot);
}

function sessionSnapshot(value: PushSessionSnapshot): PushSessionSnapshot {
  return { userId: value.userId, accessToken: value.accessToken };
}

function randomId(): string {
  const randomUUID = (globalThis as { crypto?: { randomUUID?: () => string } }).crypto?.randomUUID;
  if (typeof randomUUID === 'function') return randomUUID.call((globalThis as { crypto: object }).crypto);
  return `yamak-${Date.now()}-${Math.random().toString(16).slice(2)}-${Math.random().toString(16).slice(2)}`;
}

function stopActiveLogoutRevokeFor(nextSession: PushSessionSnapshot | null): void {
  // Only a NEW authenticated session supersedes an in-flight logout revoke.
  // Clearing to null is the normal logout path and must not cancel the bounded
  // best-effort revoke already started with the captured token.
  if (nextSession !== null && activeLogoutRevoke !== null
    && !samePushSession(activeLogoutRevoke.session, nextSession)) {
    activeLogoutRevoke.controller.abort();
    clearTimeout(activeLogoutRevoke.timer);
    activeLogoutRevoke = null;
  }
}

export async function getOrCreatePushDeviceInstallationId(): Promise<string> {
  const existing = await SecureStore.getItemAsync(DEVICE_INSTALLATION_ID_KEY);
  if (existing && existing.length >= 8) return existing;
  const created = randomId();
  await SecureStore.setItemAsync(DEVICE_INSTALLATION_ID_KEY, created);
  return created;
}

export function configurePushNotificationsOnce(): void {
  if (configured) return;
  configured = true;

  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });

  // Foreground receipt must not create a local inbox record; inbox remains server-canonical.
  receivedSub = Notifications.addNotificationReceivedListener(() => {
    // no-op by design; inbox refresh is owned by NotificationsProvider.
  });
}

export function disposePushNotificationsForTests(): void {
  receivedSub?.remove();
  responseSub?.remove();
  tokenSub?.remove();
  receivedSub = null;
  responseSub = null;
  tokenSub = null;
  configured = false;
  if (activeLogoutRevoke !== null) {
    activeLogoutRevoke.controller.abort();
    clearTimeout(activeLogoutRevoke.timer);
    activeLogoutRevoke = null;
  }
  state.session = null;
  state.permissionState = null;
  state.lastRegistered = null;
  state.inFlight = null;
  state.lastError = null;
  state.listeners.clear();
  revocationCoordinator.clear();
}

function resolvePushPermissionState(settings: Notifications.NotificationPermissionsStatus): PushPermissionState {
  if (Platform.OS === 'ios' && settings.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL) {
    return 'provisional';
  }
  return (settings.status ?? 'undetermined') as PushPermissionState;
}

export async function getPushPermissionState(): Promise<PushPermissionState> {
  const settings = await Notifications.getPermissionsAsync();
  const status = resolvePushPermissionState(settings);
  state.permissionState = status;
  emit();
  return status;
}

export async function requestPushPermissionExplicitly(): Promise<PushPermissionState> {
  const settings = await Notifications.requestPermissionsAsync();
  const status = resolvePushPermissionState(settings);
  state.permissionState = status;
  emit();
  return status;
}

async function ensureAndroidChannel(): Promise<void> {
  if (Platform.OS !== 'android') return;
  await Notifications.setNotificationChannelAsync(ANDROID_CHANNEL_ID, {
    name: 'Yamak',
    importance: Notifications.AndroidImportance.DEFAULT,
  });
}

async function getExpoPushToken(): Promise<string | null> {
  const projectId =
    (Constants.easConfig as { projectId?: string } | null | undefined)?.projectId
    ?? (Constants.expoConfig as { extra?: { eas?: { projectId?: string } } } | null | undefined)?.extra?.eas?.projectId;
  if (!projectId) return null;
  const token = await Notifications.getExpoPushTokenAsync({ projectId });
  return typeof token.data === 'string' && token.data.length > 0 ? token.data : null;
}

export async function syncPushInstallation(reason: PushRegistrationReason): Promise<void> {
  if (!isPushSessionSnapshot(state.session)) return;
  if (state.inFlight) return state.inFlight;

  const run = (async () => {
    const current = state.session;
    if (!isPushSessionSnapshot(current)) return;

    const permission = await getPushPermissionState();
    if (!samePushSession(state.session, current) || !isPushPermissionGranted(permission)) return;

    await ensureAndroidChannel();
    if (!samePushSession(state.session, current)) return;

    const expoPushToken = await getExpoPushToken();
    if (!expoPushToken) {
      if (samePushSession(state.session, current)) {
        state.lastError = 'Missing Expo project ID for push token registration.';
        emit();
      }
      return;
    }
    if (!samePushSession(state.session, current)) return;

    const deviceInstallationId = await getOrCreatePushDeviceInstallationId();
    if (!samePushSession(state.session, current)) return;

    const next: PushRegistrationSnapshot = {
      expoPushToken,
      userId: current.userId,
      accessToken: current.accessToken,
    };
    if (!shouldRefreshPushRegistration(state.lastRegistered, next, reason)) return;

    // Renewed registration supersedes a failed revoke for this binding.
    revocationCoordinator.cancelPending();
    await registerPushInstallation({
      deviceInstallationId,
      expoPushToken,
      platform: Platform.OS === 'ios' ? 'ios' : 'android',
      appPackage: Platform.OS === 'ios'
        ? Constants.expoConfig?.ios?.bundleIdentifier
        : Constants.expoConfig?.android?.package ?? Constants.expoConfig?.ios?.bundleIdentifier,
      permissionState: permission,
    }, { accessToken: current.accessToken });

    if (!samePushSession(state.session, current)) return;
    state.lastRegistered = next;
    state.lastError = null;
    emit();
  })().catch((error: unknown) => {
    state.lastError = error instanceof Error ? error.message : 'Push registration failed.';
    emit();
  }).finally(() => {
    if (state.inFlight === run) state.inFlight = null;
  });

  state.inFlight = run;
  return run;
}

/** Retry a previously failed, still-current revocation (bounded by session identity). */
export async function retryPendingPushRevocation(): Promise<PushRevocationResult> {
  if (state.inFlight) {
    await state.inFlight;
  }
  return revocationCoordinator.retryIfSafe();
}

/**
 * Explicit revoke for a still-authenticated session. Failures are queued for a
 * later retry only while the same account/session remains authoritative.
 */
export async function revokePushInstallationForCurrentSessionBestEffort(): Promise<PushRevocationResult> {
  const session = state.session;
  if (!isPushSessionSnapshot(session)) {
    state.lastRegistered = null;
    return { status: 'stale', queued: false };
  }

  const captured = sessionSnapshot(session);
  const deviceInstallationId = await getOrCreatePushDeviceInstallationId();
  if (!samePushSession(state.session, captured)) {
    return { status: 'stale', queued: false };
  }

  return revocationCoordinator.attempt({
    session: captured,
    deviceInstallationId,
    retryable: true,
  });
}

/**
 * Logout revocation is fire-and-forget. Local auth is cleared immediately by
 * the caller; this single network attempt is bounded and pinned to the captured
 * session token. It is never retried after local session clear.
 */
export function startLogoutPushRevocation(session: PushSessionSnapshot): void {
  if (!isPushSessionSnapshot(session) || activeLogoutRevoke !== null) return;

  const captured = sessionSnapshot(session);
  const controller = new AbortController();
  const timer = setTimeout(() => {
    controller.abort();
    if (activeLogoutRevoke?.controller === controller) activeLogoutRevoke = null;
  }, LOGOUT_REVOKE_TIMEOUT_MS);

  activeLogoutRevoke = { session: captured, controller, timer };

  void (async () => {
    try {
      const deviceInstallationId = await getOrCreatePushDeviceInstallationId();
      if (controller.signal.aborted) return;
      await revocationCoordinator.attemptCaptured({
        session: captured,
        deviceInstallationId,
        signal: controller.signal,
      });
    } catch {
      // best-effort only; never block or restore local logout
    } finally {
      clearTimeout(timer);
      if (activeLogoutRevoke?.controller === controller) activeLogoutRevoke = null;
    }
  })();
}

export function setPushSession(session: PushSessionSnapshot | null): void {
  const previous = state.session;
  const next = isPushSessionSnapshot(session) ? sessionSnapshot(session) : null;
  stopActiveLogoutRevokeFor(next);
  state.session = next;
  revocationCoordinator.setSession(next);

  // Account/session switch: never reuse prior registration binding.
  if (!samePushSession(previous, next)) {
    state.lastRegistered = null;
    state.lastError = null;
  }

  if (state.session) {
    void syncPushInstallation('session');
    void retryPendingPushRevocation();
  }
}

export function handlePushAuthFailure(failedAccessToken?: string | null): void {
  // 401/session-expiry path: only clear when the failed token is still current.
  if (failedAccessToken !== undefined
    && state.session !== null
    && state.session.accessToken !== failedAccessToken) {
    return;
  }
  stopActiveLogoutRevokeFor(null);
  state.session = null;
  state.lastRegistered = null;
  state.inFlight = null;
  revocationCoordinator.clear();
}

export async function syncPushInstallationAfterPermissionChange(): Promise<void> {
  await syncPushInstallation('permission');
}

export function subscribePushRegistration(listener: Listener): () => void {
  state.listeners.add(listener);
  return () => { state.listeners.delete(listener); };
}

export function startPushTokenListener(): void {
  if (tokenSub) return;
  tokenSub = Notifications.addPushTokenListener(() => {
    // Token rotation: re-register only for current valid session.
    void syncPushInstallation('token');
  });
}

export function getPushDebugState() {
  return {
    hasSession: isPushSessionSnapshot(state.session),
    permissionState: state.permissionState,
    lastRegisteredUserId: state.lastRegistered?.userId ?? null,
    hasInFlight: !!state.inFlight,
    pendingRevocation: revocationCoordinator.getPending() !== null,
    lastError: state.lastError,
  };
}
