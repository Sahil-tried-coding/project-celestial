"use client";

import Link from "next/link";
import { Container } from "@/components/layout/container";
import { siteConfig } from "@/config/site";
import { IconArrowUp } from "@tabler/icons-react";

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#7F639F]/25 bg-gradient-to-b from-[#25142E] to-[#1a0c20]">
      {/* Subtle Atmospheric Glow at bottom */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 h-[350px] w-[700px] -translate-x-1/2 rounded-full opacity-20 blur-[130px]"
        style={{
          background: "radial-gradient(circle, rgba(127, 99, 159, 0.4) 0%, rgba(60, 74, 143, 0.25) 50%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <Container className="relative z-10 py-16 max-sm:px-5 max-sm:pt-12 max-sm:pb-[calc(2rem+env(safe-area-inset-bottom))] sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 max-sm:gap-8 lg:gap-12">
          {/* Brand Info & Mission (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 max-sm:min-h-11 text-base font-semibold tracking-[0.2em] text-white uppercase hover:text-[#E0AED0] transition-colors"
            >
              <span>CELESTIAL</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#E0AED0] shadow-[0_0_8px_#E0AED0]" />
            </Link>

            <p className="max-w-sm text-xs max-sm:text-[13px] sm:text-sm text-white/70 max-sm:text-white/85 leading-relaxed font-normal">
              {siteConfig.description}
            </p>

            <div className="pt-2">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#7F639F]/30 bg-[#25142E]/80 px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.06em] text-white/80">
                <span className="h-2 w-2 rounded-full bg-[#E0AED0] shadow-[0_0_8px_#E0AED0]" />
                <span>Project Enquiries Welcome</span>
                <span className="text-white/40">•</span>
                <span className="text-[#E0AED0]">Software • AI • Digital Products</span>
              </div>
            </div>
          </div>

          {/* Mobile (<640px): full-width Book a call CTA */}
          <Link
            href="/#contact"
            className="hidden max-sm:flex max-sm:min-h-[52px] w-full items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-[#25142E] shadow-[0_0_24px_rgba(255,255,255,0.2)] active:scale-[0.98]"
          >
            Book a 20-min call
          </Link>

          {/* Column 1: Capabilities */}
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#E0AED0] mb-4">
              Disciplines
            </p>
            <ul className="space-y-2.5 max-sm:space-y-0 text-xs sm:text-sm">
              <li>
                <Link href="/#capabilities" className="text-white/70 max-sm:text-white/85 hover:text-white transition-colors max-sm:inline-flex max-sm:min-h-11 max-sm:items-center max-sm:text-[15px]">
                  Custom Software
                </Link>
              </li>
              <li>
                <Link href="/#capabilities" className="text-white/70 max-sm:text-white/85 hover:text-white transition-colors max-sm:inline-flex max-sm:min-h-11 max-sm:items-center max-sm:text-[15px]">
                  AI Systems
                </Link>
              </li>
              <li>
                <Link href="/#capabilities" className="text-white/70 max-sm:text-white/85 hover:text-white transition-colors max-sm:inline-flex max-sm:min-h-11 max-sm:items-center max-sm:text-[15px]">
                  Web Platforms
                </Link>
              </li>
              <li>
                <Link href="/#capabilities" className="text-white/70 max-sm:text-white/85 hover:text-white transition-colors max-sm:inline-flex max-sm:min-h-11 max-sm:items-center max-sm:text-[15px]">
                  Product Design
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Studio */}
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#E0AED0] mb-4">
              Studio
            </p>
            <ul className="space-y-2.5 max-sm:space-y-0 text-xs sm:text-sm">
              <li>
                <Link href="/about" className="text-white/70 max-sm:text-white/85 hover:text-white transition-colors max-sm:inline-flex max-sm:min-h-11 max-sm:items-center max-sm:text-[15px]">
                  About Sahil
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-white/70 max-sm:text-white/85 hover:text-white transition-colors max-sm:inline-flex max-sm:min-h-11 max-sm:items-center max-sm:text-[15px]">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/work/project-celestial" className="text-white/70 max-sm:text-white/85 hover:text-white transition-colors max-sm:inline-flex max-sm:min-h-11 max-sm:items-center max-sm:text-[15px]">
                  Live build case study
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="text-white/70 max-sm:text-white/85 hover:text-white transition-colors max-sm:inline-flex max-sm:min-h-11 max-sm:items-center max-sm:text-[15px]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Connect */}
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#E0AED0] mb-4">
              Connect
            </p>
            <ul className="space-y-2.5 max-sm:space-y-0 text-xs sm:text-sm">
              <li>
                <a href={`mailto:${siteConfig.contact.email}`} className="text-white/70 max-sm:text-white/85 hover:text-white transition-colors max-sm:inline-flex max-sm:min-h-11 max-sm:items-center max-sm:text-[15px] break-all">
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <a href={siteConfig.links.github} target="_blank" rel="noreferrer" className="text-white/70 max-sm:text-white/85 hover:text-white transition-colors max-sm:inline-flex max-sm:min-h-11 max-sm:items-center max-sm:text-[15px]">
                  GitHub
                </a>
              </li>
              <li>
                <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer" className="text-white/70 max-sm:text-white/85 hover:text-white transition-colors max-sm:inline-flex max-sm:min-h-11 max-sm:items-center max-sm:text-[15px]">
                  LinkedIn
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="text-white/70 max-sm:text-white/85 hover:text-white transition-colors cursor-pointer max-sm:inline-flex max-sm:min-h-11 max-sm:items-center max-sm:text-[15px]"
                >
                  Back to top
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Giant Watermark CELESTIAL — fluid SVG viewBox with generous margin ensuring complete unclipped visibility across all displays and fonts */}
        <div className="mt-12 sm:mt-20 select-none pointer-events-none w-full flex justify-center overflow-hidden" aria-hidden="true">
          <svg
            viewBox="0 0 1200 140"
            className="w-full h-auto max-h-[180px] select-none overflow-visible"
            aria-hidden="true"
          >
            <text
              x="50%"
              y="58%"
              textAnchor="middle"
              dominantBaseline="middle"
              className="font-display font-bold fill-[#7F639F]/10"
              style={{
                fontSize: "110px",
                letterSpacing: "0.14em",
              }}
            >
              CELESTIAL
            </text>
          </svg>
        </div>

        {/* Bottom Sub-footer */}
        <div className="mt-8 pt-8 border-t border-[#7F639F]/20 flex flex-col sm:flex-row items-center max-sm:items-start justify-between gap-4 text-xs font-mono text-white/50 max-sm:text-white/65">
          <p>© {year} Project Celestial. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Built with precision</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 max-sm:min-h-11 text-white/70 max-sm:text-white/85 hover:text-white transition-colors cursor-pointer"
            >
              <span>Back to apex</span>
              <IconArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
