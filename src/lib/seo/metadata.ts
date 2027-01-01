import type { Metadata } from "next";

import { siteConfig } from "@/config/site";

interface ConstructMetadataOptions {
  title?: string;
  description?: string;
  /** Path relative to the site root, e.g. "/about". Defaults to "/". */
  path?: string;
  /**
   * Path to a page-specific OG image. Leave unset to fall back to the
   * root `opengraph-image.tsx` file convention, which Next.js resolves
   * automatically for any segment that doesn't define its own.
   */
  image?: string;
  noIndex?: boolean;
}

/**
 * Builds a Next.js `Metadata` object with sane, brand-consistent
 * defaults (title template, canonical URL, Open Graph, Twitter card,
 * robots directives). Every route should export a `generateMetadata`
 * that calls this rather than constructing `Metadata` by hand, so
 * SEO behavior stays consistent as the site grows to hundreds of
 * pages.
 *
 * @example
 * export function generateMetadata(): Metadata {
 *   return constructMetadata({
 *     title: "About",
 *     description: "Learn about Project Celestial.",
 *     path: "/about",
 *   });
 * }
 */
export function constructMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  image,
  noIndex = false,
}: ConstructMetadataOptions = {}): Metadata {
  const url = new URL(path, siteConfig.url).toString();
  const fullTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url,
      title: fullTitle,
      description,
      siteName: siteConfig.name,
      // Omitting `images` lets Next.js fall back to the nearest
      // `opengraph-image` file convention; pass `image` to override
      // it for a specific route (e.g. a blog post's cover image).
      ...(image ? { images: [{ url: image, width: 1200, height: 630 }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      creator: "@projectcelestial",
      ...(image ? { images: [image] } : {}),
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}
