import { useEffect, useRef } from 'react';
import { AppState, Platform } from 'react-native';
import { router } from 'expo-router';

import { useAuth } from '@/auth';
import {
  configurePushNotificationsOnce,
  handlePushAuthFailure,
  getPushPermissionState,
  requestPushPermissionExplicitly,
  retryPendingPushRevocation,
  setPushSession,
  startPushTokenListener,
  syncPushInstallation,
} from './push-installation';
import { resolvePushNotificationRoute } from './push-routing';
import { addNotificationResponseReceivedListener, getLastNotificationResponseAsync } from 'expo-notifications';
import { useNotifications } from './notifications-context';

/**
 * B7.6c: wires push registration to existing auth session transitions.
 * No inbox/push coupling: push transport never creates local inbox records.
 */
export function PushRegistrationBridge() {
  const { status, user, accessToken } = useAuth();
  const { notifications, refresh } = useNotifications();

  const routeContextRef = useRef({
    isAuthenticated: false,
    ownedNotificationIds: [] as readonly number[],
  });
  useEffect(() => {
    // Updated in an effect (never during render) so tap routing always sees a
    // committed account/inbox snapshot; initial value is the safe inbox fallback.
    routeContextRef.current = {
      isAuthenticated: status === 'authenticated'
        && accessToken !== null
        && typeof user?.id === 'number'
        && Number.isSafeInteger(user.id)
        && user.id > 0,
      ownedNotificationIds: notifications.map((item) => item.id),
    };
  }, [status, accessToken, user?.id, notifications]);

  useEffect(() => {
    configurePushNotificationsOnce();
    startPushTokenListener();
  }, []);

  useEffect(() => {
    if (status === 'authenticated' && accessToken && typeof user?.id === 'number' && Number.isSafeInteger(user.id) && user.id > 0) {
      // setPushSession() already starts registration and safe retry for the new session.
      setPushSession({ userId: user.id, accessToken });
      if (Platform.OS === 'ios') {
        let active = true;
        void getPushPermissionState().then(async (permission) => {
          if (!active || permission !== 'undetermined') return;
          await requestPushPermissionExplicitly();
          if (active) await syncPushInstallation('session');
        }).catch(() => {
          // Registration can retry on activation; never force a permission prompt.
        });
        return () => { active = false; };
      }
      return;
    }

    // Loading/unauthenticated: clear local push session binding. Logout revocation is handled explicitly by signOut.
    handlePushAuthFailure();
    setPushSession(null);
  }, [status, user?.id, accessToken]);

  useEffect(() => {
    const sub = AppState.addEventListener('change', (next) => {
      if (next === 'active') {
        void retryPendingPushRevocation();
        void syncPushInstallation('session');
      }
    });
    return () => sub.remove();
  }, []);

  useEffect(() => {
    const routeForResponse = (response: Awaited<ReturnType<typeof getLastNotificationResponseAsync>>) => {
      if (response === null) return;
      const route = resolvePushNotificationRoute(
        response.notification.request.content.data,
        routeContextRef.current,
      );
      // Push tap is transport only; inbox remains server-canonical.
      void refresh();
      router.push(route as never);
    };

    let mounted = true;
    void getLastNotificationResponseAsync().then((response) => {
      if (mounted) routeForResponse(response);
    }).catch(() => {
      // no-op: invalid/missing payload falls back to no navigation
    });

    const sub = addNotificationResponseReceivedListener(routeForResponse);
    return () => {
      mounted = false;
      sub.remove();
    };
  }, [refresh]);

  return null;
}
