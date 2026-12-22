"use client";

import { useSyncExternalStore } from "react";

// Phone and tablet breakpoints for the sections that use inline styles.
function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false, // static export renders the desktop layout
  );
}

export function useBreakpoint() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const isTablet = useMediaQuery("(max-width: 1024px)");
  return { isMobile, isTablet };
}
