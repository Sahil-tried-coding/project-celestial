"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import styles from "./glass-panel.module.css";

export interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  innerClassName?: string;
}

/**
 * Reusable glossy translucent glass container preserving the layered refraction,
 * multi-stop gradient, masked rim border highlight, and internal lighting system
 * adapted strictly to Project Celestial's five-color palette.
 */
export const GlassPanel = React.forwardRef<HTMLDivElement, GlassPanelProps>(
  ({ children, className, innerClassName, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(styles.glassPanel, className)}
        {...props}
      >
        {/* Translucent blurred glass layer + ::before masked rim + ::after specular highlight */}
        <div className={styles.glassSurface} aria-hidden="true" />
        {/* Clipped interior layer keeping rounded corners crisp */}
        <div className={cn(styles.glassInner, innerClassName)}>{children}</div>
      </div>
    );
  },
);

GlassPanel.displayName = "GlassPanel";
