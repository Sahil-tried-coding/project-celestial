"use client";

import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { cn } from "@/lib/utils";

interface LaptopScreenOverlayProps {
  projects: ProjectItem[];
  activeIndex: number;
  opacity: number;
  onSelectProject: (index: number) => void;
}

/**
 * Accessible, crisp DOM-based project showcase aligned seamlessly inside the
 * zoomed 3D laptop display during Stage D.
 *
 * Intentionally frameless (no nested inner window border or duplicate chrome
 * bar) so the 3D display's own top bar, Celestial planet artwork, and vector
 * architecture motif remain crisp and unobstructed on the right side while
 * selectable HTML copy sits cleanly over the deep-plum left scrim.
 */
export function LaptopScreenOverlay({
  projects,
  activeIndex,
  opacity,
  onSelectProject,
}: LaptopScreenOverlayProps) {
  const project = projects[activeIndex] ?? projects[0];
  if (!project) return null;

  const Icon = project.icon;
  const isInteractive = opacity > 0.35;

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-8 pt-20 pb-12 sm:px-14 lg:px-20",
        isInteractive ? "visible" : "invisible",
      )}
      style={{ opacity }}
      aria-hidden={!isInteractive}
    >
      {/* Sized to float cleanly inside the laptop screen area without obscuring the right-hand artwork */}
      <div className="relative flex w-full max-w-[820px] flex-col justify-between min-h-[340px] sm:min-h-[390px] px-2 sm:px-4 pt-6">
        {/* Counter readout aligned quietly top-right inside screen */}
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#7F639F]/45 bg-[#25142E]/85 px-3 py-1 font-mono text-[11px] text-[#E0AED0] backdrop-blur-sm">
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{project.category}</span>
          </div>
          <span className="font-mono text-xs tracking-wider text-[#E0AED0]/90">
            0{activeIndex + 1} / 0{projects.length}
          </span>
        </div>

        {/* Dynamic Project Slide Content — left-weighted so planet artwork gleams on right */}
        <div className="relative min-h-[205px] max-w-[540px]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="flex flex-col gap-3.5 sm:gap-4"
            >
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(12,4,20,0.9)] sm:text-[38px] sm:leading-[1.1]">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-[#E0AED0] sm:text-base">
                  {project.tagline}
                </p>
              </div>

              <p className="max-w-lg text-sm leading-relaxed text-white/80 sm:text-[15px]">
                {project.summary}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {project.metrics.map((metric) => (
                  <span
                    key={metric}
                    className="inline-flex items-center rounded-lg border border-[#3C4A8F]/55 bg-[#25142E]/75 px-2.5 py-1 font-mono text-xs text-white/95 backdrop-blur-sm"
                  >
                    ✦ {metric}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer: Tech Tags, Step Switcher, CTA */}
        <div
          className={cn(
            "mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#7F639F]/30 pt-4",
            isInteractive && "pointer-events-auto",
          )}
        >
          <div className="flex flex-wrap items-center gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded border border-[#7F639F]/30 bg-[#25142E]/80 px-2 py-0.5 font-mono text-[11px] text-white/75 backdrop-blur-sm"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {/* Direct Project Step Indicators */}
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Featured explorations">
              {projects.map((p, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show ${p.title}`}
                    onClick={() => onSelectProject(idx)}
                    className={cn(
                      "h-2 rounded-full transition-[width,background-color] duration-200 cursor-pointer",
                      isActive ? "w-6 bg-[#E0AED0]" : "w-2 bg-[#7F639F]/60 hover:bg-[#E0AED0]/80",
                    )}
                  />
                );
              })}
            </div>

            <a
              href={project.ctaHref}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#25142E] transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#E0AED0] active:scale-[0.97] shadow-[0_8px_24px_rgba(12,4,20,0.65)]"
            >
              <span>{project.ctaLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
