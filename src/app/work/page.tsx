import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { constructMetadata } from "@/lib/seo/metadata";

export function generateMetadata(): Metadata {
  return constructMetadata({
    title: "Work",
    description:
      "A live build you can open and test, plus clearly labelled concept explorations. No fake client work.",
    path: "/work",
  });
}

export default function WorkPage() {
  return (
    <section className="relative overflow-hidden py-20 max-sm:py-14 sm:py-28">
      <div
        className="pointer-events-none absolute right-1/4 top-0 h-[480px] w-[480px] rounded-full opacity-20 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(127, 99, 159, 0.45) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-5xl px-4 max-sm:px-5 sm:px-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E0AED0]">
          Work
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Proof you can click, not logos you have to trust.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80">
          One real, live build — this site — with the architecture decisions
          written down. Below it, concept explorations, labelled as concepts.
          Nothing here is dressed up as client work it isn&apos;t.
        </p>

        <Link
          href="/work/project-celestial"
          className="group mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-[#E0AED0]/35 bg-gradient-to-r from-[#2e1939]/90 to-[#1c0c24]/95 p-6 max-sm:p-5 sm:p-8 transition-[border-color] duration-200 hover:border-[#E0AED0]/70"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E0AED0]">
              Live build · Own product / R&amp;D
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white group-hover:text-[#E0AED0] transition-colors">
              Project Celestial — this very site
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75">
              Next.js 16, scroll-driven 3D, and a mobile experience rebuilt
              from a structured audit. Live link and public repo inside.
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-5 py-3 max-sm:min-h-[48px] max-sm:justify-center text-sm font-semibold text-[#25142E]">
            Read the case study <ArrowUpRight className="h-4 w-4" />
          </span>
        </Link>

        <h2 className="mt-16 font-display text-2xl font-semibold text-white sm:text-3xl">
          Concept explorations
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70">
          Directions I can build for you, shown honestly as concepts — not
          shipped client projects.
        </p>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {projects.map((project) => (
            <div
              key={project.id}
              className="rounded-3xl border border-[#7F639F]/25 bg-gradient-to-b from-[#2e1939]/80 to-[#1c0c24]/90 p-6 max-sm:p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-mono text-[#E0AED0]">
                  {project.category}
                </span>
                <span className="rounded-full border border-white/20 px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-white/65">
                  Concept
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-white">
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                {project.summary}
              </p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#7F639F]/20 bg-[#25142E] px-2 py-0.5 text-[11px] font-mono text-white/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap gap-3 max-sm:flex-col max-sm:items-stretch">
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 max-sm:min-h-[52px] text-sm font-bold text-[#25142E] transition-colors hover:bg-[#E0AED0]"
          >
            Book a 20-min call
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#7F639F]/50 px-6 py-3.5 max-sm:min-h-[48px] text-sm font-medium text-white transition-colors hover:border-[#E0AED0]/60"
          >
            Who you&apos;d be hiring <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
