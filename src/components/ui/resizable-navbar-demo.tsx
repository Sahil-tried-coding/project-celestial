"use client";

import Link from "next/link";

import { useCallback, useRef, useState } from "react";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
} from "@/components/ui/resizable-navbar";
import { MobileGlassDrawer } from "@/components/ui/mobile-glass-drawer";
import { AnimatedThemeToggler } from "@/registry/magicui/animated-theme-toggler";

const DRAWER_ID = "celestial-mobile-drawer";

export function ResizableNavbar() {
  const navItems = [
    {
      name: "Capabilities",
      link: "/#capabilities",
    },
    {
      name: "Work",
      link: "/work",
    },
    {
      name: "About",
      link: "/about",
    },
    {
      name: "Contact",
      link: "/#contact",
    },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);

  const handleCloseDrawer = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  return (
    <Navbar>
      {/* Desktop Navigation */}
      <NavBody>
        <NavbarLogo />
        <NavItems items={navItems} />
        <div className="flex items-center gap-3">
          <NavbarButton href="/#contact" variant="primary">
            Book a call
          </NavbarButton>
          <AnimatedThemeToggler
            className="ml-1 text-white hover:text-[#E0AED0]"
            aria-label="Toggle theme"
          />
        </div>
      </NavBody>

      {/* Mobile Navigation */}
      <MobileNav className="max-sm:bg-[#25142E]/95 max-sm:px-3">
        <MobileNavHeader>
          <NavbarLogo />
          <div className="flex items-center gap-2 max-sm:gap-1.5">
            {/* Mobile (<640px): compact Book CTA replaces theme toggle in header */}
            <Link
              href="/#contact"
              className="hidden max-sm:inline-flex max-sm:h-9 max-sm:items-center max-sm:rounded-full max-sm:bg-white max-sm:px-3.5 max-sm:text-xs max-sm:font-semibold max-sm:text-[#25142E] max-sm:shadow-[0_0_20px_rgba(255,255,255,0.25)] max-sm:active:scale-[0.97]"
            >
              Book
            </Link>
            <span className="max-sm:hidden inline-flex">
              <AnimatedThemeToggler
                className="text-white hover:text-[#E0AED0]"
                aria-label="Toggle theme"
              />
            </span>
            <MobileNavToggle
              ref={mobileToggleRef}
              controlsId={DRAWER_ID}
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            />
          </div>
        </MobileNavHeader>

        <MobileGlassDrawer
          drawerId={DRAWER_ID}
          isOpen={isMobileMenuOpen}
          onClose={handleCloseDrawer}
          items={navItems}
          triggerRef={mobileToggleRef}
        />
      </MobileNav>
    </Navbar>
  );
}
