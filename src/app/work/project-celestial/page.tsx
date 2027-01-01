import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { constructMetadata } from "@/lib/seo/metadata";

export function generateMetadata(): Metadata {
  return constructMetadata({
    title: "Project Celestial — live build case study",
    description:
      "How this site was built: Next.js 16, scroll-driven 3D with a mobile fallback, and a mobile experience rebuilt from a structured audit.",
    path: "/work/project-celestial",
  });
}

const decisions = [
  {
    title: "Next.js 16 App Router, static where possible",
    body: "Marketing pages prerender to static HTML; only the health endpoint is dynamic. Fast first paint, simple deploys, and metadata/sitemap/robots generated from one site config instead of hand-maintained files.",
  },
  {
    title: "3D that knows when to step aside",
    body: "The scroll-driven MacBook is Three.js with a real GLB model on larger screens. Under 768px the WebGL canvas never mounts — a CSS fallback renders instead, so phones don't pay GPU, battery or download cost for decoration. Where WebGL does run, device pixel ratio is capped and the render loop pauses off-screen.",
  },
  {
    title: "Desktop and mobile animation, split honestly",
    body: "GSAP ScrollTrigger pinning and scrubbed reveals are scoped with gsap.matchMedia(): desktop keeps the cinematic scroll, mobile gets compact one-shot reveals and no scroll dead zones. A structured mobile audit (tap targets, contrast, CTA hierarchy, section spacing) was implemented as max-sm-scoped changes, leaving the desktop design untouched.",
  },
  {
    title: "A funnel with no dead ends",
    body: "Every link resolves: real routes for About and Work, a contact form that opens your email app prefilled instead of pretending to send, and no placeholder domains or social profiles. If a claim is on this site, you can click and verify it.",
  },
];

const facts = [
  "Live in production on Vercel, deployed from the public GitHub repo",
  "Homepage, About, Work and this case study prerender as static routes",
  "Mobile: full-width CTAs, 44px tap targets, swipeable service cards, no WebGL on phones",
  "Sitemap lists only routes that exist — no 404s dressed as pages",
];

export default function ProjectCelestialCaseStudy() {
  return (
    <section className="relative overflow-hidden py-20 max-sm:py-14 sm:py-28">
      <div
        className="pointer-events-none absolute left-1/3 top-0 h-[480px] w-[480px] rounded-full opacity-20 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(127, 99, 159, 0.45) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-4xl px-4 max-sm:px-5 sm:px-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E0AED0]">
          Live build · Own product / R&amp;D — not client work
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Project Celestial: an agency site that has to prove its own craft.
        </h1>
        <p className="mt-6 text-base leading-relaxed text-white/85">
          The problem with most agency sites is that they ask for trust they
          haven&apos;t earned: stock logos, invented numbers, a contact form
          that goes nowhere. This site takes the opposite bet — the build
          itself is the proof, and every claim on it is one click from being
          checked.
        </p>

        <div className="mt-8 flex flex-wrap gap-3 max-sm:flex-col max-sm:items-stretch">
          <a
            href="https://project-celestial-self.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white px-6 py-3.5 max-sm:min-h-[52px] text-sm font-bold text-[#25142E] transition-colors hover:bg-[#E0AED0]"
          >
            Open the live site <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href="https://github.com/Sahil-tried-coding/project-celestial"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#7F639F]/50 px-6 py-3.5 max-sm:min-h-[48px] text-sm font-medium text-white transition-colors hover:border-[#E0AED0]/60"
          >
            Read the code on GitHub <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <h2 className="mt-16 font-display text-2xl font-semibold text-white sm:text-3xl">
          Architecture decisions
        </h2>
        <div className="mt-6 space-y-4">
          {decisions.map((decision) => (
            <div
              key={decision.title}
              className="rounded-3xl border border-[#7F639F]/25 bg-gradient-to-b from-[#2e1939]/80 to-[#1c0c24]/90 p-6 max-sm:p-5 sm:p-8"
            >
              <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                {decision.title}
              </h3>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-white/80">
                {decision.body}
              </p>
            </div>
          ))}
        </div>

        <h2 className="mt-16 font-display text-2xl font-semibold text-white sm:text-3xl">
          Verifiable facts, no invented metrics
        </h2>
        <ul className="mt-6 space-y-3">
          {facts.map((fact) => (
            <li
              key={fact}
              className="flex gap-3 rounded-2xl border border-[#7F639F]/20 bg-[#25142E]/60 px-5 py-4 text-sm sm:text-base text-white/85"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E0AED0]" />
              <span>{fact}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm leading-relaxed text-white/65">
          No Lighthouse score is quoted here because a number you can&apos;t
          reproduce is marketing, not proof. Run it yourself on the live URL.
        </p>

        <div className="mt-14 flex flex-wrap gap-3 max-sm:flex-col max-sm:items-stretch">
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 max-sm:min-h-[52px] text-sm font-bold text-[#25142E] transition-colors hover:bg-[#E0AED0]"
          >
            Book a 20-min call
          </Link>
          <Link
            href="/work"
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#7F639F]/50 px-6 py-3.5 max-sm:min-h-[48px] text-sm font-medium text-white transition-colors hover:border-[#E0AED0]/60"
          >
            Back to work <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
