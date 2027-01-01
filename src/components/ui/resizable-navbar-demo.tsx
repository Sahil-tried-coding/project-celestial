"use client";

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
      name: "About",
      link: "#about",
    },
    {
      name: "Capabilities",
      link: "#capabilities",
    },
    {
      name: "Projects",
      link: "#projects",
    },
    {
      name: "Contact",
      link: "#contact",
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
          <NavbarButton href="#contact" variant="primary">
            Contact us
          </NavbarButton>
          <AnimatedThemeToggler
            className="ml-1 text-white hover:text-[#E0AED0]"
            aria-label="Toggle theme"
          />
        </div>
      </NavBody>

      {/* Mobile Navigation */}
      <MobileNav>
        <MobileNavHeader>
          <NavbarLogo />
          <div className="flex items-center gap-2">
            <AnimatedThemeToggler
              className="text-white hover:text-[#E0AED0]"
              aria-label="Toggle theme"
            />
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
