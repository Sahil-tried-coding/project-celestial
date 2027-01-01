"use client";

import { Shield, Sparkles, Zap, CheckCircle2 } from "lucide-react";

export function AboutPhilosophy() {
  const pillars = [
    {
      icon: Shield,
      title: "Architectural Rigor",
      badge: "Foundation",
      description:
        "We approach architecture with care. Clear service boundaries, thoughtful data models and reliable API contracts help products stay maintainable as needs evolve.",
      details: ["Clear system boundaries", "Well-defined API contracts", "Thoughtful data migrations"],
    },
    {
      icon: Sparkles,
      title: "Luminous Craft",
      badge: "Experience",
      description:
        "Technical excellence without visual distinction is incomplete. We sculpt interfaces with natural physical motion, thoughtful typographic hierarchy, and tactile ergonomics that make complex tools feel intuitive.",
      details: ["Fluid, purposeful interactions", "Accessibility-aware design", "Cohesive design token systems"],
    },
    {
      icon: Zap,
      title: "Enduring Velocity",
      badge: "Execution",
      description:
        "We eliminate bureaucratic drag through tight multidisciplinary squads. Product designers and principal engineers collaborate directly, translating ambition into production software at extraordinary pace.",
      details: ["Repeatable delivery workflows", "Quality checks and refinement", "Clear project communication"],
    },
  ];

  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden py-24 max-sm:py-16 sm:py-32"
      aria-label="About the Studio"
    >
      {/* Ambient background glows */}
      <div
        className="pointer-events-none absolute right-1/4 top-1/3 h-[500px] w-[500px] rounded-full opacity-20 blur-[130px]"
        style={{
          background: "radial-gradient(circle, rgba(127, 99, 159, 0.45) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 max-sm:px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14 max-sm:mb-10 sm:mb-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#7F639F]/30 bg-[#25142E]/70 px-4 py-1.5 backdrop-blur-md mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E0AED0] shadow-[0_0_8px_#E0AED0]" />
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E0AED0]">
              Studio Philosophy
            </span>
          </div>

          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
            At the intersection of rigorous engineering and luminous design.
          </h2>

          <p className="mt-4 text-sm max-sm:text-[15px] sm:text-base text-white/75 max-sm:text-white/85 leading-relaxed font-normal">
            Project Celestial brings software engineering, product thinking and thoughtful design together. We focus on building digital tools around real workflows, clear goals and the people who use them.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between rounded-3xl border border-[#7F639F]/25 bg-gradient-to-b from-[#2e1939]/80 via-[#25142E]/70 to-[#1c0c24]/90 p-8 max-sm:p-5 backdrop-blur-xl transition-all duration-300 hover:border-[#E0AED0]/50 hover:shadow-[0_15px_40px_-10px_rgba(20,10,28,0.9),0_0_25px_rgba(127,99,159,0.15)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#7F639F]/30 bg-[#7F639F]/15 text-[#E0AED0] group-hover:border-[#E0AED0]/40 group-hover:bg-[#E0AED0]/15 transition-colors">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#E0AED0] bg-[#3C4A8F]/25 border border-[#3C4A8F]/40 px-2.5 py-1 rounded-full">
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-white tracking-tight group-hover:text-[#E0AED0] transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="mt-3 text-xs max-sm:text-[13px] sm:text-sm text-white/70 max-sm:text-white/85 leading-relaxed font-normal">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#7F639F]/20 space-y-2">
                  {pillar.details.map((detail, dIdx) => (
                    <div key={dIdx} className="flex items-center gap-2 text-xs text-white/80 font-mono">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#E0AED0] shrink-0" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Studio Benchmarks Bar */}
        <div className="mt-12 max-sm:mt-8 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 max-sm:p-5 sm:p-8 rounded-2xl border border-[#7F639F]/25 bg-[#25142E]/60 backdrop-blur-md">
          {[
            { metric: "Reliable", label: "Reliability by design" },
            { metric: "Efficient", label: "Performance-aware build" },
            { metric: "Inclusive", label: "Accessible experiences" },
            { metric: "Thoughtful", label: "Test and refine" },
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center sm:items-start text-center sm:text-left">
              <span className="font-display text-xl sm:text-[26px] font-bold text-white tracking-tight">
                {item.metric}
              </span>
              <span className="mt-1 text-xs text-white/60 max-sm:text-white/75 font-mono">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

