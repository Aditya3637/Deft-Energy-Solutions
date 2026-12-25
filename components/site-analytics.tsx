"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

/**
 * Vercel Web Analytics, with two tweaks:
 * - Our own links carry ?src=linkedin-2026-12-09 etc. Vercel only reports utm_* tags,
 *   so ?src is copied into utm_source (first word: linkedin, newsletter…) and
 *   utm_campaign (the full tag). Old links keep working.
 * - Admin portal visits are not counted, nor browsers marked as ours with ?me=1
 *   (components/site/lead-ref.tsx).
 */
function beforeSend(event: BeforeSendEvent): BeforeSendEvent | null {
  const url = new URL(event.url);
  if (url.pathname.startsWith("/admin")) return null;
  try {
    if (localStorage.getItem("deft_self") === "1" || url.searchParams.get("me") === "1") return null;
  } catch {}
  const src = url.searchParams.get("src");
  if (src && !url.searchParams.has("utm_source")) {
    url.searchParams.set("utm_source", src.split("-")[0] || src);
    url.searchParams.set("utm_campaign", src);
  }
  return { ...event, url: url.toString() };
}

export function SiteAnalytics() {
  return <Analytics beforeSend={beforeSend} />;
}
