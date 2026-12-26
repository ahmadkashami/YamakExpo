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
import {
  getMyNotifications,
  getNotificationsUnreadCount,
  markAllNotificationsRead,
  markNotificationRead,
  type MarkAllReadResponse,
  type MarkNotificationReadResponse,
  type NotificationsEnvelope,
  type NotificationsListData,
  type NotificationsListResponse,
  type NotificationsMetaData,
  type UnreadCountResponse,
  type UserNotification,
} from '@/api';

export interface NotificationsContextValue {
  notifications: readonly UserNotification[];
  /** Global server count; null means unknown, never "zero". */
  unreadCount: number | null;
  metaData: NotificationsMetaData | null;
  nextCursor: string | null;
  hasMore: boolean;
  /** True once the first list attempt has completed for this session. */
  isReady: boolean;
  isLoading: boolean;
  isRefreshing: boolean;
  isLoadingMore: boolean;
  isCountLoading: boolean;
  isMutationPending: boolean;
  pendingNotificationIds: readonly number[];
  isMarkAllPending: boolean;
  initialError: Error | null;
  refreshError: Error | null;
  loadMoreError: Error | null;
  mutationError: Error | null;
  countError: Error | null;
  /** First screen entry uses initial loading; re-entry validates with refresh. */
  loadInbox: () => void;
  refresh: () => void;
  loadMore: () => void;
  markRead: (id: number) => Promise<void>;
  markAllRead: () => Promise<void>;
  retryCount: () => void;
}

type NotificationsSession = {
  userId: number | null;
  accessToken: string | null;
};

type ListMode = 'initial' | 'refresh' | 'loadMore';
type MutationKind = 'one' | 'all';

/**
 * Operations live in a ref, never in published React state. No access token is
 * copied here: the session key is an opaque identity for the current auth
 * snapshot, and callbacks are recreated when that snapshot changes.
 */
type Operations = {
  sessionKey: symbol;
  userId: number | null;
  active: boolean;
  /** Bumped by refresh, mutation and session reset to discard older work. */
  generation: number;
  listSequence: number;
  countSequence: number;
  items: UserNotification[] | null;
  metaData: NotificationsMetaData | null;
  unreadCount: number | null;
  countStarted: boolean;
  initialLoading: boolean;
  refreshing: boolean;
  loadingMore: boolean;
  countLoading: boolean;
  mutationInFlight: boolean;
  pendingIds: Set<number>;
  markAllPending: boolean;
  initialError: Error | null;
  refreshError: Error | null;
  loadMoreError: Error | null;
  mutationError: Error | null;
  countError: Error | null;
};

type Snapshot = {
  sessionKey: symbol;
  notifications: readonly UserNotification[];
  metaData: NotificationsMetaData | null;
  unreadCount: number | null;
  isReady: boolean;
  isLoading: boolean;
  isRefreshing: boolean;
  isLoadingMore: boolean;
  isCountLoading: boolean;
  isMutationPending: boolean;
  pendingNotificationIds: readonly number[];
  isMarkAllPending: boolean;
  initialError: Error | null;
  refreshError: Error | null;
  loadMoreError: Error | null;
  mutationError: Error | null;
  countError: Error | null;
};

const NotificationsContext = createContext<NotificationsContextValue | null>(null);
const EMPTY_NOTIFICATIONS: readonly UserNotification[] = [];
const EMPTY_IDS: readonly number[] = [];

function isPositiveSafeInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value > 0;
}

function isNonNegativeSafeInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
}

function hasSession(session: NotificationsSession): boolean {
  return session.userId !== null
    && session.accessToken !== null
    && session.accessToken.length > 0;
}

function isCurrent(operations: Operations, current: Operations | null): boolean {
  return operations.active && operations === current;
}

function toError(cause: unknown, fallback: string): Error {
  return cause instanceof Error && cause.message.trim().length > 0 ? cause : new Error(fallback);
}

function unwrapEnvelope<TData>(response: NotificationsEnvelope<TData>, message: string): TData {
  if (!response.success || response.data === null || typeof response.data !== 'object') {
    throw new Error(message);
  }
  return response.data;
}

function listDataFrom(response: NotificationsListResponse): NotificationsListData {
  const data = unwrapEnvelope(response, 'Notifications could not be loaded. Try again.');
  const meta = data.metaData;
  if (
    !Array.isArray(data.list) ||
    !isNonNegativeSafeInteger(data.unreadCount) ||
    meta === null ||
    typeof meta !== 'object' ||
    !isNonNegativeSafeInteger(meta.totalCount) ||
    !isNonNegativeSafeInteger(meta.currentCount) ||
    !isNonNegativeSafeInteger(meta.itemsPerPage) ||
    typeof meta.hasMore !== 'boolean' ||
    !(meta.nextCursor === null || typeof meta.nextCursor === 'string') ||
    !isNonNegativeSafeInteger(meta.snapshotId) ||
    data.list.some((item) =>
      item === null ||
      typeof item !== 'object' ||
      !isPositiveSafeInteger(item.id) ||
      typeof item.isRead !== 'boolean')
  ) {
    throw new Error('The notification response was incomplete. Try again.');
  }
  return data;
}

function countFrom(response: UnreadCountResponse): number {
  const data = unwrapEnvelope(response, 'The unread count could not be loaded.');
  if (!isNonNegativeSafeInteger(data.unreadCount)) {
    throw new Error('The unread count response was incomplete.');
  }
  return data.unreadCount;
}

function markOneDataFrom(response: MarkNotificationReadResponse): {
  notification: UserNotification;
  unreadCount: number;
} {
  const data = unwrapEnvelope(response, 'The notification could not be marked as read.');
  if (
    data.notification === null ||
    typeof data.notification !== 'object' ||
    !isPositiveSafeInteger(data.notification.id) ||
    typeof data.notification.isRead !== 'boolean' ||
    !isNonNegativeSafeInteger(data.unreadCount)
  ) {
    throw new Error('The read response was incomplete. Refresh to reconcile.');
  }
  return data;
}

function markAllDataFrom(response: MarkAllReadResponse): number {
  const data = unwrapEnvelope(response, 'Notifications could not be marked as read.');
  if (!isNonNegativeSafeInteger(data.markedCount) || !isNonNegativeSafeInteger(data.unreadCount)) {
    throw new Error('The read-all response was incomplete. Refresh to reconcile.');
  }
  return data.unreadCount;
}

function appendUnique(
  current: readonly UserNotification[],
  incoming: readonly UserNotification[],
): UserNotification[] {
  const next = [...current];
  const seen = new Set(current.map((item) => item.id));
  for (const item of incoming) {
    if (!seen.has(item.id)) {
      seen.add(item.id);
      next.push(item);
    }
  }
  return next;
}

function replaceNotification(
  current: readonly UserNotification[],
  updated: UserNotification,
): UserNotification[] {
  const index = current.findIndex((item) => item.id === updated.id);
  if (index === -1) {
    return [...current];
  }
  const next = [...current];
  next[index] = updated;
  return next;
}

function publish(operations: Operations, setSnapshot: (snapshot: Snapshot) => void): void {
  if (!operations.active) {
    return;
  }
  setSnapshot({
    sessionKey: operations.sessionKey,
    notifications: operations.items ?? EMPTY_NOTIFICATIONS,
    metaData: operations.metaData,
    unreadCount: operations.unreadCount,
    isReady: operations.items !== null,
    isLoading: operations.initialLoading,
    isRefreshing: operations.refreshing,
    isLoadingMore: operations.loadingMore,
    isCountLoading: operations.countLoading,
    isMutationPending: operations.mutationInFlight,
    pendingNotificationIds: [...operations.pendingIds],
    isMarkAllPending: operations.markAllPending,
    initialError: operations.initialError,
    refreshError: operations.refreshError,
    loadMoreError: operations.loadMoreError,
    mutationError: operations.mutationError,
    countError: operations.countError,
  });
}

function NotificationsSessionProvider({
  session,
  children,
}: {
  session: NotificationsSession;
  children: ReactNode;
}) {
  const operationsRef = useRef<Operations | null>(null);
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  // No token is stored: this symbol changes with the auth snapshot so an old
  // snapshot is masked during the render that first observes a new session.
  const sessionKey = useMemo(
    () => Symbol(`notifications-session-${session.userId ?? 'none'}`),
    [session],
  );

  useLayoutEffect(() => {
    const operations: Operations = {
      sessionKey,
      userId: session.userId,
      active: true,
      generation: 0,
      listSequence: 0,
      countSequence: 0,
      items: null,
      metaData: null,
      unreadCount: null,
      countStarted: false,
      initialLoading: false,
      refreshing: false,
      loadingMore: false,
      countLoading: false,
      mutationInFlight: false,
      pendingIds: new Set<number>(),
      markAllPending: false,
      initialError: null,
      refreshError: null,
      loadMoreError: null,
      mutationError: null,
      countError: null,
    };
    operationsRef.current = operations;
    publish(operations, setSnapshot);
    return () => {
      operations.active = false;
      operations.items = null;
      operations.pendingIds.clear();
    };
  }, [session, sessionKey]);

  const runList = useCallback((mode: ListMode, cursor: string | null) => {
    const operations = operationsRef.current;
    if (!operations || !hasSession(session)) {
      return;
    }
    if (operations.initialLoading || operations.refreshing) {
      return;
    }
    if (mode === 'initial' && operations.items !== null) {
      return;
    }
    if (mode === 'loadMore') {
      const currentCursor = operations.metaData?.nextCursor ?? null;
      if (
        operations.items === null ||
        operations.loadingMore ||
        operations.metaData === null ||
        !operations.metaData.hasMore ||
        currentCursor === null ||
        cursor !== currentCursor
      ) {
        return;
      }
    }

    // Refresh supersedes every earlier list/count observation, including an
    // in-flight continuation. Initial/list continuation only supersede lists.
    const generation = mode === 'refresh' ? ++operations.generation : operations.generation;
    const listSequence = ++operations.listSequence;
    if (mode === 'initial') {
      operations.initialLoading = true;
      operations.initialError = null;
    } else if (mode === 'refresh') {
      operations.refreshing = true;
      operations.refreshError = null;
      operations.loadingMore = false;
      operations.loadMoreError = null;
      // The refreshed list supplies a fresh global count; any older count
      // request is superseded by the generation bump above.
      operations.countLoading = false;
    } else {
      operations.loadingMore = true;
      operations.loadMoreError = null;
    }
    publish(operations, setSnapshot);

    void (async () => {
      try {
        const response = await getMyNotifications(mode === 'loadMore' ? cursor : null);
        if (
          !isCurrent(operations, operationsRef.current) ||
          operations.generation !== generation ||
          operations.listSequence !== listSequence
        ) {
          return;
        }
        const data = listDataFrom(response);
        // Extra guard: a continuation must still be for the exact cursor the
        // provider published when this request started.
        if (mode === 'loadMore' && operations.metaData?.nextCursor !== cursor) {
          return;
        }
        operations.items = mode === 'loadMore'
          ? appendUnique(operations.items ?? [], data.list)
          : data.list;
        operations.metaData = data.metaData;
        operations.unreadCount = data.unreadCount;
        operations.countSequence += 1;
        operations.initialError = null;
        operations.refreshError = null;
        operations.loadMoreError = null;
        operations.countError = null;
      } catch (cause) {
        if (
          !isCurrent(operations, operationsRef.current) ||
          operations.generation !== generation ||
          operations.listSequence !== listSequence
        ) {
          return;
        }
        const error = toError(cause, 'Notifications could not be updated. Try again.');
        if (mode === 'initial') {
          operations.initialError = error;
        } else if (mode === 'refresh') {
          operations.refreshError = error;
        } else {
          operations.loadMoreError = error;
        }
      } finally {
        if (
          !isCurrent(operations, operationsRef.current) ||
          operations.generation !== generation ||
          operations.listSequence !== listSequence
        ) {
          return;
        }
        if (mode === 'initial') {
          operations.initialLoading = false;
        } else if (mode === 'refresh') {
          operations.refreshing = false;
        } else {
          operations.loadingMore = false;
        }
        publish(operations, setSnapshot);
      }
    })();
  }, [session]);

  const loadCount = useCallback((force: boolean) => {
    const operations = operationsRef.current;
    if (!operations || !hasSession(session)) {
      return;
    }
    if (!force && operations.countStarted) {
      return;
    }

    const generation = operations.generation;
    const countSequence = ++operations.countSequence;
    operations.countStarted = true;
    operations.countLoading = true;
    operations.countError = null;
    publish(operations, setSnapshot);

    void (async () => {
      try {
        const response = await getNotificationsUnreadCount();
        if (
          !isCurrent(operations, operationsRef.current) ||
          operations.generation !== generation ||
          operations.countSequence !== countSequence
        ) {
          return;
        }
        operations.unreadCount = countFrom(response);
        operations.countError = null;
      } catch (cause) {
        if (
          !isCurrent(operations, operationsRef.current) ||
          operations.generation !== generation ||
          operations.countSequence !== countSequence
        ) {
          return;
        }
        operations.countError = toError(cause, 'The unread count could not be loaded.');
      } finally {
        if (
          isCurrent(operations, operationsRef.current) &&
          operations.generation === generation &&
          operations.countSequence === countSequence
        ) {
          operations.countLoading = false;
          publish(operations, setSnapshot);
        }
      }
    })();
  }, [session]);

  useEffect(() => {
    loadCount(false);
  }, [loadCount]);

  const loadInbox = useCallback(() => {
    const operations = operationsRef.current;
    if (!operations) {
      return;
    }
    runList(operations.items === null ? 'initial' : 'refresh', null);
  }, [runList]);

  const refresh = useCallback(() => {
    runList('refresh', null);
  }, [runList]);

  const loadMore = useCallback(() => {
    const cursor = operationsRef.current?.metaData?.nextCursor ?? null;
    runList('loadMore', cursor);
  }, [runList]);

  const runMutation = useCallback((kind: MutationKind, id: number): Promise<void> => {
    const operations = operationsRef.current;
    if (!operations || !hasSession(session)) {
      return Promise.reject(new Error('Notifications require an authenticated account.'));
    }
    if (operations.mutationInFlight) {
      return Promise.reject(new Error('A notification action is already in progress.'));
    }
    if (kind === 'one' && !isPositiveSafeInteger(id)) {
      return Promise.reject(new Error('A valid notification is required.'));
    }

    // A confirmed write supersedes older list/count observations; its own
    // response and the follow-up refresh are the only ones allowed to commit.
    const generation = ++operations.generation;
    operations.mutationInFlight = true;
    operations.pendingIds = kind === 'one' ? new Set([id]) : new Set<number>();
    operations.markAllPending = kind === 'all';
    operations.mutationError = null;
    operations.refreshing = false;
    operations.loadingMore = false;
    operations.initialLoading = false;
    operations.countLoading = false;
    operations.refreshError = null;
    operations.loadMoreError = null;
    publish(operations, setSnapshot);

    const fallback = kind === 'one'
      ? 'This notification could not be marked as read. It remains unread.'
      : 'Notifications could not be marked as read. Nothing was changed.';
    let confirmed = false;

    return (async () => {
      try {
        if (kind === 'one') {
          const data = markOneDataFrom(await markNotificationRead(id));
          if (!isCurrent(operations, operationsRef.current)
            || operations.generation !== generation) {
            return;
          }
          if (operations.items !== null) {
            operations.items = replaceNotification(operations.items, data.notification);
          }
          operations.unreadCount = data.unreadCount;
        } else {
          // The response carries only markedCount/unreadCount: never guess
          // which loaded rows were in the server-captured set. The follow-up
          // refresh supplies authoritative per-row read state.
          const unreadCount = markAllDataFrom(await markAllNotificationsRead());
          if (!isCurrent(operations, operationsRef.current)
            || operations.generation !== generation) {
            return;
          }
          operations.unreadCount = unreadCount;
        }
        operations.countSequence += 1;
        operations.mutationError = null;
        confirmed = true;
      } catch (cause) {
        if (
          isCurrent(operations, operationsRef.current) &&
          operations.generation === generation
        ) {
          operations.mutationError = toError(cause, fallback);
        }
      } finally {
        if (
          isCurrent(operations, operationsRef.current) &&
          operations.generation === generation
        ) {
          operations.mutationInFlight = false;
          operations.pendingIds = new Set<number>();
          operations.markAllPending = false;
          publish(operations, setSnapshot);
          if (confirmed) {
            runList('refresh', null);
          }
        }
      }
    })();
  }, [runList, session]);

  const markRead = useCallback((id: number) => runMutation('one', id), [runMutation]);
  const markAllRead = useCallback(() => runMutation('all', 0), [runMutation]);
  const retryCount = useCallback(() => {
    loadCount(true);
  }, [loadCount]);

  const visible = snapshot?.sessionKey === sessionKey ? snapshot : null;
  const sessionValid = hasSession(session);
  const identityError = useMemo(
    () => new Error('Notifications require a valid authenticated account.'),
    [],
  );

  const value = useMemo<NotificationsContextValue>(() => ({
    notifications: visible?.notifications ?? EMPTY_NOTIFICATIONS,
    unreadCount: visible?.unreadCount ?? null,
    metaData: visible?.metaData ?? null,
    nextCursor: visible?.metaData?.nextCursor ?? null,
    hasMore: visible?.metaData?.hasMore ?? false,
    isReady: visible?.isReady ?? false,
    isLoading: sessionValid && (visible?.isLoading ?? true),
    isRefreshing: visible?.isRefreshing ?? false,
    isLoadingMore: visible?.isLoadingMore ?? false,
    isCountLoading: sessionValid && (visible?.isCountLoading ?? true),
    isMutationPending: visible?.isMutationPending ?? false,
    pendingNotificationIds: visible?.pendingNotificationIds ?? EMPTY_IDS,
    isMarkAllPending: visible?.isMarkAllPending ?? false,
    initialError: sessionValid ? visible?.initialError ?? null : identityError,
    refreshError: visible?.refreshError ?? null,
    loadMoreError: visible?.loadMoreError ?? null,
    mutationError: visible?.mutationError ?? null,
    countError: visible?.countError ?? null,
    loadInbox,
    refresh,
    loadMore,
    markRead,
    markAllRead,
    retryCount,
  }), [visible, sessionValid, identityError, loadInbox, refresh, loadMore, markRead,
    markAllRead, retryCount]);

  return <NotificationsContext.Provider value={value}>{children}</NotificationsContext.Provider>;
}

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const { status, user, accessToken } = useAuth();
  const userId = status === 'authenticated' && accessToken && isPositiveSafeInteger(user?.id)
    ? user.id
    : null;
  const session = useMemo<NotificationsSession>(
    () => ({ userId, accessToken }),
    [userId, accessToken],
  );
  return <NotificationsSessionProvider session={session}>{children}</NotificationsSessionProvider>;
}

export function useNotifications(): NotificationsContextValue {
  const context = useContext(NotificationsContext);
  if (context === null) {
    throw new Error('useNotifications must be used inside a NotificationsProvider');
  }
  return context;
}
