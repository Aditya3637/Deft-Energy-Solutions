import type { MetadataRoute } from "next";

import { GUIDES } from "@/lib/guides";

export const dynamic = "force-static";

const BASE = "https://deftpowersolutions.com";

// Public marketing pages only; the app, field and dev pages stay out.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/solutions", "/pricing", "/guides", "/contact", "/analyze", "/privacy", "/terms"].map((p) => ({
    url: `${BASE}${p}/`.replace(/\/\/$/, "/"),
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.7,
  }));
  const guides = GUIDES.map((g) => ({
    url: `${BASE}/guides/${g.slug}/`,
    lastModified: new Date(g.checked),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  return [...pages, ...guides];
}
