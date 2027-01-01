import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { constructMetadata } from "@/lib/seo/metadata";

export function generateMetadata(): Metadata {
  return constructMetadata({
    title: "About Sahil Shaikh",
    description:
      "Project Celestial is Sahil Shaikh, an independent software engineer building web apps and AI features for founders and small teams.",
    path: "/about",
  });
}

const stack = [
  "Angular",
  "Spring Boot",
  "Java",
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "PostgreSQL",
];

const process = [
  {
    title: "1. Scope, in writing",
    body: "Before code, we agree what is being built, what is not, and what done looks like. Clear scope protects your budget and my timeline.",
  },
  {
    title: "2. Build with regular demos",
    body: "You get live preview links as the product grows. Feedback lands while changes are still cheap.",
  },
  {
    title: "3. Handover you can run",
    body: "Code lives in your repository, with documentation for setup, deployment and the decisions behind the architecture.",
  },
  {
    title: "4. Support after launch",
    body: "Launch is not a disappearing act. We agree upfront what post-launch support looks like.",
  },
];

export default function AboutPage() {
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
          About
        </p>
        <div className="mt-6 flex items-center gap-4">
          <div
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#E0AED0]/40 bg-gradient-to-br from-[#7F639F]/50 to-[#3C4A8F]/50 font-display text-xl font-bold text-white"
            aria-hidden="true"
          >
            SS
          </div>
          <div>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Sahil Shaikh
            </h1>
            <p className="mt-1 text-white/70">
              Independent software engineer · Project Celestial
            </p>
          </div>
        </div>

        <div className="mt-10 space-y-5 text-base leading-relaxed text-white/85">
          <p>
            Project Celestial is my independent practice. There is no sales team
            and no handoff chain: I design the architecture, write the code, and
            answer your messages myself.
          </p>
          <p>
            My day-to-day engineering work is Angular and Spring Boot; the
            products I build for founders and small teams here are React,
            Next.js and TypeScript, with AI features where they genuinely save
            time — not as decoration.
          </p>
          <p>
            I would rather show you a live build than a wall of logos. This site
            itself is one:{" "}
            <Link
              href="/work/project-celestial"
              className="font-semibold text-[#E0AED0] underline-offset-4 hover:underline"
            >
              read how it was built
            </Link>
            , then open it on your phone and check the claims.
          </p>
        </div>

        <h2 className="mt-14 font-display text-2xl font-semibold text-white sm:text-3xl">
          Stack I work in
        </h2>
        <div className="mt-5 flex flex-wrap gap-2">
          {stack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-[#7F639F]/40 bg-[#25142E]/70 px-4 py-2 text-sm text-white/90"
            >
              {item}
            </span>
          ))}
        </div>

        <h2 className="mt-14 font-display text-2xl font-semibold text-white sm:text-3xl">
          How working together works
        </h2>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {process.map((step) => (
            <div
              key={step.title}
              className="rounded-3xl border border-[#7F639F]/25 bg-gradient-to-b from-[#2e1939]/80 to-[#1c0c24]/90 p-6 max-sm:p-5"
            >
              <h3 className="font-display text-lg font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                {step.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-[#E0AED0]/30 bg-[#25142E]/70 p-6 max-sm:p-5 sm:p-8">
          <h2 className="font-display text-xl font-semibold text-white">
            &ldquo;What if something happens to you?&rdquo;
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/80">
            Fair question for any solo engineer. The answer is structural: your
            code lives in your repository from day one, deployment is documented,
            and architecture decisions are written down. Another engineer could
            pick the project up without reverse-engineering my head.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-3 max-sm:flex-col max-sm:items-stretch">
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 max-sm:min-h-[52px] text-sm font-bold text-[#25142E] transition-colors hover:bg-[#E0AED0]"
          >
            Book a 20-min call
          </Link>
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#7F639F]/50 px-6 py-3.5 max-sm:min-h-[48px] text-sm font-medium text-white transition-colors hover:border-[#E0AED0]/60"
          >
            GitHub <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#7F639F]/50 px-6 py-3.5 max-sm:min-h-[48px] text-sm font-medium text-white transition-colors hover:border-[#E0AED0]/60"
          >
            LinkedIn <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
