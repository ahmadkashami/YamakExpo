import { useRouter } from 'expo-router';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { UserNotification } from '@/api';
import { useAuth } from '@/auth';
import { ApiErrorRow } from '@/components/home/ApiErrorRow';
import { BackIcon } from '@/components/vehicle-details/icons';
import { useNotifications } from '@/notifications';
import { colors, interactionOpacity, radius, spacing, typography } from '@/theme';
import { formatCreatedAt } from '@/utils/my-request-display';

/**
 * B7.4 protected inbox. It renders the session-bound context only: no local
 * fetch, cache, read authority or count derivation. Notifications have no
 * structured destination yet, so cards are readable and never infer a route
 * from free text. Map entry/badge (B7.5) and push remain out of scope.
 */
type Scope = { userId: number | null; accessToken: string | null };
type MutationKind = 'one' | 'all';
type Feedback = {
  scope: Scope;
  kind: MutationKind;
  id: number | null;
  status: 'success' | 'error';
  message: string;
};

type NotificationSummary = {
  title: string;
  body: string;
  date: string | null;
  status: 'Read' | 'Unread';
  label: string;
};

function notificationSummary(item: UserNotification): NotificationSummary {
  const title = typeof item.title === 'string' && item.title.trim().length > 0
    ? item.title.trim()
    : 'Notification';
  const body = [item.body, item.description]
    .map((value) => (typeof value === 'string' ? value.trim() : ''))
    .find((value) => value.length > 0) ?? 'No message body.';
  const date = typeof item.createdAt === 'string' && item.createdAt.length > 0
    ? formatCreatedAt(item.createdAt)
    : '';
  // formatCreatedAt returns the raw value for an unparsable date and an em dash
  // for null; neither is a trustworthy timestamp for a card.
  const safeDate = date.length > 0 && date !== '—' && date !== item.createdAt ? date : null;
  const status = item.isRead ? 'Read' : 'Unread';
  const label = `${status} notification. ${title}. ${body}`
    + (safeDate === null ? '' : ` Received ${safeDate}.`);
  return { title, body, date: safeDate, status, label };
}

function Action({ label, onPress, disabled = false, busy = false }: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  busy?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled, busy }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.action, disabled && styles.actionDisabled,
        pressed && !disabled && styles.actionPressed]}
    >
      <Text style={styles.actionText}>{busy ? 'Working…' : label}</Text>
    </Pressable>
  );
}

function NotificationContent({ item }: { item: UserNotification }) {
  const summary = notificationSummary(item);
  return (
    <>
      <View style={styles.cardHeader}>
        <View style={styles.statusGroup}>
          <View style={[styles.indicator,
            item.isRead ? styles.indicatorRead : styles.indicatorUnread]} />
          <Text style={styles.statusText}>{summary.status}</Text>
        </View>
        {summary.date === null ? null : (
          <Text style={styles.date}>{summary.date}</Text>
        )}
      </View>
      <Text style={styles.notificationTitle}>{summary.title}</Text>
      <Text style={styles.notificationBody}>{summary.body}</Text>
    </>
  );
}

function NotificationCard({ item, pending, disabled, onMarkRead }: {
  item: UserNotification;
  pending: boolean;
  disabled: boolean;
  onMarkRead: () => void;
}) {
  const summary = notificationSummary(item);
  if (item.isRead) {
    return (
      <View accessible accessibilityLabel={summary.label} style={[styles.card, styles.cardRead]}>
        <NotificationContent item={item} />
      </View>
    );
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${summary.label} Mark as read`}
      accessibilityState={{ disabled, busy: pending }}
      disabled={disabled}
      onPress={onMarkRead}
      style={({ pressed }) => [styles.card, styles.cardUnread,
        disabled && styles.cardDisabled, pressed && !disabled && styles.cardPressed]}
    >
      <NotificationContent item={item} />
      <Text style={styles.cardAction}>{pending ? 'Marking as read…' : 'Tap to mark as read'}</Text>
    </Pressable>
  );
}

function NotificationSeparator() {
  return <View style={styles.separator} />;
}

export default function NotificationsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user, accessToken } = useAuth();
  const scope = useMemo<Scope>(
    () => ({ userId: user?.id ?? null, accessToken }),
    [user?.id, accessToken],
  );
  const {
    notifications,
    unreadCount,
    hasMore,
    nextCursor,
    isReady,
    isLoading,
    isRefreshing,
    isLoadingMore,
    isCountLoading,
    isMutationPending,
    pendingNotificationIds,
    isMarkAllPending,
    initialError,
    refreshError,
    loadMoreError,
    mutationError,
    countError,
    loadInbox,
    refresh,
    loadMore,
    markRead,
    markAllRead,
    retryCount,
  } = useNotifications();

  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const mutationSession = useRef<{
    active: boolean;
    kind: MutationKind | null;
    id: number | null;
  } | null>(null);

  useLayoutEffect(() => {
    const session = { active: true, kind: null, id: null };
    mutationSession.current = session;
    return () => {
      session.active = false;
    };
  }, [scope]);

  useEffect(() => {
    loadInbox();
  }, [loadInbox]);

  const activeFeedback = feedback?.scope === scope ? feedback : null;
  const markAllDisabled = !isReady || isLoading || isRefreshing || isMutationPending
    || unreadCount === null || unreadCount <= 0;

  const runMutation = useCallback(async (kind: MutationKind, id: number) => {
    const session = mutationSession.current;
    if (!session?.active || session.kind !== null) {
      return;
    }
    session.kind = kind;
    session.id = id;
    setFeedback(null);
    try {
      if (kind === 'one') {
        await markRead(id);
      } else {
        await markAllRead();
      }
      if (session.active) {
        setFeedback({
          scope,
          kind,
          id,
          status: 'success',
          message: kind === 'one'
            ? 'Notification marked as read.'
            : 'Notifications marked as read.',
        });
      }
    } catch {
      if (session.active) {
        setFeedback({
          scope,
          kind,
          id,
          status: 'error',
          message: kind === 'one'
            ? 'This notification could not be marked as read. It remains unread.'
            : 'Notifications could not be marked as read. Nothing was changed.',
        });
      }
    } finally {
      session.kind = null;
      session.id = null;
    }
  }, [markAllRead, markRead, scope]);

  const handleRefresh = useCallback(() => {
    if (isLoading || isRefreshing || isMutationPending) {
      return;
    }
    refresh();
  }, [isLoading, isMutationPending, isRefreshing, refresh]);

  const handleLoadMore = useCallback(() => {
    if (!hasMore || nextCursor === null || isLoading || isRefreshing
      || isLoadingMore || isMutationPending) {
      return;
    }
    loadMore();
  }, [hasMore, isLoading, isLoadingMore, isMutationPending, isRefreshing,
    loadMore, nextCursor]);

  const retryInitial = useCallback(() => {
    if (!isLoading && !isRefreshing) {
      loadInbox();
    }
  }, [isLoading, isRefreshing, loadInbox]);

  const retryFeedback = useCallback(() => {
    if (activeFeedback?.status !== 'error' || isMutationPending) {
      return;
    }
    if (activeFeedback.kind === 'one' && activeFeedback.id !== null) {
      const item = notifications.find((entry) => entry.id === activeFeedback.id);
      if (item !== undefined && !item.isRead) {
        void runMutation('one', item.id);
      }
    } else if (activeFeedback.kind === 'all') {
      void runMutation('all', 0);
    }
  }, [activeFeedback, isMutationPending, notifications, runMutation]);

  const goBack = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/home');
    }
  }, [router]);

  const listExtraData = useMemo(() => ({
    isLoading,
    isRefreshing,
    isLoadingMore,
    isMutationPending,
    pendingIds: pendingNotificationIds,
    hasMore,
    refreshError,
    loadMoreError,
    mutationError,
    feedback: activeFeedback,
  }), [activeFeedback, hasMore, isLoading, isLoadingMore, isMutationPending, isRefreshing,
    loadMoreError, mutationError, pendingNotificationIds, refreshError]);

  const emptyContent = useMemo(() => {
    if (isLoading && notifications.length === 0) {
      return (
        <View style={styles.stateBox}>
          <ActivityIndicator color={colors.primary} accessibilityLabel="Loading notifications" />
          <Text style={styles.stateText}>Loading notifications…</Text>
        </View>
      );
    }
    if (initialError !== null && notifications.length === 0) {
      return (
        <View style={styles.stateBox}>
          <ApiErrorRow message={initialError.message} onRetry={retryInitial} />
        </View>
      );
    }
    if (isReady && notifications.length === 0) {
      return (
        <View style={styles.stateBox}>
          <Text style={styles.emptyTitle}>No notifications yet</Text>
          <Text style={styles.stateText}>New notifications will appear here.</Text>
        </View>
      );
    }
    return null;
  }, [initialError, isLoading, isReady, notifications.length, retryInitial]);

  const listHeader = (
    <>
      {unreadCount !== null && unreadCount > 0 ? (
        <Text
          accessibilityLabel={`${unreadCount} unread notifications`}
          style={styles.countLine}
        >
          {`${unreadCount} ${unreadCount === 1 ? 'unread notification' : 'unread notifications'}`}
        </Text>
      ) : null}
      {countError !== null ? (
        <View style={styles.notice}>
          <Text accessibilityRole="alert" style={styles.noticeText}>
            {`Unread count unavailable. ${countError.message}`}
          </Text>
          <Action label="Retry unread count" busy={isCountLoading} onPress={retryCount} />
        </View>
      ) : null}
      {refreshError !== null ? (
        <ApiErrorRow message={refreshError.message} onRetry={handleRefresh} />
      ) : null}
      {mutationError !== null || activeFeedback !== null ? (
        <View style={styles.notice}>
          <Text
            accessibilityRole={mutationError !== null ? 'alert' : undefined}
            accessibilityLiveRegion="polite"
            style={mutationError !== null ? styles.errorText : styles.noticeText}
          >
            {mutationError?.message ?? activeFeedback?.message}
          </Text>
          {mutationError !== null && activeFeedback?.status === 'error' ? (
            <Action
              label={activeFeedback.kind === 'one'
                ? `Retry marking notification ${activeFeedback.id ?? ''} as read`
                : 'Retry marking all as read'}
              disabled={isMutationPending || isLoading}
              onPress={retryFeedback}
            />
          ) : null}
        </View>
      ) : null}
    </>
  );

  const listFooter = useMemo(() => {
    if (notifications.length === 0) {
      return null;
    }
    if (isLoadingMore) {
      return (
        <View style={styles.footer}>
          <ActivityIndicator color={colors.primary} accessibilityLabel="Loading more notifications" />
          <Text style={styles.stateText}>Loading more notifications…</Text>
        </View>
      );
    }
    if (loadMoreError !== null) {
      return (
        <View style={styles.footer}>
          <ApiErrorRow message={loadMoreError.message} onRetry={handleLoadMore} />
        </View>
      );
    }
    if (hasMore) {
      return (
        <View style={styles.footer}>
          <Action
            label="Load more notifications"
            disabled={nextCursor === null || isLoading || isRefreshing || isMutationPending}
            onPress={handleLoadMore}
          />
        </View>
      );
    }
    return (
      <View style={styles.footer}>
        <Text style={styles.stateText}>You’re all caught up.</Text>
      </View>
    );
  }, [handleLoadMore, hasMore, isLoading, isLoadingMore, isMutationPending, isRefreshing,
    loadMoreError, nextCursor, notifications.length]);

  return (
    <View style={styles.screen}>
      <View style={[styles.appBar, { paddingTop: insets.top + spacing.sm }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          hitSlop={8}
          onPress={goBack}
          style={styles.iconButton}
        >
          <BackIcon color={colors.subtitle} size={22} />
        </Pressable>
        <View style={styles.barCenter}>
          <Text accessibilityRole="header" numberOfLines={1} style={styles.appBarTitle}>
            Notifications
          </Text>
          {unreadCount !== null && unreadCount > 0 ? (
            <Text accessibilityLabel={`${unreadCount} unread notifications`} style={styles.appBarCount}>
              {`${unreadCount} unread`}
            </Text>
          ) : null}
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Mark all notifications as read"
          accessibilityState={{ disabled: markAllDisabled, busy: isMarkAllPending }}
          disabled={markAllDisabled}
          onPress={() => { void runMutation('all', 0); }}
          style={({ pressed }) => [styles.markAll, markAllDisabled && styles.markAllDisabled,
            pressed && !markAllDisabled && styles.markAllPressed]}
        >
          <Text style={styles.markAllText}>{isMarkAllPending ? 'Marking…' : 'Mark all'}</Text>
        </Pressable>
      </View>

      <FlatList
        data={notifications}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <NotificationCard
            item={item}
            pending={pendingNotificationIds.includes(item.id)}
            disabled={isMutationPending || isLoading || isRefreshing}
            onMarkRead={() => { void runMutation('one', item.id); }}
          />
        )}
        extraData={listExtraData}
        refreshing={isRefreshing || isLoading}
        onRefresh={handleRefresh}
        contentContainerStyle={[styles.listContent,
          { paddingBottom: insets.bottom + spacing.xxl }]}
        ItemSeparatorComponent={NotificationSeparator}
        ListEmptyComponent={emptyContent}
        ListHeaderComponent={listHeader}
        ListFooterComponent={listFooter}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.phonePrefix },
  appBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
    minHeight: 52,
  },
  iconButton: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  barCenter: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  appBarTitle: {
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '700',
    color: colors.title,
  },
  appBarCount: { ...typography.caption, color: colors.subtitle },
  markAll: {
    minHeight: 40,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markAllText: { ...typography.label, color: colors.primary },
  markAllDisabled: { opacity: 0.45 },
  markAllPressed: { opacity: interactionOpacity.pressed },
  listContent: { padding: spacing.lg, flexGrow: 1 },
  countLine: { ...typography.caption, color: colors.subtitle, marginBottom: spacing.md },
  notice: {
    padding: spacing.md,
    marginBottom: spacing.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    gap: spacing.sm,
  },
  noticeText: { ...typography.body, color: colors.subtitle },
  errorText: { ...typography.body, color: colors.error },
  separator: { height: spacing.md },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  cardUnread: { borderColor: colors.goldTintBorder, backgroundColor: colors.goldTint },
  cardRead: { backgroundColor: colors.surface },
  cardPressed: { opacity: interactionOpacity.pressed },
  cardDisabled: { opacity: 0.8 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  statusGroup: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, flexShrink: 1 },
  indicator: { width: 8, height: 8, borderRadius: 4 },
  indicatorUnread: { backgroundColor: colors.amber },
  indicatorRead: { backgroundColor: colors.border },
  statusText: { ...typography.label, color: colors.subtitle },
  date: { ...typography.caption, color: colors.subtitle, marginStart: spacing.sm },
  notificationTitle: { ...typography.subtitle, color: colors.title, fontWeight: '700' },
  notificationBody: { ...typography.body, color: colors.fieldText },
  cardAction: { ...typography.caption, color: colors.primary, marginTop: spacing.xs },
  stateBox: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl,
    gap: spacing.sm,
  },
  emptyTitle: { ...typography.subtitle, color: colors.title, fontWeight: '600', textAlign: 'center' },
  stateText: { ...typography.caption, color: colors.subtitle, textAlign: 'center' },
  footer: { paddingVertical: spacing.lg, alignItems: 'center', gap: spacing.sm },
  action: {
    minHeight: 44,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: { ...typography.buttonLabel, color: colors.primary },
  actionDisabled: { opacity: 0.5 },
  actionPressed: { opacity: interactionOpacity.pressed },
});
