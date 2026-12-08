/**
 * Small TTL cache with stale fallback and a retry cool-down, so a failing
 * source is not hammered. Per server instance; a database replaces it in
 * Phase 2. No runtime imports (tested with `node --test`).
 */
export interface Cached<T> {
  value: T | null;
  fetchedAt: number | null;
  /** True when the refresh failed and an older value is being served. */
  stale: boolean;
  ok: boolean;
}

interface Entry {
  value: unknown;
  fetchedAt: number | null;
  failedAt: number | null;
}

export const RETRY_MS = 5 * 60_000;

export function createCache(now: () => number = Date.now, onError: (key: string, e: unknown) => void = () => {}) {
  const store = new Map<string, Entry>();
  const inflight = new Map<string, Promise<Cached<unknown>>>();

  function snapshot<T>(e: Entry, ok: boolean): Cached<T> {
    return { value: e.fetchedAt === null ? null : (e.value as T), fetchedAt: e.fetchedAt, stale: !ok && e.fetchedAt !== null, ok };
  }

  return async function get<T>(key: string, ttlMs: number, load: () => Promise<T>): Promise<Cached<T>> {
    const e = store.get(key) ?? { value: null, fetchedAt: null, failedAt: null };
    const t = now();
    if (e.failedAt !== null && t - e.failedAt < RETRY_MS) return snapshot<T>(e, false);
    if (e.failedAt === null && e.fetchedAt !== null && t - e.fetchedAt < ttlMs) return snapshot<T>(e, true);

    const running = inflight.get(key);
    if (running) return running as Promise<Cached<T>>;

    const p = (async () => {
      try {
        const next = { value: await load(), fetchedAt: now(), failedAt: null };
        store.set(key, next);
        return snapshot<T>(next, true);
      } catch (err) {
        onError(key, err);
        const failed = { ...e, failedAt: now() };
        store.set(key, failed);
        return snapshot<T>(failed, false);
      } finally {
        inflight.delete(key);
      }
    })();
    inflight.set(key, p);
    return p;
  };
}
