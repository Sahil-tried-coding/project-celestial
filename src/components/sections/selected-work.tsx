"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { projects } from "@/data/projects";
import { LaptopProjectShowcase } from "@/components/sections/laptop-showcase";
import { cn } from "@/lib/utils";

export function SelectedWork() {
  const [filter, setFilter] = useState<string>("all");

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((p) => p.categorySlug === filter);

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 overflow-x-clip py-24 max-sm:py-16 sm:py-32"
      aria-label="Selected Projects"
    >
      {/* Ambient Cosmic Radial Nebulae (smooth multi-stop fade, zero horizontal seam behind sticky stage) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-x-0 top-0 h-[1000px] opacity-25"
          style={{
            background:
              "radial-gradient(ellipse 60% 55% at 32% 35%, rgba(127, 99, 159, 0.35) 0%, rgba(60, 74, 143, 0.16) 42%, rgba(37, 20, 46, 0) 78%)",
          }}
        />
      </div>

      {/* Section Header */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 max-sm:px-5 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-12 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#7F639F]/30 bg-[#25142E]/70 px-4 py-1.5 backdrop-blur-md mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E0AED0] shadow-[0_0_8px_#E0AED0]" />
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E0AED0]">
              Illustrative Concepts
            </span>
          </div>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-[42px] md:leading-[1.14]">
            Live build & explorations
          </h2>
          <p className="mt-3 max-w-xl text-sm max-sm:text-[15px] sm:text-base text-white/70 max-sm:text-white/85">
            One real, live build you can open and test — plus clearly labelled concept explorations. No fake client work.
          </p>
        </div>
      </div>

      {/* Live build case study — real, clickable proof */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 max-sm:px-5 sm:px-6 lg:px-8 mb-10 sm:mb-14">
        <Link
          href="/work/project-celestial"
          className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-[#E0AED0]/35 bg-gradient-to-r from-[#2e1939]/90 via-[#25142E]/85 to-[#1c0c24]/95 p-6 max-sm:p-5 sm:p-8 backdrop-blur-xl transition-[border-color,box-shadow] duration-200 hover:border-[#E0AED0]/70 hover:shadow-[0_20px_50px_-10px_rgba(20,10,28,0.95),0_0_30px_rgba(224,174,208,0.18)]"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E0AED0]">
              Live build · Own product / R&amp;D
            </p>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white group-hover:text-[#E0AED0] transition-colors">
              Project Celestial — this very site
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75">
              Next.js 16, a scroll-driven 3D MacBook, a mobile experience rebuilt
              from a structured audit. Open the case study, then open the live site
              and check every claim yourself.
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-5 py-3 max-sm:min-h-[48px] max-sm:justify-center text-sm font-semibold text-[#25142E]">
            See a live build <ArrowUpRight className="h-4 w-4" />
          </span>
        </Link>
      </div>

      {/* Scroll-Driven 3D Laptop Project Showcase (full viewport width for cinematic stage) */}
      <div className="relative z-10 w-full">
        <LaptopProjectShowcase projects={projects} />
      </div>

      {/* Interactive Index: Filter Pills & Complete Exploration Cards */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 max-sm:px-5 sm:px-6 lg:px-8 mt-14 max-sm:mt-10 sm:mt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E0AED0]/80">
              Complete Index
            </p>
            <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Browse All Directions
            </h3>
          </div>

          {/* Filter Pills with animated active indicator */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-full border border-[#7F639F]/30 bg-[#25142E]/80 backdrop-blur-md self-start md:self-end">
            {[
              { label: "All Explorations", value: "all" },
              { label: "Software", value: "software" },
              { label: "AI", value: "ai" },
              { label: "Web", value: "web" },
              { label: "Design", value: "design" },
            ].map((tab) => {
              const isSelected = filter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setFilter(tab.value)}
                  className={cn(
                    "relative px-4 py-1.5 max-sm:min-h-11 rounded-full text-xs font-mono uppercase tracking-wider transition-colors duration-150 cursor-pointer select-none active:scale-[0.97]",
                    isSelected
                      ? "text-[#25142E] font-semibold"
                      : "text-white/70 hover:text-white"
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeWorkFilter"
                      className="absolute inset-0 rounded-full bg-[#E0AED0] shadow-[0_0_15px_rgba(224,174,208,0.4)]"
                      transition={{
                        type: "spring",
                        duration: 0.38,
                        bounce: 0.12,
                      }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Showcase Grid with animated layout reordering */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredProjects.map((project) => {
              const Icon = project.icon;
              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{
                    opacity: 0,
                    scale: 0.96,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.96,
                  }}
                  transition={{
                    duration: 0.24,
                    ease: [0.23, 1, 0.32, 1], // Emil Kowalski UI ease-out curve
                  }}
                  className="group relative flex flex-col justify-between rounded-3xl border border-[#7F639F]/30 bg-gradient-to-b from-[#2e1939]/90 via-[#25142E]/85 to-[#1c0c24]/95 p-7 max-sm:p-5 sm:p-9 backdrop-blur-xl transition-[border-color,box-shadow,transform] duration-200 hover:border-[#E0AED0]/60 hover:shadow-[0_20px_50px_-10px_rgba(20,10,28,0.95),0_0_30px_rgba(224,174,208,0.18)] hover:-translate-y-1"
                >
                  {/* Decorative Subtle Corner Glow */}
                  <div
                    className="pointer-events-none absolute top-0 right-0 h-40 w-40 rounded-full opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
                    style={{ background: "#E0AED0" }}
                    aria-hidden="true"
                  />

                  <div>
                    {/* Meta Bar: Category, Year & Icon */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#7F639F]/35 bg-[#25142E]/70 px-3 py-1 text-xs font-mono text-[#E0AED0]">
                        <Icon className="h-3.5 w-3.5" />
                        <span>{project.category}</span>
                      </div>
                      <span className="rounded-full border border-white/20 px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-white/65">
                        Concept
                      </span>
                    </div>

                    {/* Title & Tagline */}
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight group-hover:text-[#E0AED0] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm font-medium text-white/80">
                      {project.tagline}
                    </p>

                    {/* Narrative Description */}
                    <p className="mt-4 text-xs max-sm:text-[13px] sm:text-sm text-white/65 max-sm:text-white/80 leading-relaxed font-normal">
                      {project.summary}
                    </p>

                    {/* Metrics Badges */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.metrics.map((metric, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center rounded-lg border border-[#3C4A8F]/40 bg-[#3C4A8F]/20 px-2.5 py-1 text-xs font-mono text-white/90"
                        >
                          ✦ {metric}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer: Tech Stack & CTA */}
                  <div className="mt-8 pt-6 border-t border-[#7F639F]/20 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-mono text-white/60 bg-[#25142E] px-2 py-0.5 rounded border border-[#7F639F]/20"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <Link
                      href="/#contact"
                      className="inline-flex items-center gap-1.5 max-sm:min-h-11 text-xs font-semibold text-[#E0AED0] group-hover:text-white transition-colors"
                    >
                      <span>Discuss Architecture</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

