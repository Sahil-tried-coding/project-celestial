import type { NavItem } from "@/types";

/**
 * Primary navigation. Only routes that actually exist, plus homepage
 * section anchors (prefixed with "/" so they work from any page).
 */
export const primaryNav: NavItem[] = [
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/#contact" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  { title: "Studio", items: primaryNav },
];
