import { services } from "@/config/site";
import type { NavItem } from "@/types";

/**
 * Primary navigation. Kept as data (not JSX) so it can be reused by
 * the desktop header, a future mobile sheet, and the footer without
 * triplicating markup. Service links are derived from `siteConfig`
 * so adding a service line in one place updates navigation
 * everywhere automatically.
 */
export const primaryNav: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const serviceNav: NavItem[] = services.map((service) => ({
  label: service.name,
  href: `/services/${service.slug}`,
}));

export const footerNav: { title: string; items: NavItem[] }[] = [
  { title: "Services", items: serviceNav },
  { title: "Company", items: primaryNav },
];
