import { useRouter } from 'expo-router';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { Service } from '@/api';
import { useAuth } from '@/auth';
import { ApiErrorRow } from '@/components/home/ApiErrorRow';
import { VehicleItem } from '@/components/home/VehicleItem';
import { MapServiceChips } from '@/components/map/MapServiceChips';
import { BackIcon } from '@/components/vehicle-details/icons';
import { useFavorites } from '@/favorites';
import { useFavoriteVehicles } from '@/hooks/use-favorite-vehicles';
import { colors, radius, spacing, typography } from '@/theme';

function Action({ label, onPress, disabled = false, selected, busy = false }: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  selected?: boolean;
  busy?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled, selected, busy }}
      disabled={disabled}
      onPress={onPress}
      style={[styles.action, selected && styles.selected, disabled && styles.disabled]}
    >
      <Text style={styles.actionText}>{label}</Text>
    </Pressable>
  );
}

export default function FavoritesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user, accessToken } = useAuth();
  const scope = useMemo(() => ({ userId: user?.id, accessToken }), [user?.id, accessToken]);
  const { favoriteIds, isReady, isLoading, isMutationPending, storageError,
    removeFavorite, retryHydration } = useFavorites();
  const { entries, isRefreshing, refresh, retry } = useFavoriteVehicles();
  const [filter, setFilter] = useState<{ scope: typeof scope; id: number } | null>(null);
  const [removal, setRemoval] = useState<{
    scope: typeof scope; id: number; pending: boolean; error: string | null;
  } | null>(null);
  const removalSession = useRef<{ active: boolean; pending: boolean } | null>(null);

  useLayoutEffect(() => {
    const session = { active: true, pending: false };
    removalSession.current = session;
    return () => { session.active = false; };
  }, [scope]);

  const services = useMemo(() => {
    const unique = new Map<number, Service>();
    for (const entry of entries) {
      for (const service of entry.vehicle?.services ?? []) {
        if (!unique.has(service.id)) unique.set(service.id, service);
      }
    }
    return [...unique.values()];
  }, [entries]);
  const selectedId = filter?.scope === scope ? filter.id : null;
  useEffect(() => {
    if (filter && (filter.scope !== scope || !services.some((service) => service.id === filter.id))) {
      setFilter(null);
    }
  }, [filter, scope, services]);

  const visibleEntries = selectedId === null ? entries : entries.filter((entry) =>
    entry.vehicle === null || entry.vehicle.services.some((service) => service.id === selectedId));
  const hasMatch = visibleEntries.some((entry) => entry.vehicle !== null);
  const errors = entries.filter((entry) => entry.error !== null);
  const allFailed = entries.length > 0 && entries.every((entry) => entry.error && entry.vehicle === null);
  const activeRemoval = removal?.scope === scope && favoriteIds.includes(removal.id) ? removal : null;
  const removalDisabled = !isReady || isMutationPending || Boolean(activeRemoval?.pending);

  async function handleRemove(id: number) {
    const session = removalSession.current;
    if (!session?.active || session.pending || removalDisabled) return;
    session.pending = true;
    setRemoval({ scope, id, pending: true, error: null });
    try {
      await removeFavorite(id);
      if (session.active && removalSession.current === session) setRemoval(null);
    } catch {
      if (session.active && removalSession.current === session) {
        setRemoval({ scope, id, pending: false, error: 'Could not remove this favorite. Your saved list is unchanged.' });
      }
    } finally {
      session.pending = false;
    }
  }

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace('/profile');
  }

  const emptyContent = !isReady ? (
    <View style={styles.state}>
      {isLoading ? <>
        <ActivityIndicator color={colors.primary} accessibilityLabel="Loading saved Favorites" />
        <Text style={styles.body}>Loading saved Favorites…</Text>
      </> : <ApiErrorRow message={storageError?.message ?? 'Favorites storage is not ready.'} onRetry={retryHydration} />}
    </View>
  ) : favoriteIds.length === 0 ? (
    <View style={styles.state}>
      <Text style={styles.heading}>No favorites yet</Text>
      <Text style={styles.body}>Your saved service vehicles will appear here.</Text>
      <Action label="Browse Map" onPress={() => router.push('/map')} />
    </View>
  ) : (
    <View style={styles.state}>
      <Text style={styles.heading}>No favorites match this service</Text>
      <Action label="Show all favorites" onPress={() => setFilter(null)} />
    </View>
  );

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={goBack} style={styles.back}>
          <BackIcon color={colors.navy} />
        </Pressable>
        <Text accessibilityRole="header" style={styles.title}>Favorites</Text>
      </View>
      {isReady && favoriteIds.length > 0 ? (
        <View style={styles.filters}>
          <Action label="All" selected={selectedId === null} onPress={() => setFilter(null)} />
          <View style={styles.serviceChips}>
            <MapServiceChips services={services} selectedServiceId={selectedId}
              onSelect={(service) => setFilter({ scope, id: service.id })} />
          </View>
        </View>
      ) : null}
      <FlatList
        data={isReady ? visibleEntries : []}
        keyExtractor={(entry) => String(entry.id)}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + spacing.xxl }]}
        refreshing={isReady ? isRefreshing : isLoading}
        onRefresh={isReady ? refresh : retryHydration}
        alwaysBounceVertical
        ListEmptyComponent={emptyContent}
        ListHeaderComponent={<>
          {activeRemoval?.error ? (
            <View style={styles.notice}>
              <Text accessibilityRole="alert" style={styles.body}>{activeRemoval.error}</Text>
              <Action label={`Retry removing vehicle ${activeRemoval.id}`} disabled={removalDisabled}
                onPress={() => { void handleRemove(activeRemoval.id); }} />
            </View>
          ) : isReady && storageError ? (
            <Text accessibilityRole="alert" style={styles.notice}>{storageError.message}</Text>
          ) : null}
          {errors.length > 0 ? <ApiErrorRow
            message={allFailed ? 'All saved vehicle lookups failed. Your favorites are still saved.' :
              'Some vehicle details could not be loaded or refreshed. Available records are shown below.'}
            onRetry={() => retry()}
          /> : null}
          {selectedId !== null && !hasMatch && visibleEntries.length > 0 ? (
            <View style={styles.notice}>
              <Text style={styles.body}>No resolved favorites match this service. Unresolved entries are shown below.</Text>
              <Action label="Show all favorites" onPress={() => setFilter(null)} />
            </View>
          ) : null}
          {isRefreshing ? <Text accessibilityLiveRegion="polite" style={styles.notice}>Refreshing Favorites…</Text> : null}
        </>}
        renderItem={({ item }) => (
          <View style={styles.row}>
            {item.vehicle ? <VehicleItem vehicle={item.vehicle} userCoords={null} orientation="vertical"
              onPress={(vehicle) => router.push({ pathname: '/vehicle/[id]', params: { id: String(vehicle.id) } })} /> : (
              <View style={styles.unavailable}>
                <Text style={styles.heading}>{`Vehicle ${item.id}`}</Text>
                <Text style={styles.body}>{item.isLoading ? 'Loading vehicle details…' : 'Vehicle details unavailable'}</Text>
                {selectedId !== null ? <Text style={styles.body}>Service match is unknown.</Text> : null}
              </View>
            )}
            {item.isLoading ? <ActivityIndicator color={colors.primary}
              accessibilityLabel={`Loading vehicle ${item.id}`} /> : null}
            {item.error ? <>
              <Text accessibilityRole="alert" style={styles.error}>
                {item.vehicle ? `Showing previously loaded details. ${item.error.message}` : item.error.message}
              </Text>
              <Action label={`Retry vehicle ${item.id}`} disabled={item.isLoading} onPress={() => retry(item.id)} />
            </> : null}
            <Action label={`Remove vehicle ${item.id} from Favorites`} disabled={removalDisabled}
              busy={Boolean(activeRemoval?.pending && activeRemoval.id === item.id)}
              onPress={() => { void handleRemove(item.id); }} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.phonePrefix },
  header: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.border },
  back: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  title: { ...typography.subtitle, color: colors.navy, fontWeight: '700', marginStart: spacing.sm },
  filters: { flexDirection: 'row', alignItems: 'center', paddingStart: spacing.lg },
  serviceChips: { flex: 1 },
  content: { flexGrow: 1, padding: spacing.lg, gap: spacing.lg },
  row: { gap: spacing.sm },
  state: { paddingVertical: spacing.xxl, alignItems: 'center', gap: spacing.lg },
  heading: { ...typography.subtitle, color: colors.title, fontWeight: '700' },
  body: { ...typography.body, color: colors.subtitle },
  unavailable: { padding: spacing.lg, backgroundColor: colors.surface, borderRadius: radius.md,
    borderWidth: 1, borderColor: colors.border, gap: spacing.sm },
  notice: { ...typography.body, color: colors.subtitle, padding: spacing.md, gap: spacing.sm },
  error: { ...typography.body, color: colors.error, paddingHorizontal: spacing.sm },
  action: { minHeight: 44, paddingHorizontal: spacing.lg, paddingVertical: spacing.md,
    borderRadius: radius.md, backgroundColor: colors.surface, borderWidth: 1,
    borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  actionText: { ...typography.buttonLabel, color: colors.primary },
  selected: { backgroundColor: colors.goldTint, borderColor: colors.amber },
  disabled: { opacity: 0.5 },
});
