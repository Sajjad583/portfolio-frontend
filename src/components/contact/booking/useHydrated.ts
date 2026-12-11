import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** False during the server render and hydration, true afterwards (for values that depend on the visitor's clock or locale). */
export default function useHydrated() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}
