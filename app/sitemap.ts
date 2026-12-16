import type { MetadataRoute } from "next";

import { GUIDES } from "@/lib/guides";
import { MONTHS } from "@/lib/updates";

export const dynamic = "force-static";

const BASE = "https://deftpowersolutions.com";

// Public marketing pages only; the app, field and dev pages stay out.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/solutions", "/pricing", "/guides", "/contact", "/about", "/analyze", "/privacy", "/terms", "/credits", "/ppa", "/net-zero", "/data", "/green-power", "/green-power/buy", "/green-power/supply-tracker", "/green-power/methodology", "/green-power/sell"].map((p) => ({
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
  const updates = [
    { url: `${BASE}/updates/`, changeFrequency: "weekly" as const, priority: 0.8 },
    ...MONTHS.map((m) => ({ url: `${BASE}/updates/${m}/`, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
  return [...pages, ...guides, ...updates];
}
