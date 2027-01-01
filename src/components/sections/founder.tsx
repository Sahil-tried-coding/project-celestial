import Link from "next/link";
import { ArrowUpRight, Code2, MessagesSquare, MonitorPlay, KeyRound } from "lucide-react";
import { siteConfig } from "@/config/site";

const points = [
  {
    icon: Code2,
    title: "I write the code",
    body: "Architecture and implementation both sit with me. No handoff to a junior you never met.",
  },
  {
    icon: MessagesSquare,
    title: "You talk to me directly",
    body: "Questions, scope changes and trade-offs come straight to the person building it.",
  },
  {
    icon: MonitorPlay,
    title: "Regular live demos",
    body: "You see working software as it grows, not a big reveal at the end.",
  },
  {
    icon: KeyRound,
    title: "Code you own",
    body: "The repository, documentation and handover are yours from day one.",
  },
];

export function Founder() {
  return (
    <section
      id="founder"
      className="relative scroll-mt-24 overflow-hidden py-24 max-sm:py-16 sm:py-32"
      aria-label="Who you're actually hiring"
    >
      <div
        className="pointer-events-none absolute left-1/4 top-0 h-[420px] w-[420px] rounded-full opacity-20 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(127, 99, 159, 0.45) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 max-sm:px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10 max-sm:gap-8 lg:gap-16 items-start">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#7F639F]/30 bg-[#25142E]/70 px-4 py-1.5 backdrop-blur-md mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E0AED0] shadow-[0_0_8px_#E0AED0]" />
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E0AED0]">
                Who you&apos;re actually hiring
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#E0AED0]/40 bg-gradient-to-br from-[#7F639F]/50 to-[#3C4A8F]/50 font-display text-xl font-bold tracking-wide text-white shadow-[0_0_28px_rgba(127,99,159,0.35)]"
                aria-hidden="true"
              >
                SS
              </div>
              <div>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Sahil Shaikh
                </h2>
                <p className="mt-1 text-sm text-white/70">
                  Independent software engineer · Project Celestial
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-xl text-sm max-sm:text-[15px] sm:text-base leading-relaxed text-white/80">
              Project Celestial is not a 50-person agency, and I won&apos;t pretend
              otherwise. I design the architecture and write the code myself —
              Angular and Spring Boot in my day-to-day engineering work, React,
              Next.js and TypeScript for the products I ship here. When you hire
              Project Celestial, you get the person whose name is on this page.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 max-sm:flex-col max-sm:items-stretch">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#7F639F]/50 bg-[#25142E]/70 px-5 py-2.5 max-sm:min-h-[48px] text-sm font-medium text-white transition-colors hover:border-[#E0AED0]/60 hover:bg-[#7F639F]/25"
              >
                GitHub <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#7F639F]/50 bg-[#25142E]/70 px-5 py-2.5 max-sm:min-h-[48px] text-sm font-medium text-white transition-colors hover:border-[#E0AED0]/60 hover:bg-[#7F639F]/25"
              >
                LinkedIn <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-2.5 max-sm:min-h-[48px] text-sm font-semibold text-[#E0AED0] transition-colors hover:text-white"
              >
                More about how I work <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {points.map((point) => {
              const Icon = point.icon;
              return (
                <div
                  key={point.title}
                  className="rounded-3xl border border-[#7F639F]/25 bg-gradient-to-b from-[#2e1939]/80 via-[#25142E]/70 to-[#1c0c24]/90 p-6 max-sm:p-5 backdrop-blur-xl"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-[#7F639F]/30 bg-[#7F639F]/15 text-[#E0AED0]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {point.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
