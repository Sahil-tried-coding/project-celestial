"use client";

import * as React from "react";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import {
  IconArrowUpRight,
  IconChevronDown,
  IconCompass,
  IconLayersSubtract,
  IconMail,
  IconSparkles,
  IconTerminal2,
  IconX,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { useIsClient } from "@/hooks/use-is-client";
import { GlassPanel } from "./glass-panel";
import { AnimatedThemeToggler } from "@/registry/magicui/animated-theme-toggler";
import styles from "./glass-panel.module.css";

export interface MobileNavLinkItem {
  name: string;
  link: string;
}

interface MobileGlassDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: MobileNavLinkItem[];
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  drawerId?: string;
}

const CAPABILITY_DISCIPLINES = [
  {
    label: "Custom Software",
    href: "/#capabilities",
    dotColor: "#E0AED0",
    glowColor: "rgba(224, 174, 208, 0.85)",
  },
  {
    label: "AI Systems",
    href: "/#capabilities",
    dotColor: "#FFFFFF",
    glowColor: "rgba(224, 174, 208, 0.92)",
  },
  {
    label: "Web Platforms",
    href: "/#capabilities",
    dotColor: "#7F639F",
    glowColor: "rgba(127, 99, 159, 0.92)",
  },
  {
    label: "Product Design",
    href: "/#capabilities",
    dotColor: "#3C4A8F",
    glowColor: "rgba(60, 74, 143, 0.95)",
  },
] as const;

const DRAWER_EASE = [0.32, 0.72, 0, 1] as const;

function getNavIcon(name: string) {
  switch (name.toLowerCase()) {
    case "about":
      return <IconCompass className="h-[18px] w-[18px]" stroke={1.75} aria-hidden="true" />;
    case "capabilities":
      return <IconLayersSubtract className="h-[18px] w-[18px]" stroke={1.75} aria-hidden="true" />;
    case "projects":
      return <IconTerminal2 className="h-[18px] w-[18px]" stroke={1.75} aria-hidden="true" />;
    case "contact":
      return <IconMail className="h-[18px] w-[18px]" stroke={1.75} aria-hidden="true" />;
    default:
      return <IconSparkles className="h-[18px] w-[18px]" stroke={1.75} aria-hidden="true" />;
  }
}

export function MobileGlassDrawer({
  isOpen,
  onClose,
  items,
  triggerRef,
  drawerId = "celestial-mobile-drawer",
}: MobileGlassDrawerProps) {
  const isClient = useIsClient();
  const prefersReducedMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const subnavId = useId();

  const [activeHref, setActiveHref] = useState<string>(items[0]?.link ?? "#about");
  const [capabilitiesOpen, setCapabilitiesOpen] = useState(false);

  // Dismiss automatically if viewport crosses desktop breakpoint (lg: 1024px)
  useEffect(() => {
    if (!isOpen) return;
    const mq = window.matchMedia("(min-width: 1024px)");
    const handleBreakpoint = () => {
      if (mq.matches) {
        onClose();
      }
    };
    handleBreakpoint();
    mq.addEventListener("change", handleBreakpoint);
    return () => mq.removeEventListener("change", handleBreakpoint);
  }, [isOpen, onClose]);

  // Keep active indicator aligned with currently viewed page section
  useEffect(() => {
    if (!isOpen) return;

    const sectionIds = items
      .map((item) => (item.link.startsWith("#") ? item.link.slice(1) : ""))
      .filter(Boolean);

    const updateActiveSection = () => {
      const targetLine = window.innerHeight * 0.38;
      let matchedLink: string | null = null;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= targetLine && rect.bottom >= 80) {
          matchedLink = `#${id}`;
          break;
        }
      }

      if (matchedLink) {
        setActiveHref(matchedLink);
      } else if (window.location.hash && sectionIds.includes(window.location.hash.slice(1))) {
        setActiveHref(window.location.hash);
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, [isOpen, items]);

  // Body scroll lock while drawer is open
  useEffect(() => {
    if (!isOpen) return;

    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPaddingRight = body.style.paddingRight;

    const scrollbarWidth = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.paddingRight = prevBodyPaddingRight;
    };
  }, [isOpen]);

  // Move focus inside drawer on open, trap Tab focus, and handle Escape dismissal
  useEffect(() => {
    if (!isOpen) return;

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const getFocusableElements = () => {
      const container = panelRef.current;
      if (!container) return [];
      const candidates = container.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      return Array.from(candidates).filter((el) => {
        if (el.closest('[aria-hidden="true"]')) return false;
        return el.getClientRects().length > 0;
      });
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        window.requestAnimationFrame(() => {
          triggerRef.current?.focus();
        });
        return;
      }

      if (e.key !== "Tab") return;
      const focusables = getFocusableElements();
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (e.shiftKey) {
        if (!active || active === first || !panelRef.current?.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (!active || active === last || !panelRef.current?.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, triggerRef]);

  const dismissAndReturnFocus = () => {
    onClose();
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  const handleLinkSelect = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setActiveHref(href);

    if (href === "#") {
      e.preventDefault();
      onClose();
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth",
          });
        });
      });
      return;
    }

    if (href.startsWith("#") || href.startsWith("/#")) {
      if (href.startsWith("/#") && window.location.pathname !== "/") {
        onClose();
        return; // let the browser navigate home, then to the anchor
      }
      e.preventDefault();
      const targetId = href.slice(href.indexOf("#") + 1);
      onClose();

      // Wait until scroll lock cleanup commits cleanly before scrolling to the target section
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const targetEl = document.getElementById(targetId);
          if (targetEl) {
            targetEl.scrollIntoView({
              behavior: prefersReducedMotion ? "auto" : "smooth",
              block: "start",
            });
          }
          const hash = `#${targetId}`;
          if (window.location.hash !== hash) {
            window.history.pushState(null, "", hash);
          }
        });
      });
      return;
    }

    onClose();
  };

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence onExitComplete={() => setCapabilitiesOpen(false)}>
      {isOpen && (
        <motion.div
          key="mobile-drawer-backdrop"
          className={cn("lg:hidden", styles.backdrop)}
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            transition: {
              duration: prefersReducedMotion ? 0.12 : 0.24,
              ease: DRAWER_EASE,
            },
          }}
          exit={{
            opacity: 0,
            transition: {
              duration: prefersReducedMotion ? 0.08 : 0.16,
              ease: DRAWER_EASE,
            },
          }}
          onClick={dismissAndReturnFocus}
          aria-hidden="true"
        />
      )}

      {isOpen && (
        <motion.div
          key="mobile-drawer-panel"
          id={drawerId}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={cn("lg:hidden", styles.drawerPositioner)}
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, x: 36, scale: 0.96 }
          }
          animate={
            prefersReducedMotion
              ? {
                  opacity: 1,
                  transition: { duration: 0.14, ease: DRAWER_EASE },
                }
              : {
                  opacity: 1,
                  x: 0,
                  scale: 1,
                  transition: { duration: 0.34, ease: DRAWER_EASE },
                }
          }
          exit={
            prefersReducedMotion
              ? {
                  opacity: 0,
                  transition: { duration: 0.08, ease: DRAWER_EASE },
                }
              : {
                  opacity: 0,
                  x: 20,
                  scale: 0.975,
                  transition: { duration: 0.18, ease: DRAWER_EASE },
                }
          }
        >
          <GlassPanel ref={panelRef} className="w-full">
            {/* Header: Seamless Celestial Branding + Luminous Circular Close Orb */}
            <div className="flex items-center justify-between gap-3 px-4 pt-3.5 pb-2">
              <Link
                href="/"
                onClick={(e) => handleLinkSelect(e, "/")}
                className="flex items-center gap-3 min-w-0 rounded-full py-0.5 pr-2 focus-visible:outline-2 focus-visible:outline-[#E0AED0]"
              >
                <div className={styles.brandOrb} aria-hidden="true">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.85)]"
                  >
                    <path d="M12 0 C12 6.6 6.6 12 0 12 C6.6 12 12 17.4 12 24 C12 17.4 17.4 12 24 12 C17.4 12 12 6.6 12 0 Z" />
                  </svg>
                </div>
                <div className="min-w-0 leading-tight">
                  <span className="block text-[13.5px] font-semibold tracking-[0.16em] text-white uppercase truncate">
                    CELESTIAL
                  </span>
                  <span className="block text-[11px] text-[#E0AED0]/85 truncate">
                    Creative Technology
                  </span>
                </div>
              </Link>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={dismissAndReturnFocus}
                aria-label="Close navigation menu"
                className={styles.closeBtn}
              >
                <IconX className="h-3.5 w-3.5" stroke={2.4} aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Navigation Region (hugs content naturally, scrolls cleanly if viewport is short) */}
            <div className={cn(styles.scrollRegion, "px-2.5 pt-1 pb-3")}>
              <motion.p
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: -8, filter: "blur(4px)" }
                }
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                transition={{
                  duration: prefersReducedMotion ? 0.1 : 0.34,
                  delay: prefersReducedMotion ? 0 : 0.04,
                  ease: DRAWER_EASE,
                }}
                className="px-3.5 pb-1.5 pt-1 text-[10px] font-mono font-semibold uppercase tracking-[0.16em] text-white/55"
              >
                Sections
              </motion.p>

              <LayoutGroup id={`${drawerId}-nav`}>
                <nav aria-label="Mobile sections" className="flex flex-col gap-1">
                  {items.map((item, idx) => {
                    const isActive = activeHref === item.link;
                    const isCapabilities = item.link === "#capabilities";

                    return (
                      <div key={item.link}>
                        <div className={styles.navRow}>
                          {isActive && (
                            <motion.div
                              layoutId={`${drawerId}-active-pill`}
                              className={styles.activePill}
                              transition={
                                prefersReducedMotion
                                  ? { duration: 0.01 }
                                  : { type: "spring", stiffness: 360, damping: 32 }
                              }
                              aria-hidden="true"
                            />
                          )}

                          <a
                            href={item.link}
                            data-active={isActive ? "true" : "false"}
                            aria-current={isActive ? "location" : undefined}
                            onClick={(e) => handleLinkSelect(e, item.link)}
                            className={styles.navLink}
                          >
                            <span
                              className={cn(
                                "flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors",
                                isActive ? "text-white" : "text-white/80",
                              )}
                            >
                              {getNavIcon(item.name)}
                            </span>
                            <motion.span
                              initial={
                                prefersReducedMotion
                                  ? false
                                  : { opacity: 0, x: -8, filter: "blur(4px)" }
                              }
                              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                              transition={{
                                duration: prefersReducedMotion ? 0.1 : 0.36,
                                delay: prefersReducedMotion ? 0 : 0.06 + idx * 0.025,
                                ease: DRAWER_EASE,
                              }}
                              className="flex-1 truncate"
                            >
                              {item.name}
                            </motion.span>
                            {!isCapabilities && isActive && (
                              <span
                                className="h-2 w-2 rounded-full bg-[#E0AED0] shadow-[0_0_8px_#E0AED0]"
                                aria-hidden="true"
                              />
                            )}
                          </a>

                          {isCapabilities && (
                            <button
                              type="button"
                              aria-expanded={capabilitiesOpen}
                              aria-controls={subnavId}
                              aria-label={
                                capabilitiesOpen
                                  ? "Collapse capability disciplines"
                                  : "Expand capability disciplines"
                              }
                              onClick={() => setCapabilitiesOpen((prev) => !prev)}
                              className={styles.expandBtn}
                            >
                              <IconChevronDown
                                className={cn("h-4 w-4", styles.expandChevron)}
                                data-expanded={capabilitiesOpen ? "true" : "false"}
                                stroke={2}
                                aria-hidden="true"
                              />
                            </button>
                          )}
                        </div>

                        {/* Expand / collapse capability disciplines branch tree */}
                        {isCapabilities && (
                          <div
                            id={subnavId}
                            className={styles.subGrid}
                            data-open={capabilitiesOpen ? "true" : "false"}
                            aria-hidden={!capabilitiesOpen}
                          >
                            <div className={styles.subGridInner}>
                              <div className="py-1">
                                {CAPABILITY_DISCIPLINES.map((sub) => (
                                  <a
                                    key={sub.label}
                                    href={sub.href}
                                    tabIndex={capabilitiesOpen ? 0 : -1}
                                    onClick={(e) => handleLinkSelect(e, sub.href)}
                                    className={styles.subItem}
                                  >
                                    <span
                                      className={styles.subDot}
                                      style={{
                                        backgroundColor: sub.dotColor,
                                        boxShadow: `0 0 9px ${sub.glowColor}`,
                                      }}
                                      aria-hidden="true"
                                    />
                                    <span className="truncate">{sub.label}</span>
                                  </a>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </nav>
              </LayoutGroup>
            </div>

            {/* Mobile (<640px): theme toggle lives in drawer (header shows Book CTA) */}
            <div className="hidden max-sm:flex items-center justify-between border-t border-white/12 px-4 py-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-white/65">
                Theme
              </span>
              <span className="inline-flex min-h-11 min-w-11 items-center justify-center">
                <AnimatedThemeToggler
                  className="grid min-h-11 min-w-11 place-items-center text-white hover:text-[#E0AED0]"
                  aria-label="Toggle theme"
                />
              </span>
            </div>

            {/* Bottom CTA Footer — keeps glass translucent continuously to the lower lip */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.1 : 0.3,
                delay: prefersReducedMotion ? 0 : 0.16,
                ease: DRAWER_EASE,
              }}
              className="border-t border-white/12 px-4 pt-3 pb-3.5"
            >
              <Link
                href="/#contact"
                onClick={(e) => handleLinkSelect(e, "/#contact")}
                className={cn(
                  styles.ctaPrimary,
                  "flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#25142E] shadow-[0_8px_24px_rgba(20,9,28,0.42),0_0_20px_rgba(224,174,208,0.28)]",
                )}
              >
                <span>Book a call</span>
                <IconArrowUpRight className="h-4 w-4" stroke={2.2} aria-hidden="true" />
              </Link>

              <div className="mt-2.5 flex items-center justify-between px-1 text-[11px] font-mono text-white/65">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#E0AED0] shadow-[0_0_8px_#E0AED0]"
                    aria-hidden="true"
                  />
                  <span>Studio Open</span>
                </span>
                <span className="text-[#E0AED0]/85 truncate">Software • AI • Web</span>
              </div>
            </motion.div>
          </GlassPanel>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
