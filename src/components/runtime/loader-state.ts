/*
 * Loader bookkeeping shared by <Loader/> and anything that waits for it (e.g. the home hero intro).
 * `bootPath` is captured when this module is first evaluated, i.e. during the initial full page load
 * (SiteRuntime in the root layout imports it), so the loader only runs on a real page load of its route,
 * never after a client-side navigation.
 */
const bootPath: string | null = typeof window !== "undefined" ? window.location.pathname : null;

let consumed = false;
let pending = false;
const callbacks = new Set<() => void>();

/**
 * Internal (Loader render): true when this is the full page load of the current route and the loader
 * has not run yet. Marks the loader as pending so onLoaderDone() callbacks wait for it.
 */
export function claimLoader(): boolean {
  if (typeof window === "undefined") return true;
  const show = !consumed && window.location.pathname === bootPath;
  if (show) pending = true;
  return show;
}

/** Internal (Loader): the shutter starts leaving; flush waiting callbacks. */
export function markLoaderDone() {
  consumed = true;
  if (!pending) return;
  pending = false;
  const list = [...callbacks];
  callbacks.clear();
  list.forEach((cb) => cb());
}

/** True when no loader is showing (never shown, finished, or skipped on client navigation). */
export function isLoaderDone(): boolean {
  return !pending;
}

/**
 * Runs `cb` when the loader starts its exit (same moment `ldg` leaves <html>), or immediately when no
 * loader is pending. Returns an unsubscribe function for effect cleanup.
 */
export function onLoaderDone(cb: () => void): () => void {
  if (!pending) {
    cb();
    return () => {};
  }
  callbacks.add(cb);
  return () => {
    callbacks.delete(cb);
  };
}
