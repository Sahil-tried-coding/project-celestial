"use client";

import type { RefObject } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { ProjectDiagram } from "./project-diagram";
import { cn } from "@/lib/utils";

interface LaptopScreenOverlayProps {
  projects: ProjectItem[];
  activeIndex: number;
  opacity: number;
  onSelectProject: (index: number) => void;
  /** DOM element whose position/size is locked directly to the projected 3D OLED screen */
  screenBoxRef: RefObject<HTMLDivElement | null>;
}

/**
 * Accessible, razor-sharp DOM presentation layer projected strictly onto the
 * inner active OLED display rectangle of the 3D MacBook/laptop during Stage D.
 *
 * - Generous proportional safe-area padding (`px-[6.5%] py-[5.5%]`) ensures
 *   zero collision with the display bezel across all desktop/tablet sizes.
 * - Strict left-axis alignment for badge, title, subtitle, summary, chips, and tech tags.
 * - Crisp vector SVG architectural diagram occupies the right column cleanly
 *   with zero overlap and zero blurry baked raster chrome.
 */
export function LaptopScreenOverlay({
  projects,
  activeIndex,
  opacity,
  onSelectProject,
  screenBoxRef,
}: LaptopScreenOverlayProps) {
  const project = projects[activeIndex] ?? projects[0];
  if (!project) return null;

  const Icon = project.icon;
  const isInteractive = opacity > 0.35;

  return (
    <div
      ref={screenBoxRef}
      className={cn(
        "pointer-events-none absolute z-20 overflow-hidden",
        isInteractive ? "visible" : "invisible",
      )}
      style={{
        opacity,
        left: "50%",
        top: "52%",
        width: "72%",
        height: "64%",
        transform: "translate(-50%, -50%)",
      }}
      aria-hidden={!isInteractive}
    >
      {/* Generous proportional safe-area inset strictly inside the active display */}
      <div className="flex h-full w-full flex-col justify-between px-[6.5%] py-[5.5%]">
        {/* Crisp Minimal Vector Top Header (replaces blurry baked CanvasTexture chrome) */}
        <div className="flex items-center justify-between gap-4 border-b border-[#7F639F]/20 pb-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#E0AED0]/85" aria-hidden="true" />
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#7F639F]/70" aria-hidden="true" />
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#3C4A8F]/85" aria-hidden="true" />
            <span className="ml-2 truncate font-mono text-[10px] tracking-[0.14em] uppercase text-white/45 sm:text-[11px]">
              Celestial · Exploration
            </span>
          </div>
          <span className="shrink-0 font-mono text-[11px] tracking-wider text-[#E0AED0]/95">
            0{activeIndex + 1} / 0{projects.length}
          </span>
        </div>

        {/* Main Two-Column Display Grid: strict left-aligned copy + razor-sharp SVG diagram */}
        <div className="my-auto grid grid-cols-1 items-center gap-6 py-4 md:grid-cols-[1.22fr_0.95fr] lg:gap-10">
          {/* Left Column — strict shared vertical axis */}
          <div className="relative min-w-0">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                className="flex flex-col items-start text-left"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-[#7F639F]/45 bg-[#25142E]/85 px-3 py-1 font-mono text-[11px] text-[#E0AED0]">
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{project.category}</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(12,4,20,0.9)] sm:text-3xl lg:text-[40px] lg:leading-[1.08]">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm font-medium text-[#E0AED0] lg:text-base">
                  {project.tagline}
                </p>

                <p className="mt-3 max-w-lg text-xs leading-relaxed text-white/80 sm:text-sm lg:text-[15px]">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="inline-flex items-center rounded-lg border border-[#3C4A8F]/55 bg-[#25142E]/75 px-2.5 py-1 font-mono text-[11px] text-white/95"
                    >
                      ✦ {metric}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column — crisp coded SVG architectural diagram */}
          <div className="hidden items-center justify-end md:flex">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={`diagram-${project.id}`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                className="flex w-full justify-end"
              >
                <ProjectDiagram kind={project.previewKind} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Footer: Tech Tags aligned left + Step Indicators & CTA aligned right */}
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-4 border-t border-[#7F639F]/25 pt-3.5",
            isInteractive && "pointer-events-auto",
          )}
        >
          <div className="flex flex-wrap items-center gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded border border-[#7F639F]/35 bg-[#25142E]/85 px-2 py-0.5 font-mono text-[11px] text-white/75"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-4">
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
