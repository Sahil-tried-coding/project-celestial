import { env } from "@/config/env";

/**
 * Single source of truth for brand, navigation, and SEO defaults.
 * Pages and metadata helpers read from here instead of hardcoding
 * strings, so a rebrand or domain change touches one file.
 */
export const siteConfig = {
  name: "Project Celestial",
  shortName: "Celestial",
  legalName: "Project Celestial",
  description:
    "Project Celestial is Sahil Shaikh, an independent software engineer building web apps and AI features for founders and small teams — clear scope, regular demos, and code you own.",
  tagline: "Web apps and AI features, built by the engineer you talk to.",
  url: env.NEXT_PUBLIC_SITE_URL,
  locale: "en_US",
  themeColor: {
    light: "#25142E",
    dark: "#25142E",
  },
  links: {
    linkedin: "https://www.linkedin.com/in/sahil-shaikh-511a74237/",
    github: "https://github.com/Sahil-tried-coding/",
  },
  contact: {
    email: "sahiltriedcoding@gmail.com",
  },
  founder: {
    name: "Sahil Shaikh",
    role: "Independent software engineer",
  },
  keywords: [
    "software agency",
    "custom software development",
    "AI solutions",
    "web application development",
    "mobile application development",
    "product strategy",
    "technical consulting",
  ],
} as const;

/**
 * The agency's service lines. Defined centrally so navigation,
 * metadata, and (eventually) marketing pages all read from one
 * canonical list rather than duplicating copy.
 */
export const services = [
  {
    slug: "custom-software-development",
    name: "Custom Software Development",
  },
  {
    slug: "ai-solutions",
    name: "AI Solutions",
  },
  {
    slug: "web-applications",
    name: "Web Applications",
  },
  {
    slug: "mobile-applications",
    name: "Mobile Applications",
  },
  {
    slug: "product-strategy",
    name: "Product Strategy",
  },
  {
    slug: "technical-consulting",
    name: "Technical Consulting",
  },
] as const;

export type SiteConfig = typeof siteConfig;
export type Service = (typeof services)[number];
