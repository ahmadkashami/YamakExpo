import * as SecureStore from 'expo-secure-store';

import type { RegisteredUser } from '@/api/auth';

export const ACCESS_TOKEN_KEY = 'yamak_access_token';
export const AUTH_USER_KEY = 'yamak_auth_user';

export interface StoredSession {
  accessToken: string;
  user: RegisteredUser;
}

function isSessionUser(value: unknown): value is RegisteredUser {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Partial<RegisteredUser>;

  return typeof candidate.email === 'string' && candidate.email.length > 0;
}

function parseStoredUser(raw: string | null): RegisteredUser | null {
  if (raw === null) {
    return null;
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    return isSessionUser(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

// Keep an older cleanup from deleting credentials written by a newer login.
let sessionWrite: Promise<void> = Promise.resolve();

function writeSession(action: () => Promise<void>): Promise<void> {
  const result = sessionWrite.then(action);
  sessionWrite = result.catch(() => {});
  return result;
}

async function clearStoredSession(): Promise<void> {
  await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
  await SecureStore.deleteItemAsync(AUTH_USER_KEY);
}

export function clearSession(expectedAccessToken?: string | null): Promise<void> {
  return writeSession(async () => {
    if (expectedAccessToken !== undefined
      && await SecureStore.getItemAsync(ACCESS_TOKEN_KEY) !== expectedAccessToken) return;
    await clearStoredSession();
  });
}

export function saveSession(session: StoredSession): Promise<void> {
  return writeSession(async () => {
    await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, session.accessToken);
    try {
      await SecureStore.setItemAsync(AUTH_USER_KEY, JSON.stringify(session.user));
    } catch (error) {
      await clearStoredSession();
      throw error;
    }
  });
}

/**
 * B4.4 — persist ONLY the user snapshot after a confirmed profile save.
 *
 * Deliberately does not touch ACCESS_TOKEN_KEY and does not call clearSession():
 * a storage failure must leave the existing session intact. Callers decide how
 * to surface the rejection; no authentication state is changed here.
 */
export async function saveUserSnapshot(user: RegisteredUser): Promise<void> {
  if (!isSessionUser(user)) {
    throw new Error('A saved user snapshot requires an email');
  }

  await writeSession(() => SecureStore.setItemAsync(AUTH_USER_KEY, JSON.stringify(user)));
}

export async function loadSession(): Promise<StoredSession | null> {
  let accessToken: string | null;
  let rawUser: string | null;

  try {
    [accessToken, rawUser] = await Promise.all([
      SecureStore.getItemAsync(ACCESS_TOKEN_KEY),
      SecureStore.getItemAsync(AUTH_USER_KEY),
    ]);
  } catch {
    return null;
  }

  if (accessToken === null || accessToken.length === 0) {
    return null;
  }

  const user = parseStoredUser(rawUser);

  if (user === null) {
    await clearSession();
    return null;
  }

  return { accessToken, user };
}

export async function getAccessToken(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
  } catch {
    return null;
  }
}
