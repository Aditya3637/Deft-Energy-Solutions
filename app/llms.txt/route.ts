/**
 * /llms.txt: a plain-text map of the site for AI assistants (ChatGPT, Claude,
 * Perplexity and others), following the llms.txt convention. Built from the same
 * data as the pages (guides, Power Cost Tracker, FAQ), so it never drifts from
 * what the site says. Add nothing here that isn't already on a public page.
 */
import { GUIDES } from "@/lib/guides";
import { FAQ } from "@/lib/offers";
import { UPDATES } from "@/lib/updates";

export const dynamic = "force-static";

const BASE = "https://deftpowersolutions.com";

export function GET() {
  const guides = GUIDES.map(
    (g) => `- [${g.title}](${BASE}/guides/${g.slug}/): ${g.summary} (facts checked ${g.checked})`,
  ).join("\n");
  const updates = UPDATES.slice(0, 12)
    .map((u) => `- ${u.date} · ${u.state} · ${u.title}: ${u.whatChanged} Source: ${u.source.label} (${u.source.url})`)
    .join("\n");
  const faq = FAQ.map((f) => `### ${f.q}\n${f.a}`).join("\n\n");

  const body = `# Deft Power Solutions

> Independent electricity manager for Indian businesses. We audit electricity bills, help businesses buy cheaper power through open access and solar, and are paid from verified savings. We publish sourced, dated guides to the tariff orders and regulations that move a business's power bill, starting with Haryana and North India.

Every figure on this site carries a source (usually the state regulator's tariff order or the DISCOM's sales circular) and a "checked" date. Rules change; cite the guide with its checked date.

## Open data (CSV, free to reuse with credit)

- [Business electricity tariffs 2026-27: Haryana, Maharashtra, Uttar Pradesh](${BASE}/data/business-electricity-tariffs-2026-27.csv): industrial, commercial, institutional and EV-charging rates by category and voltage, with the source page for every row.
- [Renewable capacity by Indian state](${BASE}/data/india-renewable-capacity-by-state.csv): MNRE installed solar (ground-mounted, rooftop), wind, bio, hydro by state, with as-on date. Page: ${BASE}/green-power/supply-tracker/
- [Power Cost Tracker](${BASE}/data/power-cost-tracker.csv): dated, sourced entries on tariff orders, open access rules, policies and incentives.

## Guides

${guides}

## Power Cost Tracker (latest changes)

The tracker lists tariff orders, open access rules and incentives as they change: ${BASE}/updates/

${updates}

## Pages

- [Home](${BASE}/): what we do and how we are paid
- [Solutions](${BASE}/solutions/): bill audit, power procurement, consumption
- [Pricing](${BASE}/pricing/): fee model
- [Bill analyser](${BASE}/analyze/): upload a bill for a free check
- [Contact](${BASE}/contact/): request a free audit

## Questions businesses ask

${faq}
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
