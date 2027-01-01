"use client";

import { useState } from "react";
import { Code, Cpu, Globe, Palette, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

interface Capability {
  id: string;
  title: string;
  icon: typeof Code;
  shortDesc: string;
  details: string;
  deliverables: string[];
  techStack: string[];
  position: { x: number; y: number }; // Percentage in constellation view
}

const capabilities: Capability[] = [
  {
    id: "software",
    title: "Custom Software",
    icon: Code,
    shortDesc: "Enterprise Architecture & Distributed Backends",
    details:
      "We design modular software, clear API contracts and dependable data flows. Each solution is shaped around real product requirements.",
    deliverables: [
      "Distributed Cloud Architectures",
      "Event-Driven Microservices",
      "High-Throughput APIs & Gateways",
      "Security-conscious system design",
    ],
    techStack: ["Rust", "Go", "TypeScript", "Kafka", "PostgreSQL", "Docker", "Kubernetes"],
    position: { x: 22, y: 28 },
  },
  {
    id: "ai",
    title: "AI Systems",
    icon: Cpu,
    shortDesc: "Autonomous Agents & Applied Intelligence",
    details:
      "Transforming frontier intelligence into production-grade business leverage. We engineer deterministic reasoning workflows, self-correcting agent teams, and domain-tuned retrieval systems.",
    deliverables: [
      "Multi-Agent Workflow Engines",
      "RAG & High-Dimension Vector Search",
      "Domain-Specific LLM Fine-Tuning",
      "Predictive Analytics & Computer Vision",
    ],
    techStack: ["Python", "PyTorch", "LangGraph", "vLLM", "Pinecone", "pgvector", "FastAPI"],
    position: { x: 78, y: 22 },
  },
  {
    id: "web",
    title: "Web Platforms",
    icon: Globe,
    shortDesc: "High-Performance Applications & Real-Time UX",
    details:
      "Web applications that feel as responsive and tactile as native desktop software. Sub-second loads, 60fps animations, real-time collaboration, and flawless multi-device ergonomics.",
    deliverables: [
      "Next-Gen React & Next.js Platforms",
      "Real-Time Multiplayer Collaboration",
      "WebGL & Interactive 3D Canvases",
      "Offline-First Progressive Web Apps",
    ],
    techStack: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Motion", "WebSockets"],
    position: { x: 28, y: 72 },
  },
  {
    id: "design",
    title: "Product Design",
    icon: Palette,
    shortDesc: "Design Systems & Fluid Physical Motion",
    details:
      "Where mathematical rigor meets tactile beauty. We craft comprehensive design languages, tokenized component systems, and natural motion choreography that captivate users and elevate brand equity.",
    deliverables: [
      "Design Systems & Component Libraries",
      "Interactive Prototyping & Physics",
      "Motion Choreography & Spatial Audio",
      "UX Architecture & Accessibility Audits",
    ],
    techStack: ["Figma Tokens", "Storybook", "Framer", "CSS Houdini", "Radix Primitives"],
    position: { x: 74, y: 78 },
  },
];

export function CapabilitiesConstellation() {
  const [activeId, setActiveId] = useState<string>("software");
  const activeCap = capabilities.find((c) => c.id === activeId) || capabilities[0];

  return (
    <section
      id="capabilities"
      className="relative scroll-mt-24 overflow-hidden py-24 max-sm:py-16 sm:py-32"
      aria-label="Capabilities Constellation"
    >
      {/* Ambient background depth nebulae */}
      <div
        className="pointer-events-none absolute -left-40 top-1/4 h-[600px] w-[600px] rounded-full opacity-25 blur-[140px]"
        style={{
          background: "radial-gradient(circle, rgba(60, 74, 143, 0.4) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 bottom-1/4 h-[600px] w-[600px] rounded-full opacity-25 blur-[140px]"
        style={{
          background: "radial-gradient(circle, rgba(127, 99, 159, 0.35) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 max-sm:px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 max-sm:mb-10 sm:mb-20 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#7F639F]/30 bg-[#25142E]/70 px-4 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E0AED0] shadow-[0_0_8px_#E0AED0]" />
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E0AED0]">
              Constellation of Disciplines
            </span>
          </div>

          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
            Engineering Capabilities
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm max-sm:text-[15px] sm:text-base text-white/70 max-sm:text-white/85">
            Four interconnected orbital disciplines powering the next generation of creative technology and enterprise software.
          </p>
        </div>

        {/* Mobile (<640px): horizontal pill tabs so the detail panel below
            updates in the same viewport. Desktop cards unchanged. */}
        <div
          className="sm:hidden -mx-5 mb-6 flex snap-x flex-row gap-2 overflow-x-auto px-5 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Select capability"
        >
          {capabilities.map((cap) => {
            const Icon = cap.icon;
            const isActive = cap.id === activeId;
            return (
              <button
                key={cap.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(cap.id)}
                className={cn(
                  "inline-flex min-h-11 shrink-0 snap-start items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors duration-150 active:scale-[0.98]",
                  isActive
                    ? "border-[#E0AED0]/70 bg-[#351e42] text-white shadow-[0_0_20px_rgba(224,174,208,0.25)]"
                    : "border-[#7F639F]/30 bg-[#25142E]/70 text-white/75"
                )}
              >
                <Icon className={cn("h-4 w-4", isActive ? "text-[#E0AED0]" : "text-white/70")} />
                <span>{cap.title}</span>
              </button>
            );
          })}
        </div>

        {/* 4 Interactive Capability Tabs / Constellation Nodes */}
        <div className="grid grid-cols-1 max-sm:hidden sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {capabilities.map((cap) => {
            const Icon = cap.icon;
            const isActive = cap.id === activeId;
            return (
              <button
                key={cap.id}
                type="button"
                onClick={() => setActiveId(cap.id)}
                className={cn(
                  "group relative flex flex-col items-start p-6 rounded-2xl border text-left transition-[border-color,background-color] duration-200 cursor-pointer overflow-hidden",
                  "active:scale-[0.98] transition-transform duration-150",
                  isActive
                    ? "bg-[#351e42] border-[#E0AED0]/70 shadow-[0_10px_35px_-8px_rgba(20,10,28,0.9),0_0_25px_rgba(224,174,208,0.25)] scale-[1.02]"
                    : "bg-[#25142E]/70 border-[#7F639F]/25 hover:border-[#7F639F]/60 hover:bg-[#2e193a]/80"
                )}
              >
                {/* Active node starlight glow */}
                {isActive && (
                  <div
                    className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full opacity-40 blur-2xl"
                    style={{ background: "#E0AED0" }}
                    aria-hidden="true"
                  />
                )}

                {/* Smooth layout indicator on active tab */}
                {isActive && (
                  <motion.div
                    layoutId="activeCapabilityHighlight"
                    className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#E0AED0]/80 shadow-[inset_0_0_20px_rgba(224,174,208,0.15)]"
                    transition={{
                      type: "spring",
                      duration: 0.4,
                      bounce: 0.15,
                    }}
                    aria-hidden="true"
                  />
                )}

                <div className="flex items-center justify-between w-full mb-4 relative z-10">
                  <div
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-xl border transition-colors",
                      isActive
                        ? "bg-[#E0AED0]/20 border-[#E0AED0] text-[#E0AED0]"
                        : "bg-[#7F639F]/15 border-[#7F639F]/30 text-white/80 group-hover:text-[#E0AED0] group-hover:border-[#E0AED0]/40"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className={cn(
                      "text-xs font-mono transition-colors",
                      isActive ? "text-[#E0AED0]" : "text-[#7F639F]"
                    )}
                  >
                    0{capabilities.indexOf(cap) + 1}
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold text-white tracking-tight relative z-10">
                  {cap.title}
                </h3>
                <p className="mt-1 text-xs text-white/65 leading-relaxed line-clamp-2 relative z-10">
                  {cap.shortDesc}
                </p>

                <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-[#E0AED0] opacity-0 group-hover:opacity-100 transition-opacity relative z-10">
                  <span>Explore discipline</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Capability Showcase Panel (Selected Constellation Focus) */}
        <div className="relative rounded-3xl max-sm:rounded-2xl border border-[#7F639F]/30 bg-gradient-to-b from-[#2e1939] via-[#25142E] to-[#1e0e26] p-6 max-sm:p-5 sm:p-10 lg:p-12 shadow-[0_20px_60px_-15px_rgba(20,10,28,0.9),0_0_30px_rgba(127,99,159,0.1)] overflow-hidden">
          {/* Constellation SVG Accent Pattern */}
          <div className="pointer-events-none absolute top-4 right-4 sm:top-8 sm:right-8 opacity-20">
            <svg width="140" height="140" viewBox="0 0 100 100" fill="none" className="text-[#E0AED0]">
              <circle cx="20" cy="20" r="3" fill="currentColor" />
              <circle cx="80" cy="30" r="3" fill="currentColor" />
              <circle cx="50" cy="80" r="3" fill="currentColor" />
              <line x1="20" y1="20" x2="80" y2="30" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="80" y1="30" x2="50" y2="80" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="50" y1="80" x2="20" y2="20" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
            </svg>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeCap.id}
              initial={{
                opacity: 0,
                y: 8,
                filter: "blur(4px)",
              }}
              animate={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
              }}
              exit={{
                opacity: 0,
                y: -6,
                filter: "blur(4px)",
              }}
              transition={{
                duration: 0.22,
                ease: [0.23, 1, 0.32, 1], // Emil Kowalski --ease-out curve
              }}
              className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-8 lg:gap-12 items-start"
            >
              {/* Left: Overview, Detailed Description, Deliverables */}
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#7F639F]/35 bg-[#25142E]/80 px-3.5 py-1 text-xs text-[#E0AED0] font-mono mb-4">
                  <span>Discipline Focus</span>
                  <span className="text-white/40">•</span>
                  <span className="text-white">{activeCap.title}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                  {activeCap.shortDesc}
                </h3>

                <p className="mt-4 text-sm max-sm:text-[15px] sm:text-base text-white/80 max-sm:text-white/90 leading-relaxed font-normal">
                  {activeCap.details}
                </p>

                <div className="mt-8">
                  <h4 className="text-xs max-sm:text-[11px] uppercase tracking-[0.16em] max-sm:tracking-[0.12em] text-[#E0AED0] font-mono mb-4">
                    Key Capabilities & Deliverables
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeCap.deliverables.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2.5 rounded-xl border border-[#7F639F]/20 bg-[#25142E]/50 px-3.5 py-2.5 max-sm:min-h-11 text-xs max-sm:text-[13px] sm:text-sm text-white/90"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#E0AED0] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Technical Stack & Architecture Assurance */}
              <div className="rounded-2xl border border-[#7F639F]/25 bg-[#25142E]/70 p-6 max-sm:p-5 sm:p-7 backdrop-blur-md">
                <h4 className="text-xs max-sm:text-[11px] uppercase tracking-[0.16em] max-sm:tracking-[0.12em] text-[#E0AED0] font-mono mb-4">
                  Core Technologies & Tools
                </h4>
                <div className="flex flex-wrap gap-2 mb-8">
                  {activeCap.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-lg border border-[#7F639F]/30 bg-[#351e42]/60 max-sm:bg-white/[0.06] px-3 py-1.5 text-xs font-mono text-white/90 hover:border-[#E0AED0]/50 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="rounded-xl border border-[#3C4A8F]/40 bg-[#3C4A8F]/15 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-white mb-1">
                    <span className="h-2 w-2 rounded-full bg-[#E0AED0]" />
                    <span>Engineering Practice</span>
                  </div>
                  <p className="text-xs max-sm:text-[13px] text-white/70 max-sm:text-white/85 leading-relaxed">
                    We prioritise thoughtful testing, repeatable delivery workflows and visibility into how systems behave in production.
                  </p>
                </div>

                <div className="mt-6 pt-6 border-t border-[#7F639F]/20 flex items-center justify-between">
                  <span className="text-xs text-white/60 max-sm:text-white/75">Ready to build?</span>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 max-sm:min-h-11 text-xs font-semibold text-[#E0AED0] hover:text-white transition-colors"
                  >
                    <span>Request technical consultation</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

