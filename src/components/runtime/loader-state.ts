/*
 * Loader bookkeeping shared by <Loader/> and anything that waits for it (e.g. the home hero intro).
 * The loader runs on every page: on the first load and again on every client-side navigation.
 */

let pending = false;
const callbacks = new Set<() => void>();

/** Internal (Loader mount): a loader is starting for the current page; onLoaderDone() callbacks wait. */
export function startLoader() {
  pending = true;
}

/** Internal (Loader): the shutter starts leaving; flush waiting callbacks. */
export function markLoaderDone() {
  if (!pending) return;
  pending = false;
  const list = [...callbacks];
  callbacks.clear();
  list.forEach((cb) => cb());
}

/** True when no loader is showing. */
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
