"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SpotlightText } from "@/components/ui/spotlight-text";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export function BrandManifesto() {
  const containerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const content = contentRef.current;
      const container = containerRef.current;
      if (!content || !container) return;

      const mm = gsap.matchMedia();
      // Desktop (>=640px): unchanged reveal.
      mm.add("(min-width: 640px)", () => {
        gsap.fromTo(
          content,
          { opacity: 0.25, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: container,
              start: "top 85%",
              once: true,
            },
          }
        );
      });
      // Mobile (<640px): fast one-shot reveal, guaranteed final opacity 1.
      mm.add("(max-width: 639px)", () => {
        gsap.fromTo(
          content,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: container,
              start: "top 85%",
              once: true,
              toggleActions: "play none none none",
            },
          }
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="manifesto"
      className="relative flex min-h-[50vh] max-sm:min-h-0 sm:min-h-[60vh] items-center justify-center overflow-hidden py-24 max-sm:py-16 sm:py-32"
      aria-label="Brand Manifesto"
    >
      {/* Ambient Cosmic Radial Nebulae */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[550px] w-[550px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(127, 99, 159, 0.4) 0%, rgba(60, 74, 143, 0.2) 50%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Subtle Orbital Ring Guide */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-[#7F639F]/15 opacity-40 rotate-[-8deg]"
        aria-hidden="true"
      />

      <div ref={contentRef} className="relative z-10 mx-auto max-w-5xl px-6 max-sm:px-5 text-center">
        {/* Subtle Discipline Pill */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#7F639F]/30 bg-[#25142E]/70 px-4 py-1.5 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#E0AED0] shadow-[0_0_8px_#E0AED0]" />
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E0AED0]">
            The Genesis Principle
          </span>
        </div>

        <h2 className="font-display text-3xl max-sm:text-[1.875rem] max-sm:leading-[1.18] font-medium tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl lg:leading-[1.12]">
          <SpotlightText radius={120} ease={0.14}>
            Every great system starts as a single idea.
          </SpotlightText>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl max-sm:max-w-[34ch] text-sm max-sm:text-[15px] sm:text-base text-white/70 max-sm:text-white/85 font-normal leading-relaxed max-sm:leading-[1.6]">
          From concept to constellation. We synthesize strategic architecture, intelligent automation, and fluid interface design into unified digital engines.
        </p>
      </div>
    </section>
  );
}
