import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import { setUnauthorizedHandler } from '@/api/http-client';
import type { RegisteredUser } from '@/api/auth';
import {
  handlePushAuthFailure,
  setPushSession,
  startLogoutPushRevocation,
} from '@/notifications/push-installation';
import { planLogout, shouldApplyUnauthorized } from '@/notifications/push-safety';

import { clearSession, loadSession, saveSession, saveUserSnapshot } from './auth-storage';

export type AuthStatus = 'loading' | 'unauthenticated' | 'authenticated';

export interface AuthContextValue {
  status: AuthStatus;
  user: RegisteredUser | null;
  accessToken: string | null;
  authenticate: (accessToken: string, user: RegisteredUser) => Promise<void>;
  /** B4.4: refresh the user snapshot only; token, status and identity stay put. */
  updateUser: (user: RegisteredUser) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<AuthStatus>('loading');
  const [user, setUser] = useState<RegisteredUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const currentAccessTokenRef = useRef<string | null>(null);
  const currentUserRef = useRef<RegisteredUser | null>(null);

  useEffect(() => {
    let active = true;

    async function restore() {
      const session = await loadSession();

      if (!active) {
        return;
      }

      if (session === null) {
        setStatus('unauthenticated');
        return;
      }

      currentAccessTokenRef.current = session.accessToken;
      currentUserRef.current = { ...session.user };
      setAccessToken(session.accessToken);
      setUser({ ...session.user });
      setStatus('authenticated');
    }

    void restore();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    // A 401 clears local auth only when it belongs to the token that is still
    // authoritative. Delayed failures from an obsolete session are ignored.
    setUnauthorizedHandler(async (_error, failedAccessToken) => {
      const currentToken = currentAccessTokenRef.current;
      if (!shouldApplyUnauthorized(currentToken, failedAccessToken)) {
        return;
      }

      currentAccessTokenRef.current = null;
      currentUserRef.current = null;
      handlePushAuthFailure(failedAccessToken);
      setPushSession(null);
      setAccessToken(null);
      setUser(null);
      setStatus('unauthenticated');
      await clearSession(currentToken);
    });
    return () => setUnauthorizedHandler(null);
  }, []);

  const authenticate = useCallback(async (nextAccessToken: string, nextUser: RegisteredUser) => {
    if (typeof nextAccessToken !== 'string' || nextAccessToken.length === 0) {
      throw new Error('A session requires an access token');
    }

    if (typeof nextUser?.email !== 'string' || nextUser.email.length === 0) {
      throw new Error('A session requires a user');
    }

    const sessionUser = { ...nextUser };

    await saveSession({ accessToken: nextAccessToken, user: sessionUser });

    // Update identity refs before publishing React state so delayed callbacks
    // can never treat a newer session as an obsolete one.
    currentAccessTokenRef.current = nextAccessToken;
    currentUserRef.current = { ...sessionUser };
    setAccessToken(nextAccessToken);
    setUser(sessionUser);
    setStatus('authenticated');
  }, []);

  /**
   * B4.4 - persist first, then update in memory. If persistence fails the
   * existing session, token and user remain untouched and the error propagates
   * to the caller. This is deliberately not `authenticate()` or `saveSession()`.
   */
  const updateUser = useCallback(async (nextUser: RegisteredUser) => {
    await saveUserSnapshot(nextUser);
    currentUserRef.current = { ...nextUser };
    setUser({ ...nextUser });
  }, []);

  const signOut = useCallback(async () => {
    const tokenToClear = currentAccessTokenRef.current;
    // Capture the authoritative session before clearing local state. Server
    // revoke is best-effort and bounded; local logout never waits for it.
    const logoutPlan = planLogout(
      currentAccessTokenRef.current !== null && currentUserRef.current !== null
        ? {
          userId: currentUserRef.current.id,
          accessToken: currentAccessTokenRef.current,
        }
        : null,
    );

    if (logoutPlan.revokeSession !== null) {
      startLogoutPushRevocation(logoutPlan.revokeSession);
    }

    currentAccessTokenRef.current = null;
    currentUserRef.current = null;
    handlePushAuthFailure();
    setPushSession(null);

    setAccessToken(null);
    setUser(null);
    setStatus('unauthenticated');
    await clearSession(tokenToClear);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ status, user, accessToken, authenticate, updateUser, signOut }),
    [status, user, accessToken, authenticate, updateUser, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (context === null) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }

  return context;
}
