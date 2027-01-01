"use client";

import * as React from "react";
import Image from "next/image";

const INTRO_FLAG = "pc_logo_intro_seen";
// Matches globals.css: logo write-on (2.6s) + fade-in delay (2.5s) and
// duration (0.7s) = 3.2s total. A fixed timer is more robust here than
// listening for a specific child animation's `animationend`, since
// `HeroIntro` may wrap pages that don't include every animated piece.
const SEQUENCE_DURATION_MS = 3300;

/**
 * Wraps the hero section (logo + any content that should fade in
 * after it) and decides, once, whether this page load gets the
 * first-time "write-on" treatment.
 *
 * No-flash guarantee:
 * 1. Default (server-rendered) state has no `.pc-intro` class, so the
 *    logo and its siblings are simply visible — what no-JS clients,
 *    crawlers, and reduced-motion users always get.
 * 2. A synchronous inline script runs before the browser paints this
 *    element. Only when this is a fresh session AND motion is
 *    allowed does it add `.pc-intro` to the wrapper — which is what
 *    arms both the logo's clip-path keyframes (`.pc-logo-mask`) and
 *    the delayed fade-up on any descendant `.pc-fade-in-content`
 *    block, via plain descendant selectors in globals.css.
 * 3. Because the decision is synchronous and pre-paint, there's no
 *    frame where content flashes visible then hides, or vice versa.
 */
export function HeroIntro({ children }: { children: React.ReactNode }) {
  const wrapperRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = wrapperRef.current;
    if (!el || !el.classList.contains("pc-intro")) return;
    // Fires once the full sequence (logo write-on + delayed fade-in)
    // has had time to finish. We intentionally do NOT persist a
    // "seen" flag so the animation will replay on every reload.
    const timer = window.setTimeout(() => {
      el.classList.remove("pc-intro");
    }, SEQUENCE_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div ref={wrapperRef} id="pc-hero-intro" suppressHydrationWarning>
      {/* Runs synchronously before paint — see component docblock. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){try{var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(!reduce){var el=document.getElementById("pc-hero-intro");if(el)el.classList.add("pc-intro");}}catch(e){}})();`,
        }}
      />
      {children}
    </div>
  );
}

/**
 * Purely presentational: the theme-aware logo mark with its
 * clip-path mask and traveling "pen" cursor. Animation is entirely
 * controlled by the nearest `.pc-intro` ancestor (see `HeroIntro`) —
 * this component has no timing or session logic of its own.
 */
export function LogoMark({ compact = false }: { compact?: boolean }) {
  const widthClass = compact
    ? "w-[min(56vw,300px)] max-sm:w-[min(62vw,260px)]"
    : "w-[min(80vw,580px)] max-sm:w-[min(88vw,580px)]";
  return (
    <span className="pc-logo-mask relative inline-block">
      <Image
        src="/images/logo-light.png"
        alt="Project Celestial"
        width={1956}
        height={313}
        priority
        className={`block h-auto ${widthClass} max-sm:drop-shadow-[0_2px_18px_rgba(0,0,0,0.9)] dark:hidden`}
      />
      <Image
        src="/images/logo-dark.png"
        alt="Project Celestial"
        width={1956}
        height={313}
        priority
        className={`hidden h-auto ${widthClass} max-sm:drop-shadow-[0_2px_18px_rgba(0,0,0,0.9)] dark:block`}
      />
      <span className="pc-pen-cursor" aria-hidden="true" />
    </span>
  );
}
