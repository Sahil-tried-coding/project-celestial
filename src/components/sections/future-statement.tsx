"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export function FutureStatement() {
  const containerRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const line1 = line1Ref.current;
      const line2 = line2Ref.current;
      const container = containerRef.current;
      if (!line1 || !line2 || !container) return;

      // Split only Line 1 (solid white). Keep Line 2 unsplit so CSS
      // `bg-clip-text text-transparent` gradient paints reliably across all browsers.
      const split = new SplitText(line1, { type: "words,chars", charsClass: "char-item" });

      const mm = gsap.matchMedia();

      // Desktop (>=640px): unchanged scrubbed reveal.
      mm.add("(min-width: 640px)", () => {
        gsap.set(split.chars, { opacity: 0.2, y: 14 });
        gsap.set(line2, { opacity: 0.2, y: 18 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: "top 78%",
            end: "center 55%",
            scrub: 0.6,
          },
        });

        tl.to(split.chars, {
          opacity: 1,
          y: 0,
          stagger: 0.025,
          ease: "power2.out",
        }).to(
          line2,
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out",
          },
          "-=0.2"
        );
      });

      // Mobile (<640px): one-shot reveal instead of scrub, so text never
      // sticks half-dim after a fast thumb flick. Final opacity is 1.
      mm.add("(max-width: 639px)", () => {
        gsap.set(split.chars, { opacity: 0, y: 14 });
        gsap.set(line2, { opacity: 0, y: 18 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: "top 85%",
            once: true,
            toggleActions: "play none none none",
          },
        });

        tl.to(split.chars, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.02,
          ease: "power2.out",
        }).to(
          line2,
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out",
          },
          "-=0.2"
        );
      });

      return () => split.revert();
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[50vh] max-sm:min-h-0 sm:min-h-[60vh] items-center justify-center overflow-hidden py-24 max-sm:py-16 sm:py-32"
      aria-label="Future Statement"
    >
      {/* Ambient Cosmic Radial Nebulae */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[140px]"
        style={{
          background: "radial-gradient(circle, rgba(60, 74, 143, 0.4) 0%, rgba(127, 99, 159, 0.25) 50%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Dimensional Orbital Ellipses */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[450px] w-[850px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-[#7F639F]/20 opacity-30 rotate-[6deg]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 max-sm:px-5 text-center">
        <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-6xl md:text-7xl lg:text-[78px] lg:leading-[1.12]">
          <span ref={line1Ref} className="text-white block">
            We don&apos;t build for now.
          </span>
          <span
            ref={line2Ref}
            className="mt-2 inline-block bg-gradient-to-r from-[#E0AED0] via-[#cbb4d6] to-[#7F639F] bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(224,174,208,0.35)]"
          >
            We build for what&apos;s next.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl max-sm:max-w-[34ch] text-sm max-sm:text-[15px] sm:text-base text-white/70 max-sm:text-white/85 font-normal leading-relaxed max-sm:leading-[1.6]">
          Technology moves exponentially. We engineer systems with modularity and resilience so your infrastructure thrives through the next decade of transformation.
        </p>
      </div>
    </section>
  );
}

