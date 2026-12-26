import { resolvePushNotificationRoute as resolveRoute } from './push-safety';
import type { PushRoute } from './push-safety';

export type { PushRoute } from './push-safety';

/**
 * Push payloads cannot establish request ownership. Until canonical inbox
 * destinations are available, all taps use the existing authenticated inbox.
 */
export function resolvePushNotificationRoute(
  data: unknown,
  context: {
    isAuthenticated: boolean;
    ownedNotificationIds: readonly number[];
  },
): PushRoute {
  return resolveRoute(data, context);
}
