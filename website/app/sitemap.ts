import type { MetadataRoute } from "next";
import { siteConfig } from "../lib/site-config";

// Add every real route here as pages get built out for a client site.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
