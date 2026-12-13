import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

import { ApiError, getVehicleById, type Service, type Vehicle } from '@/api';
import { useAuth } from '@/auth';
import { useFavorites } from '@/favorites';

export type FavoriteVehicleEntry = {
  id: number;
  vehicle: Vehicle | null;
  isLoading: boolean;
  error: Error | null;
};

export type UseFavoriteVehiclesResult = {
  entries: FavoriteVehicleEntry[];
  isLoading: boolean;
  isRefreshing: boolean;
  refresh: () => void;
  retry: (vehicleId?: number) => void;
};

type LookupJob = { id: number; isCurrent: () => boolean; run: () => Promise<void> };

// Uncancelled old requests retain their slots across refreshes and screen remounts.
const jobs: LookupJob[] = [];
const inFlightIds = new Set<number>();
const MAX_CONCURRENT_LOOKUPS = 3;

function drainLookups() {
  for (let index = jobs.length - 1; index >= 0; index -= 1) {
    if (!jobs[index].isCurrent()) jobs.splice(index, 1);
  }
  while (inFlightIds.size < MAX_CONCURRENT_LOOKUPS) {
    const index = jobs.findIndex((job) => !inFlightIds.has(job.id));
    if (index === -1) return;
    const [job] = jobs.splice(index, 1);
    inFlightIds.add(job.id);
    void job.run().finally(() => {
      inFlightIds.delete(job.id);
      drainLookups();
    });
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isId(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value > 0;
}

function isService(value: unknown): value is Service {
  return isRecord(value) && isId(value.id) && isRecord(value.name) &&
    typeof value.name.en === 'string' && typeof value.name.ar === 'string' &&
    (value.logo === null || typeof value.logo === 'string');
}

// Validate identity and fields consumed by the existing card and service chips.
function isVehicle(value: unknown, id: number): value is Vehicle {
  return isRecord(value) && value.id === id && value._id === String(id) &&
    Array.isArray(value.services) && value.services.every(isService) &&
    (value.iconMap === null || typeof value.iconMap === 'string') &&
    (value.branch === null || (isRecord(value.branch) && typeof value.branch.name === 'string')) &&
    isRecord(value.geoLocation) && typeof value.geoLocation.latitude === 'number' &&
    typeof value.geoLocation.longitude === 'number';
}

type Scope = { userId: number | null; accessToken: string | null };
type Cycle = { scope: Scope; ids: readonly number[]; ready: boolean };
type Resolver = {
  cycle: Cycle;
  active: boolean;
  generation: number;
  refreshing: boolean;
  rows: Map<number, FavoriteVehicleEntry>;
};
type Snapshot = { cycle: Cycle; refreshing: boolean; rows: Map<number, FavoriteVehicleEntry> };

export function useFavoriteVehicles(): UseFavoriteVehiclesResult {
  const { favoriteIds, isReady } = useFavorites();
  const { status, user, accessToken } = useAuth();
  const accountId = user?.id;
  const userId = status === 'authenticated' && accessToken && isId(accountId) ? accountId : null;
  const scope = useMemo(() => ({ userId, accessToken }), [userId, accessToken]);
  const cycle = useMemo(() => ({ scope, ids: favoriteIds, ready: isReady }), [scope, favoriteIds, isReady]);
  const resolverRef = useRef<Resolver | null>(null);
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);

  const publish = useCallback((resolver: Resolver) => {
    if (resolver.active && resolverRef.current === resolver) {
      setSnapshot({ cycle: resolver.cycle, refreshing: resolver.refreshing, rows: new Map(resolver.rows) });
    }
  }, []);

  const enqueue = useCallback((resolver: Resolver, ids: readonly number[]) => {
    const generation = resolver.generation;
    for (const id of ids) {
      const previous = resolver.rows.get(id);
      resolver.rows.set(id, { id, vehicle: previous?.vehicle ?? null, isLoading: true, error: null });
      const isCurrent = () => resolver.active && resolverRef.current === resolver &&
        resolver.generation === generation && resolver.rows.has(id);
      jobs.push({ id, isCurrent, run: async () => {
        try {
          const response = await getVehicleById(id);
          if (!isCurrent()) return;
          if (!isRecord(response) || response.success !== true || typeof response.message !== 'string' ||
              response.errors !== null ||
              !isVehicle(response.data, id)) {
            throw new Error('Invalid vehicle response');
          }
          resolver.rows.set(id, { id, vehicle: response.data, isLoading: false, error: null });
        } catch (cause) {
          if (!isCurrent()) return;
          resolver.rows.set(id, {
            id,
            vehicle: resolver.rows.get(id)?.vehicle ?? null,
            isLoading: false,
            error: cause instanceof ApiError ? cause : new Error('Vehicle details are unavailable. Retry.'),
          });
        } finally {
          if (isCurrent()) {
            if (![...resolver.rows.values()].some((entry) => entry.isLoading)) {
              resolver.refreshing = false;
            }
            publish(resolver);
          }
        }
      } });
    }
    publish(resolver);
    drainLookups();
  }, [publish]);

  useLayoutEffect(() => {
    const previous = resolverRef.current;
    const rows = new Map<number, FavoriteVehicleEntry>();
    if (cycle.ready && cycle.scope.userId !== null) {
      for (const id of cycle.ids) {
        if (!isId(id) || rows.has(id)) continue;
        const vehicle = previous?.cycle.scope === cycle.scope ? previous.rows.get(id)?.vehicle : null;
        rows.set(id, { id, vehicle: vehicle ?? null, isLoading: true, error: null });
      }
    }
    const resolver: Resolver = { cycle, active: true, generation: 0, refreshing: false, rows };
    resolverRef.current = resolver;
    publish(resolver);
    return () => {
      resolver.active = false;
      drainLookups();
    };
  }, [cycle, publish]);

  useEffect(() => {
    const resolver = resolverRef.current;
    if (resolver?.active && resolver.cycle === cycle) {
      enqueue(resolver, [...resolver.rows.keys()]);
    }
  }, [cycle, enqueue]);

  const refresh = useCallback(() => {
    const resolver = resolverRef.current;
    if (!resolver?.active || resolver.cycle !== cycle) return;
    resolver.generation += 1;
    resolver.refreshing = true;
    enqueue(resolver, [...resolver.rows.keys()]);
  }, [cycle, enqueue]);

  const retry = useCallback((vehicleId?: number) => {
    const resolver = resolverRef.current;
    if (!resolver?.active || resolver.cycle !== cycle) return;
    const ids = [...resolver.rows.values()]
      .filter((entry) => entry.error !== null && !entry.isLoading &&
        (vehicleId === undefined || entry.id === vehicleId))
      .map((entry) => entry.id);
    enqueue(resolver, ids);
  }, [cycle, enqueue]);

  // Mask old accounts and removed IDs before the layout effect creates the next cycle.
  const visible = snapshot?.cycle === cycle ? snapshot : null;
  const entries = useMemo<FavoriteVehicleEntry[]>(() => {
    if (!cycle.ready || userId === null) return [];
    const currentRows = snapshot?.cycle === cycle ? snapshot.rows : null;
    const retainedRows = snapshot?.cycle.scope === cycle.scope ? snapshot.rows : null;
    return cycle.ids.filter(isId).map((id) => currentRows?.get(id) ?? {
      id, vehicle: retainedRows?.get(id)?.vehicle ?? null, isLoading: true, error: null,
    });
  }, [cycle, snapshot, userId]);
  return {
    entries,
    isLoading: entries.some((entry) => entry.isLoading && entry.vehicle === null),
    isRefreshing: Boolean(visible?.refreshing && entries.some((entry) => entry.isLoading)),
    refresh,
    retry,
  };
}
