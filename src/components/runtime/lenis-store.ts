import { useSyncExternalStore } from "react";
import type Lenis from "lenis";

/* Holds the single Lenis instance created by <SiteRuntime/> (null with reduced motion or before mount). */
let current: Lenis | null = null;
const subscribers = new Set<() => void>();

export function getLenis(): Lenis | null {
  return current;
}

/** Internal: called by SiteRuntime when it creates/destroys Lenis. */
export function setLenis(next: Lenis | null) {
  current = next;
  subscribers.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  subscribers.add(fn);
  return () => {
    subscribers.delete(fn);
  };
}

/** React hook: the Lenis instance (re-renders when it is created or destroyed). */
export function useLenis(): Lenis | null {
  return useSyncExternalStore(subscribe, getLenis, () => null);
}
