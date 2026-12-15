import Link from "next/link";
import { DownloadButton } from "@/components/data/download-button";

import { PublicShell } from "@/components/layout/public-shell";
import { Audience, PageHero } from "@/components/site/kit";
import { InView } from "@/components/home/in-view";
import { CAPACITY_AS_ON, CAPACITY_BY_STATE, CAPACITY_CHECKED, CAPACITY_SOURCE, INDIA_TOTAL, NATIONAL_FACTS } from "@/lib/re-capacity";

const BASE = "https://deftpowersolutions.com";
const HR = CAPACITY_BY_STATE.find((r) => r.state === "Haryana")!;
const FOCUS = new Set(["Haryana", "Maharashtra", "Uttar Pradesh", "Rajasthan", "Delhi"]);

const mw = (n: number) => (n ? Math.round(n).toLocaleString("en-IN") : "–");
const gw = (n: number) => (n / 1000).toLocaleString("en-IN", { maximumFractionDigits: 1 });
const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export const metadata = {
  alternates: { canonical: "/green-power/supply-tracker/" },
  title: "Green power supply tracker: renewable capacity by state",
  description: `Installed solar (ground-mounted and rooftop), wind and total renewable capacity in every Indian state as on ${fmt(CAPACITY_AS_ON)}, from MNRE. Excel download.`,
};

function TopStates() {
  const top = [...CAPACITY_BY_STATE].sort((a, b) => b.totalRE - a.totalRE).slice(0, 8);
  const max = top[0].totalRE;
  return (
    <InView as="figure" className="rounded-md border border-white/15 bg-white/[0.05] p-6">
      <figcaption className="mb-4 flex justify-between text-xs text-white/60"><span>Top states by installed renewable capacity</span><span>GW</span></figcaption>
      <ul className="space-y-3">
        {top.map((r, i) => (
          <li key={r.state} className="grid grid-cols-[7.5rem_1fr_3rem] items-center gap-3 text-sm">
            <span className="truncate text-white/80">{r.state}</span>
            <span className="h-3.5 bg-white/10"><span className="grow-x block h-full rounded-r-[4px] bg-[hsl(199_65%_55%)]" style={{ width: `${(r.totalRE / max) * 100}%`, transitionDelay: `${i * 70}ms` }} /></span>
            <span className="text-right font-medium tabular-nums">{gw(r.totalRE)}</span>
          </li>
        ))}
      </ul>
    </InView>
  );
}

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
    isAccessibleForFree: false,
  };
  return (
    <PublicShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        who={["developers", "owners"]}
        title="Where India's renewable plants are, state by state."
        intro={`Every figure is from a government source, with its date. Haryana itself has little large-scale capacity (about ${mw(HR.ground)} MW of ground-mounted solar and no wind), so a large green power deal for a Haryana business will often need a plant in another state.`}
        visual={<TopStates />}
      >
        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-md bg-white/15 sm:grid-cols-4">
          {[
            ["Total renewable", INDIA_TOTAL.totalRE],
            ["Solar", INDIA_TOTAL.solarTotal],
            ["Ground-mounted solar", INDIA_TOTAL.ground],
            ["Wind", INDIA_TOTAL.wind],
          ].map(([l, v]) => (
            <div key={l as string} className="bg-ink/80 p-4">
              <dt className="text-xs text-white/60">{l}</dt>
              <dd className="mt-1 font-display text-2xl tabular-nums">{gw(v as number)} GW</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-xs text-white/55">India, as on {fmt(CAPACITY_AS_ON)}. Includes large hydro in the total. Source: <a href={CAPACITY_SOURCE.url} className="underline underline-offset-2" target="_blank" rel="noopener noreferrer">{CAPACITY_SOURCE.label}</a>.</p>
      </PageHero>
      <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        {NATIONAL_FACTS.map((f) => (
          <div key={f.label} className="mt-8 rounded-md border border-ink/15 bg-white p-6">
            <div className="text-sm text-muted-foreground">{f.label}</div>
            <div className="mt-1 text-2xl font-semibold">{f.value} <span className="text-sm font-normal text-muted-foreground">as on {fmt(f.asOn)}</span></div>
            <p className="mt-2 text-sm text-muted-foreground">{f.note}</p>
            <p className="mt-2 text-xs"><a href={f.source.url} className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">{f.source.label}</a>. This is the latest official figure we have found; we&rsquo;ll replace it when a newer one is published.</p>
          </div>
        ))}

        <Audience who={["developers", "managers"]} className="mb-4 mt-16" />
        <h2 className="text-4xl font-medium sm:text-5xl">Installed capacity by state.</h2>
        <p className="mt-3 text-muted-foreground">In MW. Highlighted rows are the states we track tariffs for.</p>
        <div className="mt-4 overflow-x-auto rounded-md border border-ink/15">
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
          &ldquo;All solar&rdquo; also includes the solar part of wind-solar hybrids and off-grid / PM-KUSUM (B) solar; the Excel file has every column. Rounded to the nearest MW.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-md border border-ink/15 bg-white p-6">
            <h2 className="font-semibold">Download and cite</h2>
            <div className="mt-3"><DownloadButton slug="renewable-capacity-by-state" /></div>
            <p className="mt-3 text-xs font-medium text-muted-foreground">Cite this</p>
            <p className="mt-1 select-all rounded-md bg-muted px-3 py-2 font-mono text-xs leading-relaxed">{cite}</p>
            <p className="mt-3 text-xs text-muted-foreground">Please credit Deft Power Solutions. <Link href="/green-power/methodology/" className="text-primary hover:underline">How we build this</Link>.</p>
          </div>
          <div className="rounded-md border border-ink/15 bg-white p-6">
            <h2 className="font-semibold">Buying power for a business?</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Capacity on a map doesn&rsquo;t tell you what it costs at your gate. That depends on your tariff, your voltage and the deal structure.
            </p>
            <Link href="/green-power/buy/?src=gp-tracker" className="mt-3 inline-block text-sm font-medium text-primary hover:underline">Check your tariff and send your bill</Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
