"use client";

import { useEffect } from "react";

/**
 * Minimal scroll provider — resets scroll restoration so hero sections always
 * start at position 0 on page load. (Lenis smooth-scroll was removed because it
 * fights native momentum scrolling on iOS and janks on mid-range Android.)
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);
  return <>{children}</>;
}
