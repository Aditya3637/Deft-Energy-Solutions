import Link from "next/link";
import { Download } from "lucide-react";

import { PublicShell } from "@/components/layout/public-shell";
import { CAPACITY_AS_ON, CAPACITY_BY_STATE, CAPACITY_CHECKED, CAPACITY_SOURCE, INDIA_TOTAL, NATIONAL_FACTS } from "@/lib/re-capacity";

const BASE = "https://deftpowersolutions.com";
const CSV = "/data/india-renewable-capacity-by-state.csv";
const HR = CAPACITY_BY_STATE.find((r) => r.state === "Haryana")!;
const FOCUS = new Set(["Haryana", "Maharashtra", "Uttar Pradesh", "Rajasthan", "Delhi"]);

const mw = (n: number) => (n ? Math.round(n).toLocaleString("en-IN") : "–");
const gw = (n: number) => (n / 1000).toLocaleString("en-IN", { maximumFractionDigits: 1 });
const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export const metadata = {
  alternates: { canonical: "/green-power/supply-tracker/" },
  title: "Green power supply tracker: renewable capacity by state",
  description: `Installed solar (ground-mounted and rooftop), wind and total renewable capacity in every Indian state as on ${fmt(CAPACITY_AS_ON)}, from MNRE. Free CSV download.`,
};

export default function SupplyTrackerPage() {
  const cite = `Deft Power Solutions, "Green power supply tracker: renewable capacity by state" (MNRE data as on ${fmt(CAPACITY_AS_ON)}), ${BASE}/green-power/supply-tracker/ (checked ${fmt(CAPACITY_CHECKED)}).`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Installed renewable energy capacity by Indian state",
    description: `State-wise installed solar, wind, bio-power and hydro capacity in India as on ${CAPACITY_AS_ON}, transcribed from MNRE's state-wise (location based) capacity table.`,
    url: `${BASE}/green-power/supply-tracker/`,
    creator: { "@type": "Organization", name: "Deft Power Solutions", url: BASE },
    isBasedOn: CAPACITY_SOURCE.url,
    dateModified: CAPACITY_CHECKED,
    temporalCoverage: CAPACITY_AS_ON,
    spatialCoverage: "India",
    isAccessibleForFree: true,
    distribution: [{ "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${BASE}${CSV}` }],
  };
  return (
    <PublicShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-sm font-medium text-primary">Green power</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Green power supply tracker</h1>
        <p className="mt-3 max-w-3xl text-muted-foreground">
          Where India&rsquo;s renewable plants are, state by state. Every figure is from a government source, with its date.
          Haryana itself has little large-scale capacity (about {mw(HR.ground)} MW of ground-mounted solar and no wind), so a large
          green power deal for a Haryana business will often need a plant in another state.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-4">
          {[
            ["Total renewable capacity", INDIA_TOTAL.totalRE],
            ["Solar", INDIA_TOTAL.solarTotal],
            ["of which ground-mounted", INDIA_TOTAL.ground],
            ["Wind", INDIA_TOTAL.wind],
          ].map(([l, v]) => (
            <div key={l as string} className="rounded-xl border bg-card p-4">
              <div className="text-xs text-muted-foreground">{l}</div>
              <div className="mt-1 text-2xl font-semibold tabular-nums">{gw(v as number)} GW</div>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">India, as on {fmt(CAPACITY_AS_ON)}. Includes large hydro in the total. Source: <a href={CAPACITY_SOURCE.url} className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">{CAPACITY_SOURCE.label}</a>.</p>

        {NATIONAL_FACTS.map((f) => (
          <div key={f.label} className="mt-8 rounded-xl border bg-card p-6">
            <div className="text-sm text-muted-foreground">{f.label}</div>
            <div className="mt-1 text-2xl font-semibold">{f.value} <span className="text-sm font-normal text-muted-foreground">as on {fmt(f.asOn)}</span></div>
            <p className="mt-2 text-sm text-muted-foreground">{f.note}</p>
            <p className="mt-2 text-xs"><a href={f.source.url} className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">{f.source.label}</a>. This is the latest official figure we have found; we&rsquo;ll replace it when a newer one is published.</p>
          </div>
        ))}

        <h2 className="mt-12 text-xl font-semibold">Installed capacity by state (MW)</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left">
              <tr>
                {["State", "Ground-mounted solar", "Rooftop solar", "All solar", "Wind", "Total renewable (incl. hydro)"].map((h, i) => (
                  <th key={h} className={"px-3 py-2 font-medium" + (i ? " text-right" : "")}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CAPACITY_BY_STATE.map((r) => (
                <tr key={r.state} className={"border-t" + (FOCUS.has(r.state) ? " bg-primary/5 font-medium" : "")}>
                  <td className="px-3 py-1.5">{r.state}</td>
                  <td className="px-3 py-1.5 text-right tabular-nums">{mw(r.ground)}</td>
                  <td className="px-3 py-1.5 text-right tabular-nums">{mw(r.rooftop)}</td>
                  <td className="px-3 py-1.5 text-right tabular-nums">{mw(r.solarTotal)}</td>
                  <td className="px-3 py-1.5 text-right tabular-nums">{mw(r.wind)}</td>
                  <td className="px-3 py-1.5 text-right tabular-nums">{mw(r.totalRE)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          &ldquo;All solar&rdquo; also includes the solar part of wind-solar hybrids and off-grid / PM-KUSUM (B) solar; the CSV has every column. Rounded to the nearest MW.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border bg-card p-6">
            <h2 className="font-semibold">Download and cite</h2>
            <Link href={CSV} prefetch={false} className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
              <Download className="h-4 w-4" /> Renewable capacity by state (CSV)
            </Link>
            <p className="mt-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">Cite this</p>
            <p className="mt-1 select-all rounded-md bg-muted px-3 py-2 font-mono text-xs leading-relaxed">{cite}</p>
            <p className="mt-3 text-xs text-muted-foreground">Free to use with credit. <Link href="/green-power/methodology/" className="text-primary hover:underline">How we build this</Link>.</p>
          </div>
          <div className="rounded-xl border bg-card p-6">
            <h2 className="font-semibold">Buying power for a business?</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Capacity on a map doesn&rsquo;t tell you what it costs at your gate. That depends on your tariff, your voltage and the deal structure.
            </p>
            <Link href="/green-power/buy/?src=gp-tracker" className="mt-3 inline-block text-sm font-medium text-primary hover:underline">Check your tariff and send your bill →</Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
