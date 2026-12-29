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

> Independent electricity manager for Indian businesses. We audit electricity bills, help businesses buy cheaper renewable power through open access, group captive and solar, plan net zero for Scope 2 (purchased electricity) emissions with the evidence BRSR reporting needs. The first bill check is free; a full assessment is a fixed fee quoted up front. We work across India and publish sourced, dated guides to the tariff orders and regulations that move a business's power bill.

Every figure on this site carries a source (usually the state regulator's tariff order or the DISCOM's sales circular) and a "checked" date. Rules change; cite the guide with its checked date.

## Data (summaries on the page; Excel files after an email check)

- [ISTS developer pipeline by state](${BASE}/data/): renewable and storage plants waiting for an inter-state grid connection, by state, developer, technology and MW, compiled from CTUIL's published list (read in full 14 Dec 2026).
- [State-grid (intra-state) plants](${BASE}/data/#state-grid): solar parks and plants on Haryana's and UP's own grids, kept separate from ISTS, each row read from a HERC or UPERC order (developer, location, MW, how the power is sold, status), plus KREDL's Karnataka state-grid totals.
- [Renewable capacity by Indian state](${BASE}/green-power/supply-tracker/): MNRE installed solar (ground-mounted, rooftop), wind, bio, hydro by state, with as-on date.
- Business electricity tariffs 2026-27 (Haryana, Tamil Nadu, Maharashtra, UP) and the Power Cost Tracker: on the guides and ${BASE}/updates/ pages.

## Guides

${guides}

## Power Cost Tracker (latest changes)

The tracker lists tariff orders, open access rules and incentives as they change: ${BASE}/updates/

${updates}

## Pages

- [Home](${BASE}/): what we do and how we are paid
- [Solutions](${BASE}/solutions/): bill audit, power procurement, consumption
- [Net zero for Scope 2](${BASE}/net-zero/): Scope 2 baseline from bills, five renewable procurement routes and how each counts, the evidence file for BRSR and assurance
- [Pricing](${BASE}/pricing/): fee model
- [Bill analyser](${BASE}/analyze/): upload a bill for a free check
- [Contact](${BASE}/contact/): request a free audit

## Questions businesses ask

${faq}
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
