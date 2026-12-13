import AsyncStorage from '@react-native-async-storage/async-storage';

// Keep account operations ordered even when the authenticated provider remounts.
const accountOperations = new Map<number, Promise<void>>();

export function isPositiveSafeInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value > 0;
}

function storageKey(userId: number): string {
  if (!isPositiveSafeInteger(userId)) {
    throw new Error('A valid account is required for Favorites.');
  }
  return `yamak:favorites:v1:${userId}`;
}

function validatedIds(value: unknown): number[] {
  if (!Array.isArray(value) || !value.every(isPositiveSafeInteger)) {
    throw new Error('Favorites storage must contain an array of valid vehicle IDs.');
  }
  return [...new Set<number>(value)];
}

function serializeAccountOperation<T>(userId: number, operation: () => Promise<T>): Promise<T> {
  const previous = accountOperations.get(userId) ?? Promise.resolve();
  const result = previous.then(operation);
  const settled = result.then(() => undefined, () => undefined);
  accountOperations.set(userId, settled);
  void settled.then(() => {
    if (accountOperations.get(userId) === settled) {
      accountOperations.delete(userId);
    }
  });
  return result;
}

export function loadFavoriteIds(
  userId: number,
  isActive: () => boolean,
): Promise<number[] | null> {
  const key = storageKey(userId);
  return serializeAccountOperation(userId, async () => {
    if (!isActive()) {
      return null;
    }
    // Native getItem in 2.2.0 turns an empty string into null; multiGet preserves corruption.
    const entries = await AsyncStorage.multiGet([key]);
    if (!isActive()) {
      return null;
    }
    const stored = entries[0]?.[1];
    if (entries[0]?.[0] !== key || (stored !== null && typeof stored !== 'string')) {
      throw new Error('Favorites storage did not return a valid account entry.');
    }
    return stored === null ? [] : validatedIds(JSON.parse(stored));
  });
}

export function saveFavoriteIds(
  userId: number,
  ids: readonly number[],
  isActive: () => boolean,
): Promise<boolean> {
  const key = storageKey(userId);
  const serialized = JSON.stringify(validatedIds(ids));
  return serializeAccountOperation(userId, async () => {
    if (!isActive()) {
      return false;
    }
    await AsyncStorage.setItem(key, serialized);
    return isActive();
  });
}
