import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE.url,
      lastModified: new Date("2026-12-23"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE.url}/boutique`,
      lastModified: new Date("2026-12-23"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/horaires`,
      lastModified: new Date("2026-12-23"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
