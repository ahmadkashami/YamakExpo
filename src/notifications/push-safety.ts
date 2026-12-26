export type PushSessionSnapshot = Readonly<{
  userId: number;
  accessToken: string;
}>;

export type PushPermissionState = 'granted' | 'denied' | 'undetermined' | 'provisional';

export type PushRegistrationReason = 'session' | 'permission' | 'token' | 'manual';

export type PushRegistrationSnapshot = Readonly<{
  expoPushToken: string;
  userId: number;
  accessToken: string;
}>;

export type PushRevocationTarget = Readonly<{
  deviceInstallationId: string;
  accessToken: string;
}>;

export type PushRevocationClient = (
  target: PushRevocationTarget,
  signal?: AbortSignal,
) => Promise<void>;

export type PushRoute =
  | { pathname: '/notifications' }
  | { pathname: '/my-requests/[id]'; params: { id: string } };

const INBOX_ROUTE: PushRoute = { pathname: '/notifications' };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isPushSessionSnapshot(value: unknown): value is PushSessionSnapshot {
  if (!isRecord(value)) {
    return false;
  }
  return typeof value.userId === 'number'
    && Number.isSafeInteger(value.userId)
    && value.userId > 0
    && typeof value.accessToken === 'string'
    && value.accessToken.length > 0;
}

export function samePushSession(
  left: PushSessionSnapshot | null,
  right: PushSessionSnapshot | null,
): boolean {
  if (left === null || right === null) {
    return left === right;
  }
  return left.userId === right.userId && left.accessToken === right.accessToken;
}

export function isPushPermissionGranted(permission: PushPermissionState | null): boolean {
  return permission === 'granted' || permission === 'provisional';
}

export function shouldRefreshPushRegistration(
  previous: PushRegistrationSnapshot | null,
  next: PushRegistrationSnapshot,
  reason: PushRegistrationReason,
): boolean {
  if (previous === null || reason === 'manual') {
    return true;
  }
  return previous.expoPushToken !== next.expoPushToken
    || previous.userId !== next.userId
    || previous.accessToken !== next.accessToken;
}

/**
 * A 401 clears local authentication only when it belongs to the token that is
 * currently authoritative. Delayed failures from an obsolete token must not
 * clear a newer authenticated session.
 */
export function shouldApplyUnauthorized(
  currentAccessToken: string | null,
  failedAccessToken: string | null | undefined,
): boolean {
  return typeof failedAccessToken === 'string'
    && failedAccessToken.length > 0
    && currentAccessToken === failedAccessToken;
}

/**
 * A 401 must be matched to the token the request actually sent. Push
 * register/revoke pin an Authorization header that can differ from the
 * currently stored session token, so a delayed 401 from an old pinned token
 * must not clear a newer authenticated session.
 */
export function getEffectiveAccessToken(
  storedAccessToken: string | null,
  headers: Record<string, string> | undefined,
): string | null {
  if (headers !== undefined) {
    for (const [name, value] of Object.entries(headers)) {
      if (name.toLowerCase() === 'authorization' && value.startsWith('Bearer ')) {
        const pinned = value.slice('Bearer '.length);
        return pinned.length > 0 ? pinned : null;
      }
    }
  }
  return storedAccessToken;
}

export type LogoutPlan = Readonly<{
  revokeSession: PushSessionSnapshot | null;
  clearLocalImmediately: true;
  awaitNetworkRevocation: false;
}>;

/** Local logout is never gated on network revocation. */
export function planLogout(session: PushSessionSnapshot | null): LogoutPlan {
  return {
    revokeSession: isPushSessionSnapshot(session) ? snapshotSession(session) : null,
    clearLocalImmediately: true,
    awaitNetworkRevocation: false,
  };
}

function snapshotSession(session: PushSessionSnapshot): PushSessionSnapshot {
  return { userId: session.userId, accessToken: session.accessToken };
}

type PendingRevocation = {
  session: PushSessionSnapshot;
  deviceInstallationId: string;
};

export type PushRevocationAttempt = {
  session: PushSessionSnapshot;
  deviceInstallationId: string;
  retryable?: boolean;
  signal?: AbortSignal;
};

export type PushRevocationResult = {
  status: 'ok' | 'failed' | 'stale';
  queued: boolean;
  error?: unknown;
};

/**
 * KISS revocation coordinator: failed attempts are queued only for the exact
 * account/session that requested them. A newer session or account clears the
 * queue, so stale async work cannot revoke a newer installation binding.
 */
export function createPushRevocationCoordinator(revoke: PushRevocationClient) {
  let current: PushSessionSnapshot | null = null;
  let pending: PendingRevocation | null = null;
  let generation = 0;

  function setSession(session: PushSessionSnapshot | null): void {
    if (!samePushSession(current, session)) generation += 1;
    current = isPushSessionSnapshot(session) ? snapshotSession(session) : null;
    if (pending !== null && !samePushSession(pending.session, current)) {
      pending = null;
    }
  }

  async function attempt(input: PushRevocationAttempt): Promise<PushRevocationResult> {
    const startedGeneration = generation;
    const targetSession = snapshotSession(input.session);
    if (!samePushSession(current, targetSession)) {
      return { status: 'stale', queued: false };
    }

    try {
      await revoke({
        deviceInstallationId: input.deviceInstallationId,
        accessToken: targetSession.accessToken,
      }, input.signal);
      if (pending !== null && samePushSession(pending.session, targetSession)) {
        pending = null;
      }
      return { status: 'ok', queued: false };
    } catch (error) {
      const queued = input.retryable === true && startedGeneration === generation
        && samePushSession(current, targetSession);
      if (queued) {
        pending = { session: targetSession, deviceInstallationId: input.deviceInstallationId };
      }
      return { status: 'failed', queued, error };
    }
  }

  async function retryIfSafe(): Promise<PushRevocationResult> {
    const target = pending;
    if (target === null) {
      return { status: 'stale', queued: false };
    }
    if (!samePushSession(current, target.session)) {
      pending = null;
      return { status: 'stale', queued: false };
    }
    return attempt({
      session: target.session,
      deviceInstallationId: target.deviceInstallationId,
      retryable: true,
    });
  }

  /**
   * Dispatch a revocation tied to an already-captured session. Used by logout,
   * where local auth is cleared immediately but the captured Sanctum token is
   * still the correct credential for one bounded best-effort network attempt.
   */
  async function attemptCaptured(input: PushRevocationAttempt): Promise<PushRevocationResult> {
    const targetSession = snapshotSession(input.session);
    try {
      await revoke({
        deviceInstallationId: input.deviceInstallationId,
        accessToken: targetSession.accessToken,
      }, input.signal);
      return { status: 'ok', queued: false };
    } catch (error) {
      // Logout/offline retry cannot safely continue after local session clear.
      return { status: 'failed', queued: false, error };
    }
  }

  function clear(): void {
    generation += 1;
    current = null;
    pending = null;
  }

  function cancelPending(): void {
    generation += 1;
    pending = null;
  }

  function getPending(): PendingRevocation | null {
    return pending === null ? null : {
      session: snapshotSession(pending.session),
      deviceInstallationId: pending.deviceInstallationId,
    };
  }

  return { setSession, attempt, attemptCaptured, retryIfSafe, clear, cancelPending, getPending };
}

/**
 * The canonical inbox currently exposes destination: null. It cannot authorize
 * a request target supplied by a push payload, even for a known notification ID.
 */
export function resolvePushNotificationRoute(
  _data: unknown,
  _context: {
    isAuthenticated: boolean;
    ownedNotificationIds: readonly number[];
  },
): PushRoute {
  return INBOX_ROUTE;
}
