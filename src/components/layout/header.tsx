import Link from "next/link";

import { Container } from "@/components/layout/container";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { primaryNav } from "@/data/navigation";
import { siteConfig } from "@/config/site";

/**
 * Structural header shell only. Visual design and the marketing nav
 * experience (mega-menu, mobile sheet, CTA styling) are intentionally
 * deferred to the marketing-pages step — this just proves the global
 * layout slot, navigation data, and theme toggle are wired together.
 */
export function Header() {
  return (
    <header className="border-border/60 bg-background/80 sticky top-0 z-40 w-full border-b backdrop-blur-sm">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="text-base font-semibold tracking-tight">
          {siteConfig.shortName}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-muted-foreground hover:text-foreground text-sm font-medium transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <ThemeToggle />
      </Container>
    </header>
  );
}
