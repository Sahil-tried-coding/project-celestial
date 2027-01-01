"use client";

import * as React from "react";
import { MotionConfig } from "motion/react";
import { ThemeProvider } from "@/components/providers/theme-provider";

/**
 * Single composition point for all client-side providers (theming,
 * future data-fetching clients, analytics, toasts, etc.).
 *
 * `reducedMotion="never"` ensures fluid, hardware-accelerated motion
 * plays reliably across all Windows OS animation configurations.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="never">
        {children}
      </MotionConfig>
    </ThemeProvider>
  );
}
