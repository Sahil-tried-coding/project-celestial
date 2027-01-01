import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { HeroIntro, LogoMark } from "@/components/shared/logo-intro";
import { BrandManifesto } from "@/components/sections/brand-manifesto";
import { CapabilitiesConstellation } from "@/components/sections/capabilities-constellation";
import { SelectedWork } from "@/components/sections/selected-work";
import { FutureStatement } from "@/components/sections/future-statement";
import { AboutPhilosophy } from "@/components/sections/about-philosophy";
import { ContactCTA } from "@/components/sections/contact-cta";
import { Founder } from "@/components/sections/founder";
import WarpField from "@/components/WarpField";
import { constructMetadata } from "@/lib/seo/metadata";
import { Layers, Zap, Globe } from "lucide-react";
import heroPlanetStyles from "@/components/shared/hero-planet.module.css";

export function generateMetadata(): Metadata {
  return constructMetadata({ path: "/" });
}

/** 4-point star sparkle SVG */
function StarSparkle({ className, size = 26 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0 C12 6.6 6.6 12 0 12 C6.6 12 12 17.4 12 24 C12 17.4 17.4 12 24 12 C17.4 12 12 6.6 12 0 Z" />
    </svg>
  );
}

/** Bottom service card matching reference mockup */
function ServiceCard({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-center gap-2.5 sm:gap-3 rounded-xl border border-[#7F639F]/30 bg-[#25142E]/55 px-3.5 py-3 max-sm:min-w-[210px] max-sm:snap-start max-sm:p-3.5 backdrop-blur-md transition-[border-color,background-color,transform] duration-200 hover:border-[#E0AED0]/40 hover:bg-[#351d42]/70 hover:-translate-y-0.5 cursor-default select-none min-w-0">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#7F639F]/25 text-[#E0AED0]">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs max-sm:text-[13px] font-semibold text-white leading-tight truncate">{title}</p>
        <p className="text-[11px] text-white/50 max-sm:text-white/75 leading-tight mt-0.5 truncate">{subtitle}</p>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* ── Home Hero Stage: WarpField lives outside the Project Celestial box ── */}
      <div className="relative overflow-x-clip">
        <div
          className="pointer-events-none absolute inset-x-0 -top-24 -bottom-28 z-0 overflow-hidden max-sm:opacity-40"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, #000000 0%, #000000 80%, rgba(0, 0, 0, 0.48) 92%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, #000000 0%, #000000 80%, rgba(0, 0, 0, 0.48) 92%, transparent 100%)",
          }}
          aria-hidden="true"
        >
          <WarpField className="h-full min-h-[80vh] w-full rounded-none border-0 bg-transparent" />
        </div>

        <Container className="relative z-10 w-full px-3 py-6 max-sm:px-0 max-sm:py-0 sm:px-6 sm:py-8 lg:px-8">
          <HeroIntro>
            {/*
             * Hero card — unified full-bleed Celestial space environment.
             * Background gradients span 100% of the card; the planet asset uses
             * an elliptical CSS mask so its surroundings dissolve into transparency
             * well before any container edge (zero vertical partition/seam).
             */}
            <section
              className="dark relative overflow-hidden rounded-[28px] max-sm:rounded-none sm:rounded-[36px] lg:rounded-[42px]
                border border-[#7F639F]/35 max-sm:border-x-0 max-sm:border-t-0
                bg-[#25142E]
                shadow-[0_16px_42px_rgba(20,10,28,0.58),0_0_32px_rgba(127,99,159,0.16)] max-sm:shadow-none
                min-h-[420px] max-sm:min-h-0 sm:min-h-[480px] lg:min-h-[520px]"
            >
              {/* ── Continuous full-bleed Celestial cosmic atmosphere ── */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: [
                    "radial-gradient(ellipse 62% 76% at 14% 16%, rgba(127, 99, 159, 0.34) 0%, rgba(127, 99, 159, 0.13) 40%, transparent 74%)",
                    "radial-gradient(ellipse 46% 68% at 78% 54%, rgba(224, 174, 208, 0.22) 0%, rgba(127, 99, 159, 0.16) 38%, rgba(60, 74, 143, 0.11) 62%, transparent 84%)",
                    "radial-gradient(ellipse 44% 62% at 88% 24%, rgba(60, 74, 143, 0.24) 0%, transparent 74%)",
                    "linear-gradient(115deg, rgba(47, 25, 60, 0.94) 0%, rgba(37, 20, 46, 0.97) 50%, rgba(25, 11, 34, 0.99) 100%)",
                  ].join(", "),
                }}
                aria-hidden="true"
              />

              {/* ── Subtle cosmic starlight dots ── */}
              <div className="pointer-events-none absolute inset-0 max-sm:opacity-25" aria-hidden="true">
                <span className="absolute top-[16%] left-[38%] h-1 w-1 rounded-full bg-white/60 shadow-[0_0_6px_rgba(255,255,255,0.8)]" />
                <span className="absolute top-[11%] left-[52%] h-0.5 w-0.5 rounded-full bg-white/40" />
                <span className="absolute top-[34%] left-[47%] h-0.5 w-0.5 rounded-full bg-[#E0AED0]/70" />
                <span className="absolute top-[52%] left-[55%] h-1 w-1 rounded-full bg-white/50 shadow-[0_0_8px_rgba(255,255,255,0.6)]" />
                <span className="absolute top-[74%] left-[49%] h-0.5 w-0.5 rounded-full bg-white/35" />
                <span className="absolute top-[82%] left-[60%] h-0.5 w-0.5 rounded-full bg-[#E0AED0]/50" />
              </div>

              {/* ── 4-point Star Sparkle (matches mockup — clear of copy on mobile/tablet) ── */}
            <div
              className="pointer-events-none absolute top-[7%] right-[10%] max-sm:hidden sm:top-[10%] sm:right-[14%] lg:top-[16%] lg:left-[54%] lg:right-auto z-20 animate-pulse"
              style={{
                animationDuration: "3.4s",
              }}
              aria-hidden="true"
            >
              <StarSparkle
                size={26}
                className="text-white drop-shadow-[0_0_16px_rgba(255,255,255,1)]"
              />
            </div>

            {/* ═══════════════════════════════════════════════════════════════
                MAGENTA PLANET — independent visual layer with radial alpha mask.
                Never bounded by a 58% column or opaque left-fade overlay.
            ══════════════════════════════════════════════════════════════════ */}
            <div
              className="pointer-events-none absolute inset-0 z-10 overflow-hidden select-none"
              aria-hidden="true"
            >
              <div
                className={`${heroPlanetStyles.planetLayerMask} absolute top-[14%] h-[62%] right-[-60%] aspect-[1672/941] opacity-50 max-sm:opacity-35 max-sm:translate-y-12 sm:top-0 sm:bottom-0 sm:h-full sm:right-[-48%] sm:opacity-75 md:right-[-42%] md:opacity-85 lg:right-[-16%] lg:opacity-100`}
              >
                <Image
                  src="/images/magenta-planet.png"
                  alt="Magenta Orbital Planet"
                  fill
                  priority
                  sizes="(max-width: 640px) 130vw, (max-width: 1024px) 105vw, 960px"
                  className="object-cover select-none"
                />
              </div>
            </div>

            {/* ── Mobile/tablet text-contrast radial veil + full-width bottom depth ── */}
            <div
              className="pointer-events-none absolute inset-0 z-[15]"
              style={{
                background:
                  "linear-gradient(180deg, transparent 70%, rgba(24, 10, 32, 0.40) 100%)",
              }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 z-[16] lg:hidden"
              style={{
                background:
                  "radial-gradient(ellipse 85% 90% at 18% 42%, rgba(37, 20, 46, 0.68) 0%, rgba(37, 20, 46, 0.30) 56%, transparent 100%)",
              }}
              aria-hidden="true"
            />
            {/* Mobile-only dark scrim over planet so copy/CTA contrast holds */}
            <div
              className="pointer-events-none absolute inset-0 z-[17] sm:hidden"
              style={{
                background:
                  "linear-gradient(180deg, rgba(24, 10, 32, 0.72) 0%, rgba(24, 10, 32, 0.45) 45%, rgba(24, 10, 32, 0.82) 100%)",
              }}
              aria-hidden="true"
            />

            {/* ═══════════════════════════════════════════════════════════════
                CONTENT GRID — left column text, right is planet backdrop
            ══════════════════════════════════════════════════════════════════ */}
            <div className="relative z-20 flex h-full flex-col px-6 py-8 max-sm:px-5 max-sm:pt-6 max-sm:pb-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">

              {/* ── SOFTWARE • AI • WEB badge ── */}
              <div className="pc-fade-in-content mb-6 sm:mb-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#7F639F]/40 bg-[#7F639F]/15 max-sm:bg-[#7F639F]/30 px-4 py-1.5 max-sm:px-3 max-sm:py-1.5 backdrop-blur-sm">
                  <StarSparkle size={12} className="text-[#E0AED0]" />
                  <span className="text-[11px] font-semibold tracking-[0.18em] max-sm:tracking-[0.14em] text-[#E0AED0] uppercase">
                    Software • AI • Web
                  </span>
                </div>
              </div>

              {/* ── Brand signature, then outcome-led H1 ── */}
              <div className="pc-fade-in-content max-w-[600px]">
                <LogoMark compact />
              </div>
              <h1 className="pc-fade-in-content mt-4 sm:mt-5 max-w-[640px] text-left font-display text-[34px] leading-[1.08] font-semibold tracking-tight text-white max-sm:text-[32px] sm:text-5xl lg:text-[56px]">
                Web apps and AI features, built by the engineer you talk to.
              </h1>

              {/* ── Description ── */}
              <p className="pc-fade-in-content mt-5 sm:mt-6 max-w-[480px] text-left text-sm sm:text-base lg:text-lg leading-relaxed text-white/80 max-sm:text-white/85 font-normal">
                <span className="max-sm:text-[15px] max-sm:leading-[1.6]">
                  I&apos;m Sahil Shaikh, an independent software engineer. I design, build
                  and ship production software for founders and small teams — clear scope,
                  regular demos, and code you own.
                </span>
              </p>

              {/* ── CTA Buttons ── */}
              <div className="pc-fade-in-content mt-7 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4 max-sm:flex-col max-sm:flex-nowrap max-sm:items-stretch max-sm:w-full">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 max-sm:w-full max-sm:min-h-[52px] max-sm:text-[15px] max-sm:font-semibold text-sm font-bold text-[#25142E] transition-[transform,background-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#E0AED0] hover:scale-[1.03] active:scale-[0.97] shadow-[0_0_28px_rgba(255,255,255,0.3)] cursor-pointer select-none"
                >
                  Book a 20-min call
                </a>
                <Link
                  href="/work/project-celestial"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#7F639F]/50 max-sm:border-white/25 bg-[#3C4A8F]/30 max-sm:bg-[#160e24]/85 px-6 py-3.5 max-sm:w-full max-sm:min-h-[48px] text-sm font-medium text-white backdrop-blur-md transition-[transform,background-color,border-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#E0AED0]/60 hover:bg-[#7F639F]/30 hover:scale-[1.03] active:scale-[0.97] cursor-pointer select-none"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white" aria-hidden="true">
                    <polygon points="6 3 20 12 6 21 6 3" />
                  </svg>
                  See a live build
                </Link>
              </div>

              {/* ── Service Cards row (bottom, matching mockup) ── */}
              <div className="pc-fade-in-content mt-10 max-sm:mt-8 sm:mt-14 lg:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-3 max-sm:gap-2.5 max-w-[560px] sm:max-w-full lg:max-w-[648px] max-sm:flex max-sm:flex-row max-sm:max-w-none max-sm:overflow-x-auto max-sm:snap-x max-sm:-mx-5 max-sm:px-5 max-sm:pb-2 max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden">
                <ServiceCard
                  icon={<Layers className="h-4 w-4" strokeWidth={2.2} />}
                  title="Custom Software"
                  subtitle="Built for your goals"
                />
                <ServiceCard
                  icon={<Zap className="h-4 w-4" strokeWidth={2.2} />}
                  title="AI Solutions"
                  subtitle="Practical and scalable"
                />
                <ServiceCard
                  icon={<Globe className="h-4 w-4" strokeWidth={2.2} />}
                  title="Web Applications"
                  subtitle="Performant and modern"
                />
              </div>
            </div>
            </section>
          </HeroIntro>
        </Container>
      </div>

      {/* SECTION C — BRAND MANIFESTO */}
      <BrandManifesto />

      {/* SECTION D — CAPABILITIES CONSTELLATION */}
      <CapabilitiesConstellation />

      {/* SECTION E — SELECTED WORK / PROJECTS */}
      <SelectedWork />

      {/* SECTION F — FUTURE STATEMENT */}
      <FutureStatement />

      {/* SECTION G — ABOUT & STUDIO PHILOSOPHY */}
      <AboutPhilosophy />

      {/* SECTION H — FOUNDER */}
      <Founder />

      {/* SECTION I — FINAL CONVERSION CTA */}
      <ContactCTA />
    </>
  );
}
