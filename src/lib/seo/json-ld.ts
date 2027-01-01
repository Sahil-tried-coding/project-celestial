import { siteConfig } from "@/config/site";

/**
 * Schema.org `Organization` structured data, rendered as a
 * `<script type="application/ld+json">` tag in the root layout.
 * Helps search engines understand Project Celestial as an entity
 * (logo, social profiles, contact point) independent of any single
 * page's content.
 *
 * Add more schema builders here as new page types are introduced
 * (e.g. `buildServiceJsonLd`, `buildArticleJsonLd`, `buildFaqJsonLd`).
 */
export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: new URL("/icons/icon-512.png", siteConfig.url).toString(),
    description: siteConfig.description,
    sameAs: Object.values(siteConfig.links),
    contactPoint: {
      "@type": "ContactPoint",
      email: siteConfig.contact.email,
      contactType: "sales",
    },
  };
}
