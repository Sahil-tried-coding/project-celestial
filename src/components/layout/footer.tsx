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

      <Container className="relative z-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand Info & Mission (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-base font-semibold tracking-[0.2em] text-white uppercase hover:text-[#E0AED0] transition-colors"
            >
              <span>CELESTIAL</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#E0AED0] shadow-[0_0_8px_#E0AED0]" />
            </Link>

            <p className="max-w-sm text-xs sm:text-sm text-white/70 leading-relaxed font-normal">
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

          {/* Column 1: Capabilities */}
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#E0AED0] mb-4">
              Disciplines
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a href="#capabilities" className="text-white/70 hover:text-white transition-colors">
                  Custom Software
                </a>
              </li>
              <li>
                <a href="#capabilities" className="text-white/70 hover:text-white transition-colors">
                  AI Systems
                </a>
              </li>
              <li>
                <a href="#capabilities" className="text-white/70 hover:text-white transition-colors">
                  Web Platforms
                </a>
              </li>
              <li>
                <a href="#capabilities" className="text-white/70 hover:text-white transition-colors">
                  Product Design
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Studio */}
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#E0AED0] mb-4">
              Studio
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a href="#about" className="text-white/70 hover:text-white transition-colors">
                  Philosophy
                </a>
              </li>
              <li>
                <a href="#projects" className="text-white/70 hover:text-white transition-colors">
                  Explorations
                </a>
              </li>
              <li>
                <a href="#manifesto" className="text-white/70 hover:text-white transition-colors">
                  Brand Manifesto
                </a>
              </li>
              <li>
                <a href="#contact" className="text-white/70 hover:text-white transition-colors">
                  Partnerships
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Connect */}
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#E0AED0] mb-4">
              Connect
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a href="#contact" className="text-white/70 hover:text-white transition-colors">
                  Get in touch
                </a>
              </li>
              <li>
                <a href="#contact" className="text-white/70 hover:text-white transition-colors">
                  Start a project
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="text-white/70 hover:text-white transition-colors cursor-pointer"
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
        <div className="mt-8 pt-8 border-t border-[#7F639F]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-white/50">
          <p>© {year} Project Celestial. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Built with precision</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-white/70 hover:text-white transition-colors cursor-pointer"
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
