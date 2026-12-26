import Link from "next/link";
import { MessageCircle } from "lucide-react";

import { DataAccessForm } from "@/components/data/data-access-form";
import { DownloadButton } from "@/components/data/download-button";
import { StateExplorer } from "@/components/data/state-explorer";
import { StateGridExplorer } from "@/components/data/state-grid-explorer";
import { PublicShell } from "@/components/layout/public-shell";
import { Audience, type Who } from "@/components/site/kit";
import { Newsletter } from "@/components/marketing/newsletter";
import { whatsappLink } from "@/lib/contact";
import { DATASETS } from "@/lib/datasets";
import { ISTS_SOURCE } from "@/lib/ists-pipeline";
import { TODAY_ISO, istsByState, istsTotals } from "@/lib/ists-summary";
import { CAPACITY_AS_ON, CAPACITY_SOURCE, INDIA_TOTAL, NATIONAL_FACTS } from "@/lib/re-capacity";

const BASE = "https://deftpowersolutions.com";
const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
const gw = (mw: number) => (mw / 1000).toLocaleString("en-IN", { maximumFractionDigits: 1 });

export const metadata = {
  alternates: { canonical: "/data/" },
  title: "India power market data: who is building renewable plants, state by state",
  description:
    "Renewable and storage plants waiting for an inter-state grid connection, by state and developer (CTUIL), installed capacity by state (MNRE), and business electricity tariffs for Haryana, Tamil Nadu, Maharashtra and UP. Every figure sourced and dated.",
};

export default function DataPage() {
  const states = istsByState();
  const t = istsTotals();
  const unsigned = NATIONAL_FACTS[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "ISTS renewable energy developer pipeline by state",
    description: `Renewable and storage plants in India whose inter-state transmission (ISTS) connectivity is still to be made effective, by state, developer, technology and capacity. Compiled from CTUIL's published list, read in full on ${ISTS_SOURCE.read}.`,
    url: `${BASE}/data/`,
    creator: { "@type": "Organization", name: "Deft Power Solutions", url: BASE },
    isBasedOn: ISTS_SOURCE.url,
    dateModified: ISTS_SOURCE.read,
    spatialCoverage: "India",
    isAccessibleForFree: false,
  };

  return (
    <PublicShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero: the numbers, up front */}
      <section className="blueprint bg-ink text-background">
        <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pt-24">
          <Audience who={["developers", "owners"]} dark className="mb-5" />
          <p className="text-sm text-background/70">Deft Power data desk, updated {fmt(ISTS_SOURCE.read)}</p>
          <h1 className="mt-3 max-w-3xl text-[2.5rem] font-medium leading-[1.05] sm:text-6xl">
            Who is building India&rsquo;s next {Math.round(t.mw / 1000)} GW of clean power, and where.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-background/80">
            Every renewable and storage plant waiting for an inter-state grid connection, by state and developer, read line by line
            from the grid operator&rsquo;s own list. Use it to find supply for a PPA, size a market, or check a developer.
          </p>

          <dl className="mt-10 grid grid-cols-2 border-t border-background/25 lg:grid-cols-4">
            {[
              [`${gw(t.mw)} GW`, `in ${t.plants} grid connections across ${t.states} states, waiting to be made effective`, "CTUIL"],
              [String(t.developers), "developers and generating companies building them", "CTUIL"],
              [`${gw(t.overdueMw)} GW`, `already past CTUIL's expected connection date`, "CTUIL"],
              [unsigned.value, "awarded in central auctions with no buyer agreement signed (30 Sep 2025)", "MNRE"],
            ].map(([v, l, src]) => (
              <div key={l} className="border-b border-background/15 py-5 pr-6 lg:border-b-0">
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-3xl font-semibold tabular-nums sm:text-4xl">{v}</dd>
                <dd className="mt-2 text-sm leading-snug text-background/75">{l}</dd>
                <dd className="mt-1 text-xs text-meter">{src}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#explorer" className="inline-flex items-center rounded-md bg-background px-5 py-2.5 text-sm font-medium text-ink hover:bg-background/90">
              Explore by state
            </a>
            <a href="#state-grid" className="inline-flex items-center rounded-md border border-background/40 px-5 py-2.5 text-sm font-medium text-background hover:bg-background/10">
              State-grid plants
            </a>
            <DownloadButton slug="ists-developer-pipeline" label="the full list (Excel)" tone="dark" />
          </div>
        </div>
      </section>

      {/* Explorer */}
      <section id="explorer" className="scroll-mt-16 border-b border-ink/10">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
          <div className="max-w-3xl">
            <Audience who={["developers", "owners"]} className="mb-5" />
            <p className="text-sm font-medium text-primary">List 1 of 2: inter-state grid (ISTS)</p>
            <h2 className="mt-2 text-4xl font-medium sm:text-5xl">ISTS plants, state by state.</h2>
            <p className="mt-3 text-muted-foreground">
              These plants connect to the inter-state grid run by CTUIL, so their power can be sold to a buyer in any state. Plants on a
              state&rsquo;s own grid are in the second list below. Pick a state to see who is building there, how much, and when each plant expects to connect. Rajasthan and Gujarat
              carry most of it; a business in Haryana or Delhi buying green power at scale will usually be buying from one of them.
            </p>
          </div>
          <div className="mt-10">
            <StateExplorer states={states} today={TODAY_ISO} />
          </div>
          <p className="mt-8 max-w-3xl text-xs leading-relaxed text-muted-foreground">
            Source: <a href={ISTS_SOURCE.url} target="_blank" rel="noopener noreferrer" className="underline">{ISTS_SOURCE.name}</a>, read in
            full ({t.plants} rows after removing exact duplicates) on {fmt(ISTS_SOURCE.read)}. Developer names are as CTUIL publishes them; one
            group can appear under several project companies. CTUIL does not publish whether a plant already has a buyer, so this list shows
            who is building, not who is selling. We ask developers directly, and only name a plant as available with their written consent.
          </p>
        </div>
      </section>

      {/* State grid */}
      <section id="state-grid" className="scroll-mt-16 border-b border-ink/10 bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
          <div className="max-w-3xl">
            <Audience who={["developers", "owners"]} className="mb-5" />
            <p className="text-sm font-medium text-primary">List 2 of 2: state grid (intra-state)</p>
            <h2 className="mt-2 text-4xl font-medium sm:text-5xl">Plants on the state&rsquo;s own grid.</h2>
            <p className="mt-3 text-muted-foreground">
              Solar parks connected to the state transmission company (HVPNL in Haryana, UPPTCL in UP) never appear in CTUIL&rsquo;s list.
              Most of Haryana&rsquo;s open access and captive parks are here, in Sirsa, Bhiwani, Hisar and Rewari. No state publishes one
              list of them, so we read every regulator order that names a plant.
            </p>
          </div>
          <div className="mt-10">
            <StateGridExplorer />
          </div>
          <p className="mt-8 max-w-3xl text-xs leading-relaxed text-muted-foreground">
            Sources: HERC orders from 1 Jan 2025 to 14 Dec 2026, UPERC orders from Apr to Dec 2026, and KREDL&rsquo;s October 2026 progress
            sheet, each linked on its row. A plant appears only if an order or agency sheet names it, so this list is a floor, not a census:
            many state-grid plants never go before a regulator. Status is what the order recorded on its date. Single-farmer KUSUM plants
            are counted, not named. Building on a state grid and not listed? Send us the order or approval and we will add it, with your consent.
          </p>
        </div>
      </section>

      {/* What it means */}
      <section className="bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 pt-20 sm:px-6"><h2 className="text-4xl font-medium sm:text-5xl">What to do with this data.</h2></div>
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 pb-20 pt-10 sm:px-6 lg:grid-cols-3">
          {[
            {
              who: "owners" as Who,
              h: "Buying power for a plant or campus",
              p: "MNRE counted 43,942 MW awarded in central auctions with no buyer agreement signed. That is leverage for a buyer who knows the market. We shortlist developers in the right states, compare offers and run the PPA.",
              href: "/ppa/",
              cta: "How a PPA deal works",
            },
            {
              who: "developers" as Who,
              h: "Developing or selling a plant",
              p: "Capacity without a buyer is costly to carry. We bring business buyers from across India, with their real load profiles and bills.",
              href: "/green-power/sell/",
              cta: "Find buyers for your power",
            },
            {
              who: "managers" as Who,
              h: "Just want a lower bill",
              p: "Most businesses save first on the bill they already pay: contract demand, power factor, time-of-day and category errors. Our audit is free.",
              href: "/contact/",
              cta: "Get a free bill audit",
            },
          ].map((c) => (
            <div key={c.h} className="flex flex-col rounded-md bg-background p-6">
              <Audience who={c.who} className="mb-4" />
              <h3 className="text-2xl font-medium">{c.h}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.p}</p>
              <Link href={c.href} className="mt-3 inline-block text-sm font-medium text-primary hover:underline">{c.cta}</Link>
            </div>
          ))}
        </div>
      </section>

      {/* Downloads */}
      <section id="downloads" className="scroll-mt-16">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
          <Audience who={["managers", "developers"]} className="mb-5" />
          <h2 className="text-4xl font-medium sm:text-5xl">Download the data.</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Four Excel files, each with its source and date on the first rows. Confirm your email once and all four unlock in this browser.
          </p>
          <ul className="mt-8 border-t-2 border-ink">
            {DATASETS.map((d) => (
              <li key={d.slug} className="grid gap-4 border-b border-ink/10 py-6 md:grid-cols-[1fr_auto] md:items-center">
                <div>
                  <h3 className="text-lg font-semibold">{d.title}</h3>
                  <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{d.blurb}</p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    <span className="tabular-nums">{d.rows.toLocaleString("en-IN")}</span> rows · checked {fmt(d.asOf)} · source:{" "}
                    <a href={d.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">{d.source}</a>
                  </p>
                </div>
                <DownloadButton slug={d.slug} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Access form */}
      <section id="get-access" className="scroll-mt-16 border-t border-ink/10 bg-white">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-4xl font-medium">Unlock the Excel files.</h2>
            <p className="mt-3 text-muted-foreground">
              Tell us who you are and confirm your email. We read every request: if your company could save on power or needs supply, a
              person from Deft Power may call you once. No list selling, no newsletters you didn&rsquo;t ask for.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="border-l-2 border-primary pl-3">Plant-level rows with grid substation and CTUIL application ID</li>
              <li className="border-l-2 border-primary pl-3">Every tariff row tied to the page of the regulator&rsquo;s order</li>
              <li className="border-l-2 border-primary pl-3">Source and date printed on each sheet, ready to cite</li>
            </ul>
            <a
              href={whatsappLink("Hi Deft Power Solutions, I have a question about your power market data.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              <MessageCircle className="h-4 w-4" /> Rather talk? WhatsApp us
            </a>
          </div>
          <DataAccessForm datasets={DATASETS.map((d) => ({ slug: d.slug, title: d.title }))} />
        </div>
      </section>

      {/* Context + subscribe */}
      <section className="border-t border-ink/10">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-medium">Already built: {gw(INDIA_TOTAL.totalRE)} GW</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              India&rsquo;s installed renewable capacity as on {fmt(CAPACITY_AS_ON)}, including large hydro, from{" "}
              <a href={CAPACITY_SOURCE.url} target="_blank" rel="noopener noreferrer" className="underline">MNRE</a>. Solar is{" "}
              {gw(INDIA_TOTAL.solarTotal)} GW and wind {gw(INDIA_TOTAL.wind)} GW.{" "}
              <Link href="/green-power/supply-tracker/" className="text-primary hover:underline">See every state</Link>.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              How we build and check these numbers, what we leave out, and how we are paid:{" "}
              <Link href="/green-power/methodology/" className="text-primary hover:underline">methodology</Link>.
            </p>
          </div>
          <Newsletter source="data-page" />
        </div>
      </section>
    </PublicShell>
  );
}
