import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import { useAuth } from '@/auth';

import { isPositiveSafeInteger, loadFavoriteIds, saveFavoriteIds } from './favorites-storage';

export interface FavoritesContextValue {
  favoriteIds: readonly number[];
  isReady: boolean;
  isLoading: boolean;
  isMutationPending: boolean;
  storageError: Error | null;
  isFavorite: (vehicleId: number) => boolean;
  addFavorite: (vehicleId: number) => Promise<void>;
  removeFavorite: (vehicleId: number) => Promise<void>;
  toggleFavorite: (vehicleId: number) => Promise<void>;
  retryHydration: () => void;
}

type FavoritesSession = {
  userId: number | null;
  accessToken: string | null;
};

type Snapshot = Pick<
  FavoritesContextValue,
  'favoriteIds' | 'isReady' | 'isLoading' | 'isMutationPending' | 'storageError'
> & { session: FavoritesSession };

type SessionOperations = {
  session: FavoritesSession;
  active: boolean;
  ids: number[] | null;
  loading: boolean;
  pending: number;
  error: Error | null;
  queue: Promise<void>;
};

type Mutation = 'add' | 'remove' | 'toggle';

const FavoritesContext = createContext<FavoritesContextValue | null>(null);
const EMPTY_IDS: readonly number[] = [];

function isCurrent(operations: SessionOperations, current: SessionOperations | null): boolean {
  return operations.active && operations === current;
}

function FavoritesSessionProvider({
  session,
  children,
}: {
  session: FavoritesSession;
  children: ReactNode;
}) {
  const operationsRef = useRef<SessionOperations | null>(null);
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);

  const publish = useCallback((operations: SessionOperations) => {
    if (!isCurrent(operations, operationsRef.current)) {
      return;
    }
    setSnapshot({
      session: operations.session,
      favoriteIds: operations.ids ?? EMPTY_IDS,
      isReady: operations.ids !== null,
      isLoading: operations.loading,
      isMutationPending: operations.pending > 0,
      storageError: operations.error,
    });
  }, []);

  useLayoutEffect(() => {
    const operations: SessionOperations = {
      session,
      active: true,
      ids: null,
      loading: false,
      pending: 0,
      error: null,
      queue: Promise.resolve(),
    };
    operationsRef.current = operations;
    return () => {
      operations.active = false;
      operations.ids = null;
    };
  }, [session]);

  const hydrate = useCallback(async () => {
    const operations = operationsRef.current;
    if (
      !operations || operations.session !== session || !operations.active ||
      operations.loading || operations.ids !== null || session.userId === null
    ) {
      return;
    }

    operations.loading = true;
    operations.error = null;
    publish(operations);
    try {
      const ids = await loadFavoriteIds(
        session.userId,
        () => isCurrent(operations, operationsRef.current),
      );
      if (ids !== null && isCurrent(operations, operationsRef.current)) {
        operations.ids = ids;
      }
    } catch {
      if (isCurrent(operations, operationsRef.current)) {
        operations.error = new Error(
          'Unable to load Favorites. Storage may be unreadable or contain invalid data. Nothing was overwritten. Retry.',
        );
      }
    } finally {
      operations.loading = false;
      publish(operations);
    }
  }, [session, publish]);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  const mutate = useCallback((vehicleId: number, mutation: Mutation): Promise<void> => {
    const operations = operationsRef.current;
    if (
      !operations || operations.session !== session || !operations.active ||
      operations.ids === null || session.userId === null
    ) {
      return Promise.reject(new Error('Favorites storage is not ready for this account.'));
    }
    if (!isPositiveSafeInteger(vehicleId)) {
      const error = new Error('A valid vehicle ID is required for Favorites.');
      operations.error = error;
      publish(operations);
      return Promise.reject(error);
    }

    const userId = session.userId;
    operations.pending += 1;
    publish(operations);

    const result = operations.queue.then(async () => {
      try {
        if (!isCurrent(operations, operationsRef.current) || operations.ids === null) {
          return;
        }
        const ids = operations.ids;
        const exists = ids.includes(vehicleId);
        const shouldAdd = mutation === 'add' || (mutation === 'toggle' && !exists);
        if (shouldAdd === exists) {
          operations.error = null;
          return;
        }

        const nextIds = shouldAdd ? [...ids, vehicleId] : ids.filter((id) => id !== vehicleId);
        const saved = await saveFavoriteIds(
          userId,
          nextIds,
          () => isCurrent(operations, operationsRef.current),
        );
        if (saved && isCurrent(operations, operationsRef.current)) {
          operations.ids = nextIds;
          operations.error = null;
        }
      } catch {
        if (isCurrent(operations, operationsRef.current)) {
          const error = new Error(
            'Unable to save Favorites. Your selection was not changed. Retry the action.',
          );
          operations.error = error;
          throw error;
        }
      } finally {
        operations.pending -= 1;
        publish(operations);
      }
    });
    operations.queue = result.catch(() => undefined);
    return result;
  }, [session, publish]);

  // Mask the previous snapshot during the render that observes a new session.
  const visible = snapshot?.session === session ? snapshot : null;
  const favoriteIds = visible?.favoriteIds ?? EMPTY_IDS;
  const isFavorite = useCallback(
    (vehicleId: number) => favoriteIds.includes(vehicleId),
    [favoriteIds],
  );
  const addFavorite = useCallback((vehicleId: number) => mutate(vehicleId, 'add'), [mutate]);
  const removeFavorite = useCallback((vehicleId: number) => mutate(vehicleId, 'remove'), [mutate]);
  const toggleFavorite = useCallback((vehicleId: number) => mutate(vehicleId, 'toggle'), [mutate]);
  const retryHydration = useCallback(() => {
    void hydrate();
  }, [hydrate]);
  const identityError = useMemo(
    () => new Error('Favorites requires a valid authenticated account.'),
    [],
  );

  const value = useMemo<FavoritesContextValue>(() => ({
    favoriteIds,
    isReady: visible?.isReady ?? false,
    isLoading: session.userId !== null && (visible?.isLoading ?? true),
    isMutationPending: visible?.isMutationPending ?? false,
    storageError: session.userId === null ? identityError : visible?.storageError ?? null,
    isFavorite,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    retryHydration,
  }), [favoriteIds, visible, session.userId, identityError, isFavorite, addFavorite,
    removeFavorite, toggleFavorite, retryHydration]);

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const { status, user, accessToken } = useAuth();
  const accountId = user?.id;
  const userId = status === 'authenticated' && accessToken && isPositiveSafeInteger(accountId)
    ? accountId
    : null;
  // Token changes invalidate async work; only userId is used in storage keys.
  const session = useMemo(() => ({ userId, accessToken }), [userId, accessToken]);
  return <FavoritesSessionProvider session={session}>{children}</FavoritesSessionProvider>;
}

export function useFavorites(): FavoritesContextValue {
  const context = useContext(FavoritesContext);
  if (context === null) {
    throw new Error('useFavorites must be used inside a FavoritesProvider');
  }
  return context;
}
