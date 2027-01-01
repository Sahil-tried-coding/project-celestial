"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { cn } from "@/lib/utils";

interface LaptopFallbackProps {
  projects: ProjectItem[];
  variant: "mobile" | "reduced-motion" | "no-webgl" | "loading";
}

/**
 * Lightweight, accessible interactive laptop-framed showcase used for:
 *  - Mobile viewports (< 768px) — avoids expensive full-screen WebGL
 *  - `prefers-reduced-motion: reduce` — calm static transitions, no camera zoom
 *  - WebGL-unsupported / context-lost environments
 *  - Initial lazy-load frame before Three.js chunk hydrates
 */
export function LaptopFallback({ projects, variant }: LaptopFallbackProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const project = projects[activeIndex] ?? projects[0];
  if (!project) return null;
  const Icon = project.icon;

  const isLoading = variant === "loading";

  return (
    <div className="mx-auto max-w-5xl px-4 max-sm:px-5 max-sm:touch-pan-y sm:px-6 lg:px-8">
      {/* Sleek CSS-crafted laptop silhouette shell */}
      <div className="relative mx-auto w-full">
        {/* Display lid */}
        <div
          className={cn(
            "relative overflow-hidden rounded-[22px] sm:rounded-[30px] border border-[#7F639F]/40 bg-gradient-to-b from-[#2e1939] via-[#1c0d24] to-[#14091b] p-2.5 sm:p-4 shadow-[0_28px_80px_-20px_rgba(10,3,18,0.92),0_0_40px_rgba(127,99,159,0.18)]",
            isLoading && "animate-pulse",
          )}
        >
          {/* Top bezel webcam dot */}
          <div className="mb-2 flex items-center justify-center gap-1.5" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7F639F]/60" />
            <span className="h-1 w-1 rounded-full bg-[#E0AED0]/70" />
          </div>

          {/* Inner screen canvas */}
          <div className="relative overflow-hidden rounded-[14px] sm:rounded-[20px] border border-[#7F639F]/30 bg-[#1a0b22]">
            {/* Real workspace artwork softly blended behind screen */}
            {project.brandAsset && (
              <div
                className="pointer-events-none absolute -right-12 top-1/2 h-[145%] w-[72%] -translate-y-1/2 opacity-30 sm:opacity-40"
                style={{
                  WebkitMaskImage:
                    "radial-gradient(ellipse 68% 68% at 62% 50%, #000000 22%, rgba(0,0,0,0.6) 54%, transparent 88%)",
                  maskImage:
                    "radial-gradient(ellipse 68% 68% at 62% 50%, #000000 22%, rgba(0,0,0,0.6) 54%, transparent 88%)",
                }}
                aria-hidden="true"
              >
                <Image
                  src={project.brandAsset}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 80vw, 50vw"
                  className="object-cover"
                />
              </div>
            )}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(100deg, rgba(22, 10, 30, 0.96) 0%, rgba(28, 13, 38, 0.85) 56%, rgba(22, 10, 30, 0.48) 100%)",
              }}
              aria-hidden="true"
            />

            {/* Screen Top Chrome */}
            <div className="relative z-10 flex items-center justify-between border-b border-[#7F639F]/20 px-4 py-2.5 sm:px-6">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="h-2 w-2 rounded-full bg-[#E0AED0]/80" aria-hidden="true" />
                <span className="h-2 w-2 rounded-full bg-[#7F639F]/70" aria-hidden="true" />
                <span className="h-2 w-2 rounded-full bg-[#3C4A8F]/80" aria-hidden="true" />
                <span className="ml-2 truncate font-mono text-[10px] sm:text-[11px] text-white/45 max-sm:text-white/65">
                  {project.routeHint}
                </span>
              </div>
              <span className="shrink-0 font-mono text-[10px] sm:text-[11px] text-[#E0AED0]">
                0{activeIndex + 1} / 0{projects.length}
              </span>
            </div>

            {/* Project Content */}
            <div className="relative z-10 p-5 sm:p-8 lg:p-10 min-h-[260px] max-sm:min-h-[340px] flex flex-col justify-between">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={project.id}
                  initial={variant === "reduced-motion" ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={variant === "reduced-motion" ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                >
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#7F639F]/35 bg-[#25142E]/80 px-3 py-1 font-mono text-[11px] text-[#E0AED0]">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{project.category}</span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#E0AED0]/90">
                    {project.tagline}
                  </p>
                  <p className="mt-3 max-w-xl text-xs max-sm:text-[13px] sm:text-sm leading-relaxed text-white/75 max-sm:text-white/85">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="inline-flex items-center rounded-lg border border-[#3C4A8F]/40 bg-[#3C4A8F]/20 px-2.5 py-1 font-mono text-[11px] text-white/90"
                      >
                        ✦ {metric}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#7F639F]/20 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-[#7F639F]/25 bg-[#25142E]/80 px-2 py-0.5 max-sm:px-2.5 max-sm:py-1 font-mono text-[11px] text-white/60 max-sm:text-white/75"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={project.ctaHref}
                  className="inline-flex items-center gap-1.5 max-sm:min-h-11 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#25142E] transition-colors hover:bg-[#E0AED0] active:scale-[0.97]"
                >
                  <span>{project.ctaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal machined aluminum hinge + deck lip */}
        <div
          className="mx-auto h-2.5 w-[94%] rounded-b-xl border-x border-b border-[#7F639F]/35 bg-gradient-to-b from-[#3d264b] to-[#1a0d22] shadow-[0_14px_30px_-8px_rgba(12,4,20,0.9)] sm:h-3.5"
          aria-hidden="true"
        >
          <div className="mx-auto h-1 w-16 rounded-b-full bg-[#13081a]" />
        </div>
      </div>

      {/* Interactive Project Selector Pills */}
      {!isLoading && (
        <div
          className="mt-6 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Select featured exploration"
        >
          {projects.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 max-sm:min-h-11 font-mono text-[11px] uppercase tracking-wider transition-colors duration-150 cursor-pointer active:scale-[0.97]",
                  isSelected
                    ? "bg-[#E0AED0] font-semibold text-[#25142E] shadow-[0_0_15px_rgba(224,174,208,0.35)]"
                    : "border border-[#7F639F]/30 bg-[#25142E]/80 text-white/70 hover:border-[#E0AED0]/50 hover:text-white",
                )}
              >
                0{idx + 1} · {item.category}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
