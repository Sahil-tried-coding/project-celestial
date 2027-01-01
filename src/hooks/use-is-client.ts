import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * Returns `false` during server rendering and the initial client
 * render, then `true` once mounted on the client — without the
 * "setState inside an effect" anti-pattern. Useful for any component
 * that reads browser-only state (e.g. `next-themes`' resolved theme)
 * and needs to avoid a hydration mismatch.
 */
export function useIsClient() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
