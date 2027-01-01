"use client";

import * as React from "react";

/**
 * SSR-safe media query hook. Returns `false` on the server and during
 * the first client render to avoid hydration mismatches, then syncs
 * to the real value after mount.
 *
 * Example: const isDesktop = useMediaQuery("(min-width: 768px)");
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = React.useState(false);

  React.useEffect(() => {
    const mediaQueryList = window.matchMedia(query);
    const listener = () => setMatches(mediaQueryList.matches);

    listener();
    mediaQueryList.addEventListener("change", listener);
    return () => mediaQueryList.removeEventListener("change", listener);
  }, [query]);

  return matches;
}
