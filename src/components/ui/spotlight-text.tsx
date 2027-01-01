"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import styles from "./spotlight-text.module.css";

interface SpotlightTextProps {
  children: React.ReactNode;
  /** Spotlight radius in pixels (default: 120) */
  radius?: number;
  /** Smoothness factor 0-1, lower is floatier (default: 0.14) */
  ease?: number;
  /** Optional className applied to both text layers for identical wrapping */
  className?: string;
}

/**
 * Desktop-only cursor-following radial spotlight text reveal.
 * Renders two identically wrapped layers: a muted lavender/pink base layer
 * (always accessible to screen readers) and a masked white + soft-pink
 * illuminated layer revealed beneath the fine pointer via rAF interpolation.
 */
export function SpotlightText({
  children,
  radius = 120,
  ease = 0.14,
  className,
}: SpotlightTextProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const litRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    const lit = litRef.current;
    if (!el || !lit) return;

    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let r = 0;
    let tr = 0;
    let raf = 0;
    let first = true;
    let attached = false;

    const resetVars = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      tx = 0;
      ty = 0;
      x = 0;
      y = 0;
      r = 0;
      tr = 0;
      first = true;
      lit.style.setProperty("--x", "50%");
      lit.style.setProperty("--y", "50%");
      lit.style.setProperty("--r", "0px");
      lit.style.setProperty("--lit-o", "0");
    };

    const tick = () => {
      x += (tx - x) * ease;
      y += (ty - y) * ease;
      r += (tr - r) * 0.12;

      const settledOut = tr === 0 && r < 0.2;
      lit.style.setProperty("--x", `${x}px`);
      lit.style.setProperty("--y", `${y}px`);
      lit.style.setProperty("--r", `${settledOut ? 0 : Math.max(r, 0.01)}px`);
      lit.style.setProperty("--lit-o", `${settledOut ? 0 : Math.min(1, r / 8)}`);

      const delta = Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(tr - r);
      if (delta > 0.1) {
        raf = requestAnimationFrame(tick);
      } else {
        if (tr === 0) {
          lit.style.setProperty("--r", "0px");
          lit.style.setProperty("--lit-o", "0");
        }
        raf = 0;
      }
    };

    const go = () => {
      if (!raf) {
        raf = requestAnimationFrame(tick);
      }
    };

    const handleMove = (e: PointerEvent) => {
      // Ignore touch pointers on hybrid devices so taps don't freeze a spotlight circle
      if (e.pointerType && e.pointerType === "touch") return;

      const bounds = lit.getBoundingClientRect();
      tx = e.clientX - bounds.left;
      ty = e.clientY - bounds.top;
      tr = radius;

      // Under OS reduced-motion (e.g. Windows Animation Effects off), track pointer directly 1:1
      // without kinetic inertia or rAF ramp loops while keeping the cursor spotlight functional.
      if (motionQuery.matches) {
        cancelAnimationFrame(raf);
        raf = 0;
        x = tx;
        y = ty;
        r = radius;
        first = false;
        lit.style.setProperty("--x", `${x}px`);
        lit.style.setProperty("--y", `${y}px`);
        lit.style.setProperty("--r", `${r}px`);
        lit.style.setProperty("--lit-o", "1");
        return;
      }

      if (first) {
        x = tx;
        y = ty;
        first = false;
      }
      go();
    };

    const handleLeave = () => {
      tr = 0;
      first = true;
      if (motionQuery.matches) {
        resetVars();
        return;
      }
      go();
    };

    const attach = () => {
      if (attached) return;
      el.addEventListener("pointermove", handleMove);
      el.addEventListener("pointerleave", handleLeave);
      attached = true;
    };

    const detach = () => {
      if (!attached) return;
      el.removeEventListener("pointermove", handleMove);
      el.removeEventListener("pointerleave", handleLeave);
      attached = false;
      resetVars();
    };

    const syncCapability = () => {
      if (pointerQuery.matches) {
        attach();
      } else {
        detach();
      }
    };

    const syncMotion = () => {
      if (motionQuery.matches) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    syncCapability();
    pointerQuery.addEventListener("change", syncCapability);
    motionQuery.addEventListener("change", syncMotion);

    return () => {
      pointerQuery.removeEventListener("change", syncCapability);
      motionQuery.removeEventListener("change", syncMotion);
      detach();
    };
  }, [radius, ease]);

  return (
    <span ref={rootRef} className={cn(styles.spot, className)}>
      <span className={styles.base}>{children}</span>
      <span ref={litRef} className={styles.lit} aria-hidden="true">
        {children}
      </span>
    </span>
  );
}
