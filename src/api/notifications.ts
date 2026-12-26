import { apiGet, apiPatch } from './http-client';

/**
 * B7.4 — canonical authenticated notification inbox contract (B7.2 §14.5,
 * B7.3-B/C implementation). The mobile client sends no owner, read-state,
 * timestamp, page-number or device field; the server derives visibility,
 * ordering, cursor continuation and counts.
 */
export const NOTIFICATIONS_PAGE_SIZE = 20;

export type UserNotification = {
  id: number;
  title: string | null;
  body: string | null;
  description: string | null;
  type: string | null;
  isRead: boolean;
  readAt: string | null;
  expiredAt: string | null;
  createdAt: string | null;
  updatedAt: string | null;
  destination: null;
};

export type NotificationsMetaData = {
  totalCount: number;
  currentCount: number;
  itemsPerPage: number;
  hasMore: boolean;
  /** Opaque Backend cursor. Null is the only terminal page marker. */
  nextCursor: string | null;
  snapshotId: number;
};

export type NotificationsListData = {
  list: UserNotification[];
  metaData: NotificationsMetaData;
  /** Global server count, never a count of the loaded page. */
  unreadCount: number;
};

export type NotificationsEnvelope<TData> = {
  success: boolean;
  message?: string;
  data: TData | null;
  errors?: unknown;
};

export type NotificationsListResponse = NotificationsEnvelope<NotificationsListData>;
export type UnreadCountResponse = NotificationsEnvelope<{ unreadCount: number }>;
export type MarkNotificationReadResponse = NotificationsEnvelope<{
  notification: UserNotification;
  unreadCount: number;
}>;
export type MarkAllReadResponse = NotificationsEnvelope<{
  markedCount: number;
  unreadCount: number;
}>;

type EmptyNotificationBody = Record<string, never>;

function listPath(cursor: string | null): string {
  const parts = [`perPage=${encodeURIComponent(String(NOTIFICATIONS_PAGE_SIZE))}`];
  if (cursor !== null && cursor.length > 0) {
    parts.push(`cursor=${encodeURIComponent(cursor)}`);
  }
  return `user-notifications/mine?${parts.join('&')}`;
}

/** GET first page (cursor null) or continuation of the exact current cursor. */
export function getMyNotifications(cursor: string | null): Promise<NotificationsListResponse> {
  return apiGet<NotificationsListResponse>(listPath(cursor));
}

/** GET the global unread count; the inbox list must not derive it from rows. */
export function getNotificationsUnreadCount(): Promise<UnreadCountResponse> {
  return apiGet<UnreadCountResponse>('user-notifications/unread-count');
}

/** PATCH one visible notification. The empty object is the accepted body. */
export function markNotificationRead(id: number): Promise<MarkNotificationReadResponse> {
  return apiPatch<MarkNotificationReadResponse, EmptyNotificationBody>(
    `user-notifications/${encodeURIComponent(String(id))}/read`,
    {},
  );
}

/** PATCH only the server-captured currently-unread visible set. */
export function markAllNotificationsRead(): Promise<MarkAllReadResponse> {
  return apiPatch<MarkAllReadResponse, EmptyNotificationBody>('user-notifications/read-all', {});
}
