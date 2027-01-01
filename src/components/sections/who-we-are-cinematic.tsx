"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

// ============================================================================
// Shared Context / State 
// ============================================================================
function useCinematicState() {
  const [isMobile, setIsMobile] = useState(false);
  const [prefersMotion, setPrefersMotion] = useState(true);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < 1024);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersMotion(!mq.matches);
    update();
    setIsReady(true);

    const onMotion = (e: MediaQueryListEvent) => setPrefersMotion(!e.matches);
    mq.addEventListener("change", onMotion);
    window.addEventListener("resize", update);

    return () => {
      mq.removeEventListener("change", onMotion);
      window.removeEventListener("resize", update);
    };
  }, []);

  const shouldAnimate = isReady && !isMobile && prefersMotion;
  return { isMobile, prefersMotion, isReady, shouldAnimate };
}

// ============================================================================
// Phase 1 - Pinned Sentence
// ============================================================================
function PhaseOnePinnedSentence({ shouldAnimate, isReady }: { shouldAnimate: boolean; isReady: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      if (!shouldAnimate) return;
      const el = textRef.current;
      if (!el) return;

      const split = new SplitText(el, { type: "words", wordsClass: "wwa-word" });

      gsap.set(split.words, { display: "inline-block", filter: "blur(6px)", opacity: 0 });
      gsap.set(el, { scale: 0.95 });

      // Entrance fade-in before pinning
      gsap.to(split.words, {
        opacity: 0.3,
        scrollTrigger: {
          id: "st-phase-1-entrance",
          trigger: containerRef.current,
          start: "top 80%",
          end: "top 20%",
          scrub: true,
        }
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          id: "st-phase-1-pin",
          trigger: containerRef.current,
          start: "top top",
          end: "+=150%",
          pin: true,
          scrub: true,
          anticipatePin: 1,
          onEnter: () => gsap.set([el, split.words], { willChange: "transform, opacity, filter" }),
          onLeave: () => gsap.set([el, split.words], { willChange: "auto" }),
          onEnterBack: () => gsap.set([el, split.words], { willChange: "transform, opacity, filter" }),
          onLeaveBack: () => gsap.set([el, split.words], { willChange: "auto" }),
        },
      });

      tl.to(
        split.words,
        {
          opacity: 1,
          filter: "blur(0px)",
          x: (index, _, targets) => {
            const mid = targets.length / 2;
            return (index - mid) * 6;
          },
          stagger: 0.05,
          ease: "power1.inOut",
        },
        0,
      );

      tl.to(el, { scale: 1.02, ease: "none" }, 0);

      return () => split.revert();
    },
    { scope: containerRef, dependencies: [shouldAnimate] },
  );

  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    if (shouldAnimate || !isReady) return;
    const el = containerRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [shouldAnimate, isReady]);

  return (
    <section ref={containerRef} className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, oklch(0.78 0.13 280 / 0.25) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <h2
        ref={textRef}
        className="relative z-10 mx-auto max-w-4xl px-6 text-center font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl"
        style={
          !shouldAnimate && isReady
            ? {
                opacity: revealed ? 1 : 0,
                transform: revealed ? "translateY(0)" : "translateY(24px)",
                transition: "opacity 0.8s ease-out, transform 0.8s ease-out",
              }
            : { opacity: isReady ? 1 : 0 }
        }
      >
        Every great system starts as a single idea.
      </h2>
    </section>
  );
}

// ============================================================================
// Phase 2 - The Network Forms
// ============================================================================
function PhaseTwoNetworkForms({ shouldAnimate, isReady }: { shouldAnimate: boolean; isReady: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useGSAP(
    () => {
      if (!isReady) return;
      const el = containerRef.current;
      if (!el) return;

      const paths = gsap.utils.toArray<SVGPathElement>(".wwa-network-path", el);
      const dots = gsap.utils.toArray<SVGCircleElement>(".wwa-network-dot", el);
      const labels = gsap.utils.toArray<HTMLDivElement>(".wwa-network-label", el);

      gsap.set(dots, { opacity: 0 });
      gsap.set(labels, { opacity: 0, y: 10 });

      paths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      });

      const tl = gsap.timeline({
        paused: !shouldAnimate,
        scrollTrigger: shouldAnimate
          ? {
              id: "st-phase-2-network",
              trigger: el,
              start: "top 60%",
              end: "bottom 80%",
              scrub: true,
            }
          : undefined,
      });

      tl.to(dots, { opacity: 1, stagger: 0.1, duration: 1 }, 0);
      tl.to(paths, { strokeDashoffset: 0, stagger: 0.2, duration: 2, ease: "none" }, 0.5);
      tl.to(labels, { opacity: 1, y: 0, stagger: 0.2, duration: 1, ease: "power2.out" }, 1.5);

      if (!shouldAnimate && revealed) tl.play();
    },
    { scope: containerRef, dependencies: [shouldAnimate, isReady, revealed] }
  );

  useEffect(() => {
    if (shouldAnimate || !isReady) return;
    const el = containerRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [shouldAnimate, isReady]);

  const nodes = [
    { id: "n1", label: "Custom Software", cx: 150, cy: 150, align: "top-left" },
    { id: "n2", label: "AI Systems", cx: 650, cy: 200, align: "top-right" },
    { id: "n3", label: "Web Platforms", cx: 250, cy: 450, align: "bottom-left" },
    { id: "n4", label: "Product Design", cx: 550, cy: 500, align: "bottom-right" },
  ];

  const lines = [
    { id: "l1", x1: 150, y1: 150, x2: 650, y2: 200 },
    { id: "l2", x1: 650, y1: 200, x2: 550, y2: 500 },
    { id: "l3", x1: 550, y1: 500, x2: 250, y2: 450 },
    { id: "l4", x1: 250, y1: 450, x2: 150, y2: 150 },
    { id: "l5", x1: 150, y1: 150, x2: 550, y2: 500 },
  ];

  return (
    <section ref={containerRef} className="relative flex min-h-screen items-center justify-center py-24 overflow-hidden">
      <div className="relative w-full max-w-5xl mx-auto aspect-[4/3] sm:aspect-video px-4">
        <svg viewBox="0 0 800 600" className="w-full h-full text-white/10" preserveAspectRatio="xMidYMid meet">
          {lines.map((line) => (
            <path
              key={line.id}
              className="wwa-network-path stroke-current"
              strokeWidth="2"
              fill="none"
              d={`M ${line.x1} ${line.y1} L ${line.x2} ${line.y2}`}
            />
          ))}
          {nodes.map((node) => (
            <circle
              key={`dot-${node.id}`}
              className="wwa-network-dot fill-white"
              cx={node.cx}
              cy={node.cy}
              r="4"
            />
          ))}
        </svg>

        {nodes.map((node) => {
          const leftPct = `${(node.cx / 800) * 100}%`;
          const topPct = `${(node.cy / 600) * 100}%`;
          const isRight = node.align.includes("right");
          const isBottom = node.align.includes("bottom");

          return (
            <div
              key={`label-${node.id}`}
              className="absolute w-0 h-0"
              style={{ left: leftPct, top: topPct }}
            >
              <div
                className="wwa-network-label absolute flex items-center gap-3 w-max"
                style={{
                  ...(isRight ? { left: 16 } : { right: 16 }),
                  ...(isBottom ? { top: 8 } : { bottom: 8 }),
                }}
              >
                {!isRight && (
                  <div className="text-sm md:text-base font-medium tracking-wide text-white/90">
                    {node.label}
                  </div>
                )}
                <div
                  className="w-2 h-2 rounded-full bg-primary/80 ring-1 ring-primary"
                  style={{ boxShadow: "0 0 16px 2px oklch(0.78 0.13 280 / 0.6)" }}
                />
                {isRight && (
                  <div className="text-sm md:text-base font-medium tracking-wide text-white/90">
                    {node.label}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ============================================================================
// Phase 3 - Moving Through
// ============================================================================
function PhaseThreeMovingThrough({ shouldAnimate, isReady }: { shouldAnimate: boolean; isReady: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const perspectiveWrapperRef = useRef<HTMLDivElement>(null);
  const layersRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    if (!isReady || !shouldAnimate) return;
    const section = sectionRef.current;
    if (!section) return;

    gsap.set(layersRef.current, { z: -500, scale: 0.8, opacity: 0 });

    const stConfig = {
      trigger: section,
      start: "top bottom",
      end: "bottom top",
    };

    gsap.timeline({
      scrollTrigger: {
        ...stConfig,
        id: "st-phase-3-layer-0",
        scrub: 0.5,
        onEnter: () => gsap.set(layersRef.current, { willChange: "transform, opacity" }),
        onLeave: () => gsap.set(layersRef.current, { willChange: "auto" }),
        onEnterBack: () => gsap.set(layersRef.current, { willChange: "transform, opacity" }),
        onLeaveBack: () => gsap.set(layersRef.current, { willChange: "auto" }),
      }
    })
    .to(layersRef.current[0], { opacity: 0.5, duration: 0.2 })
    .to(layersRef.current[0], { z: 800, scale: 1.5, duration: 0.8 }, 0)
    .to(layersRef.current[0], { opacity: 0, duration: 0.2 }, 0.8);

    gsap.timeline({
      scrollTrigger: {
        ...stConfig,
        id: "st-phase-3-layer-1",
        scrub: 1.0,
      }
    })
    .to(layersRef.current[1], { opacity: 0.8, duration: 0.2 })
    .to(layersRef.current[1], { z: 600, scale: 1.3, duration: 0.8 }, 0)
    .to(layersRef.current[1], { opacity: 0, duration: 0.2 }, 0.8);

    gsap.timeline({
      scrollTrigger: {
        ...stConfig,
        id: "st-phase-3-layer-2",
        scrub: 1.5,
      }
    })
    .to(layersRef.current[2], { opacity: 1, duration: 0.2 })
    .to(layersRef.current[2], { z: 400, scale: 1.1, duration: 0.8 }, 0)
    .to(layersRef.current[2], { opacity: 0, duration: 0.2 }, 0.8);

  }, { scope: sectionRef, dependencies: [shouldAnimate, isReady] });

  if (!shouldAnimate && isReady) {
    return <div className="h-16 w-full" aria-hidden="true" />;
  }

  return (
    <section ref={sectionRef} className="relative h-[80vh] w-full overflow-hidden bg-transparent">
      <div 
        ref={perspectiveWrapperRef} 
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ perspective: "1200px" }}
      >
        <div 
          ref={el => { layersRef.current[0] = el; }}
          className="absolute inset-0 w-full h-full flex items-center justify-center"
          style={{ transformStyle: "preserve-3d" }}
        >
           <div className="absolute w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] mix-blend-screen" />
        </div>

        <div 
          ref={el => { layersRef.current[1] = el; }}
          className="absolute inset-0 w-full h-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="absolute top-[20%] left-[30%] w-2 h-2 rounded-full bg-white/60 shadow-[0_0_12px_rgba(255,255,255,0.8)]" />
          <div className="absolute top-[70%] left-[75%] w-3 h-3 rounded-full bg-primary/80 shadow-[0_0_16px_var(--color-primary)]" />
          <div className="absolute top-[85%] left-[20%] w-1.5 h-1.5 rounded-full bg-white/40" />
          <div className="absolute top-[30%] left-[85%] w-2.5 h-2.5 rounded-full bg-primary/50 shadow-[0_0_8px_var(--color-primary)]" />
          <div className="absolute top-[45%] left-[10%] w-1 h-1 rounded-full bg-white/50" />
        </div>

        <div 
          ref={el => { layersRef.current[2] = el; }}
          className="absolute inset-0 w-full h-full flex items-center justify-center"
          style={{ transformStyle: "preserve-3d" }}
        >
           <div className="w-[60%] h-[60%] border border-white/5 rounded-full" />
           <div className="absolute w-[40%] h-[40%] border border-white/10 rounded-full rotate-45" />
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// Phase 4 - The Statement
// ============================================================================
function PhaseFourTheStatement({ shouldAnimate, isReady }: { shouldAnimate: boolean; isReady: boolean }) {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      if (!shouldAnimate) return;
      const el = textRef.current;
      if (!el) return;

      // 1. SplitText split exactly once in setup
      const split = new SplitText(el, { type: "chars,words", charsClass: "wwa-char", wordsClass: "wwa-word inline-block mr-3" });
      
      gsap.set(split.chars, { opacity: 0, y: 12 });

      // Entrance fade-in before pinning
      gsap.to(split.chars, {
        opacity: 0.2,
        y: 6,
        scrollTrigger: {
          id: "st-phase-4-entrance",
          trigger: containerRef.current,
          start: "top 80%",
          end: "top 20%",
          scrub: true,
        }
      });

      // 2. Second pin in sequence
      const tl = gsap.timeline({
        scrollTrigger: {
          id: "st-phase-4-pin",
          trigger: containerRef.current,
          start: "top top", // Triggers when Phase 4 reaches top (which is after Phase 3 completely scrolls away)
          end: "+=150%", // Generous scroll space for character-by-character reveal
          pin: true,
          scrub: true,
          anticipatePin: 1,
          // 4. will-change discipline
          onEnter: () => gsap.set(split.chars, { willChange: "transform, opacity" }),
          onLeave: () => gsap.set(split.chars, { willChange: "auto" }),
          onEnterBack: () => gsap.set(split.chars, { willChange: "transform, opacity" }),
          onLeaveBack: () => gsap.set(split.chars, { willChange: "auto" }),
        }
      });

      tl.to(split.chars, {
        opacity: 1,
        y: 0,
        stagger: 0.04,
        ease: "expo.out",
      });

      return () => split.revert();
    },
    { scope: containerRef, dependencies: [shouldAnimate] }
  );

  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    if (shouldAnimate || !isReady) return;
    const el = containerRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [shouldAnimate, isReady]);

  return (
    <section 
      ref={containerRef} 
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-transparent"
    >
      {/* 3. No perspective or preserve-3d present here. Pure 2D setup. */}
      <h2
        ref={textRef}
        className="relative z-10 mx-auto max-w-5xl px-6 text-center font-display text-4xl font-medium tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl lg:leading-[1.1]"
        style={
          !shouldAnimate && isReady
            ? {
                opacity: revealed ? 1 : 0,
                transform: revealed ? "translateY(0)" : "translateY(24px)",
                transition: "opacity 1.2s ease-out, transform 1.2s ease-out",
              }
            : { opacity: isReady ? 1 : 0 }
        }
      >
        We don&apos;t build for now.<br />
        <span className="text-muted-foreground/80">We build for what&apos;s next.</span>
      </h2>
    </section>
  );
}

// ============================================================================
// Main Export
// ============================================================================
export function WhoWeAreCinematic() {
  const state = useCinematicState();
  
  return (
    <div id="who-we-are" aria-label="Who We Are" style={{ background: "var(--background)" }} suppressHydrationWarning>
      <PhaseOnePinnedSentence {...state} />
      <PhaseTwoNetworkForms {...state} />
      <PhaseThreeMovingThrough {...state} />
      <PhaseFourTheStatement {...state} />
    </div>
  );
}
