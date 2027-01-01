"use client";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useCountUp } from "@/hooks/use-count-up";
import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

const ORBIT_CARDS = [
  { title: "Custom Software", position: "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2", delay: "0s" },
  { title: "AI Systems", position: "top-1/2 right-0 translate-x-1/4 -translate-y-1/2", delay: "1.2s" },
  { title: "Web Platforms", position: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2", delay: "2.4s" },
  { title: "Product Design", position: "top-1/2 left-0 -translate-x-1/4 -translate-y-1/2", delay: "3.6s" },
];

const PHILOSOPHY_CARDS = [
  {
    title: "Our Mission",
    body: "To help businesses build products that create lasting impact.",
  },
  {
    title: "Our Philosophy",
    body: "Technology should feel effortless, intuitive, and human.",
  },
  {
    title: "Our Vision",
    body: "A future where great software empowers extraordinary ideas.",
  },
];

function StatCard({ value, label, duration, delayMs }: { value: number; label: string; duration: number; delayMs: number }) {
  const { ref, count } = useCountUp(value, duration);
  const { ref: revealRef, isRevealed } = useScrollReveal(0.2);

  return (
    <div
      ref={(el) => {
        // @ts-ignore
        ref.current = el;
        // @ts-ignore
        revealRef.current = el;
      }}
      className={cn(
        "flex flex-col items-center justify-center text-center transition-all duration-700 ease-out",
        isRevealed ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      )}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      <div className="text-4xl font-bold tracking-tight text-white lg:text-5xl">
        {count}
        {value === 98 ? "%" : "+"}
      </div>
      <div className="mt-2 text-sm font-medium tracking-wide text-muted-foreground uppercase">
        {label}
      </div>
    </div>
  );
}

function RevealBlock({ children, delayMs = 0, className }: { children: React.ReactNode; delayMs?: number; className?: string }) {
  const { ref, isRevealed } = useScrollReveal(0.2);
  return (
    <div
      // @ts-ignore
      ref={ref}
      className={cn(
        "transition-all duration-800 ease-out will-change-[transform,opacity]",
        isRevealed ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
        className
      )}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}

export function WhoWeAreSection() {
  return (
    <section className="relative overflow-hidden bg-transparent py-20 lg:py-32">
      <Container>
        {/* Top Grid: Content & Orbit */}
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-8">
          
          {/* Left Column: Content */}
          <div className="flex flex-col justify-center space-y-8">
            <RevealBlock delayMs={0}>
              <span className="text-xs font-semibold tracking-widest text-primary/80 uppercase">
                Who We Are
              </span>
            </RevealBlock>
            
            <RevealBlock delayMs={100}>
              <h2 className="text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.1]">
                We don&apos;t just build software.<br />
                We engineer digital products that move businesses forward.
              </h2>
            </RevealBlock>
            
            <RevealBlock delayMs={200}>
              <div className="max-w-[520px] space-y-6 text-base text-muted-foreground/90 sm:text-lg">
                <p>
                  Project Celestial is a modern software agency focused on building
                  exceptional digital experiences, scalable platforms, and intelligent systems.
                </p>
                <p>
                  We partner with founders, startups, and ambitious companies to transform
                  ideas into products people genuinely love to use.
                </p>
                <p>
                  Every decision is guided by clarity, craftsmanship, and long-term thinking.
                </p>
              </div>
            </RevealBlock>
          </div>

          {/* Right Column: Orbit Visual */}
          <RevealBlock delayMs={300} className="relative flex items-center justify-center min-h-[400px] lg:min-h-[500px]">
            {/* Mobile: Grid fallback behind/around a smaller orb */}
            {/* Desktop: Orbit positioning */}
            
            <div className="relative w-full max-w-[320px] lg:max-w-none lg:w-[400px] lg:h-[400px]">
              
              {/* Glow Orb */}
              <div className="absolute inset-0 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] lg:w-[320px] lg:h-[320px] rounded-full mix-blend-screen opacity-80" 
                   style={{
                     background: "radial-gradient(circle, rgba(185,197,255,0.20) 0%, rgba(143,153,255,0.10) 40%, rgba(108,120,255,0) 70%)"
                   }}
              />
              <div className="absolute inset-0 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[120px] h-[120px] lg:w-[160px] lg:h-[160px] rounded-full mix-blend-screen opacity-60" 
                   style={{
                     background: "radial-gradient(circle, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 70%)"
                   }}
              />

              {/* Glass Cards container - Grid on mobile, absolute orbit on Desktop */}
              <div className="relative z-10 grid grid-cols-2 gap-4 mt-8 lg:mt-0 lg:block lg:h-full lg:w-full">
                {ORBIT_CARDS.map((card, i) => (
                  <div 
                    key={card.title}
                    className={cn(
                      "pc-float rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md",
                      "lg:absolute lg:w-max lg:px-6 lg:py-4",
                      card.position
                    )}
                    style={{ animationDelay: card.delay }}
                  >
                    <span className="text-sm font-medium tracking-wide text-white/90 lg:text-base">
                      {card.title}
                    </span>
                  </div>
                ))}
              </div>

            </div>
          </RevealBlock>
        </div>

        {/* Stats Row */}
        <div className="mt-24 grid grid-cols-1 gap-12 sm:grid-cols-3 lg:mt-32 lg:gap-8">
          <StatCard value={100} label="Projects Delivered" duration={1500} delayMs={0} />
          <StatCard value={50} label="Users Impacted (M)" duration={1500} delayMs={100} />
          <StatCard value={98} label="Client Satisfaction" duration={1500} delayMs={200} />
        </div>

        {/* Section Divider */}
        <RevealBlock delayMs={0} className="mt-24 flex flex-col items-center justify-center space-y-6 lg:mt-32">
          <div className="h-px w-full max-w-3xl bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <span className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
            Built for ambitious companies.
          </span>
        </RevealBlock>

        {/* Philosophy Cards */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-20 lg:gap-8">
          {PHILOSOPHY_CARDS.map((card, i) => (
            <RevealBlock key={card.title} delayMs={i * 100}>
              <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] p-8 backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-white/10 hover:bg-white/[0.04] focus-within:-translate-y-1 focus-within:border-white/10 focus-within:bg-white/[0.04]">
                {/* Glow shadow on hover (requires an inner absolute element or box-shadow. Using box-shadow directly on parent or via inner pseudo element) */}
                <div className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100" 
                     style={{ boxShadow: "0 8px 32px rgba(108,120,255,0.08)" }} 
                />
                
                <h3 className="mb-4 text-xl font-medium tracking-tight text-white">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {card.body}
                </p>
              </div>
            </RevealBlock>
          ))}
        </div>

        {/* Closing Quote */}
        <RevealBlock delayMs={200} className="mt-32 mb-10 flex flex-col items-center justify-center text-center lg:mt-40 lg:mb-20">
          <blockquote className="text-3xl font-medium tracking-tight text-white/90 sm:text-4xl lg:text-5xl lg:leading-[1.1]">
            "Great software isn&apos;t created by chance.<br />
            <span className="text-muted-foreground/80">It&apos;s engineered with intention."</span>
          </blockquote>
          <span className="mt-8 text-sm font-semibold tracking-widest text-primary/80 uppercase">
            — Project Celestial
          </span>
        </RevealBlock>

      </Container>
    </section>
  );
}
