import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

/** Only routes that actually exist. Add a route here when its page ships. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, changeFrequency: "weekly", priority: 1 },
    { url: `${siteConfig.url}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/work`, changeFrequency: "weekly", priority: 0.8 },
    {
      url: `${siteConfig.url}/work/project-celestial`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
