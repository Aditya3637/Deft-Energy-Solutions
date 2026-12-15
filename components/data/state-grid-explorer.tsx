"use client";

import * as React from "react";
import { MessageCircle } from "lucide-react";

import { DownloadButton } from "@/components/data/download-button";
import { whatsappLink } from "@/lib/contact";
import {
  KARNATAKA_INSTS,
  STATE_GRID_PLANTS,
  STATE_GRID_SCHEMES,
  sourceById,
  type Route,
} from "@/lib/state-grid-plants";

const mwFmt = (mw: number) => Math.round(mw).toLocaleString("en-IN");
const date = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

const TABS = ["Haryana", "Uttar Pradesh", "Karnataka"] as const;
type Tab = (typeof TABS)[number];
const ROUTES: Route[] = ["Open access / captive", "Sells to the state DISCOM"];

function SourceLink({ id }: { id: string }) {
  const s = sourceById(id);
  return (
    <a href={s.url} target="_blank" rel="noopener noreferrer" title={s.title} className="whitespace-nowrap underline decoration-ink/30 hover:decoration-ink">
      {s.id.startsWith("herc") ? "HERC" : s.id.startsWith("uperc") ? "UPERC" : "KREDL"} {date(s.date)}
    </a>
  );
}

/** State-grid plants by state, grouped by who buys the power. Kept apart from the ISTS explorer. */
export function StateGridExplorer() {
  const [tab, setTab] = React.useState<Tab>("Haryana");
  const plants = STATE_GRID_PLANTS.filter((p) => p.state === tab);
  const schemes = STATE_GRID_SCHEMES.filter((s) => s.state === tab);
  const total = plants.reduce((a, p) => a + p.mw, 0);

  return (
    <div>
      <div role="tablist" aria-label="States" className="flex flex-wrap border-b border-ink/15">
        {TABS.map((t) => {
          const n = STATE_GRID_PLANTS.filter((p) => p.state === t);
          const active = t === tab;
          return (
            <button
              key={t}
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t)}
              className={
                "-mb-px border-b-2 px-4 py-3 text-left text-sm transition-colors " +
                (active ? "border-ink font-medium text-ink" : "border-transparent text-muted-foreground hover:text-ink")
              }
            >
              {t}
              <span className="ml-2 tabular-nums text-xs text-muted-foreground">
                {n.length ? `${n.length} plants · ${mwFmt(n.reduce((a, p) => a + p.mw, 0))} MW` : "state totals"}
              </span>
            </button>
          );
        })}
      </div>

      {tab === "Karnataka" ? (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_18rem]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[34rem] text-sm">
              <caption className="mb-3 text-left text-muted-foreground">
                Karnataka&rsquo;s state-grid (InSTS) capacity, {KARNATAKA_INSTS.asOf}, MW
              </caption>
              <thead>
                <tr className="border-b-2 border-ink text-left">
                  <th className="py-2 pr-3 font-medium">Technology</th>
                  <th className="py-2 pr-3 text-right font-medium">Allotted</th>
                  <th className="py-2 pr-3 text-right font-medium">Commissioned</th>
                  <th className="py-2 text-right font-medium">Still to be built</th>
                </tr>
              </thead>
              <tbody>
                {KARNATAKA_INSTS.rows.map((r) => (
                  <tr key={r.type} className="border-b border-ink/10">
                    <td className="py-2.5 pr-3">{r.type}</td>
                    <td className="py-2.5 pr-3 text-right tabular-nums">{mwFmt(r.allotted)}</td>
                    <td className="py-2.5 pr-3 text-right tabular-nums">{mwFmt(r.commissioned)}</td>
                    <td className="py-2.5 text-right font-medium tabular-nums">{mwFmt(r.balance)}</td>
                  </tr>
                ))}
                <tr className="border-t-2 border-ink font-medium">
                  <td className="py-2.5 pr-3">Total</td>
                  <td className="py-2.5 pr-3 text-right tabular-nums">{mwFmt(KARNATAKA_INSTS.total.allotted)}</td>
                  <td className="py-2.5 pr-3 text-right tabular-nums">{mwFmt(KARNATAKA_INSTS.total.commissioned)}</td>
                  <td className="py-2.5 text-right tabular-nums">{mwFmt(KARNATAKA_INSTS.total.balance)}</td>
                </tr>
              </tbody>
            </table>
            <p className="mt-3 text-xs text-muted-foreground">
              Source: <SourceLink id={KARNATAKA_INSTS.source} />. KREDL publishes these totals but no plant-by-plant list for the state grid.
            </p>
          </div>
          <div className="self-start border-t-2 border-ink pt-4 text-sm leading-relaxed">
            <p className="font-display text-3xl font-semibold tabular-nums">{mwFmt(KARNATAKA_INSTS.total.balance)} MW</p>
            <p className="mt-1 text-muted-foreground">
              allotted on Karnataka&rsquo;s own grid and not yet commissioned. Building in Karnataka? Tell us your plant and we will add it, with your consent.
            </p>
            <a
              href={whatsappLink("Hi Deft Power, I am building a plant on the Karnataka state grid.")}
              className="mt-3 inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
            >
              <MessageCircle className="h-4 w-4" aria-hidden /> Add your plant
            </a>
          </div>
        </div>
      ) : (
        <div className="mt-8">
          <p className="max-w-3xl text-sm text-muted-foreground">
            {plants.length} named plants, {mwFmt(total)} MW, each read from a {tab === "Haryana" ? "HERC" : "UPERC"} order. Grouped by
            how the power is sold.
          </p>

          {ROUTES.map((route) => {
            const rows = plants.filter((p) => p.route === route).sort((a, b) => b.mw - a.mw);
            if (!rows.length) return null;
            return (
              <div key={route} className="mt-8">
                <h3 className="text-lg font-semibold">
                  {route === "Open access / captive" ? "Open access and captive plants" : "Plants selling to the state DISCOM"}
                  <span className="ml-2 text-sm font-normal tabular-nums text-muted-foreground">
                    {rows.length} · {mwFmt(rows.reduce((a, p) => a + p.mw, 0))} MW
                  </span>
                </h3>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full min-w-[46rem] text-sm">
                    <thead>
                      <tr className="border-b-2 border-ink text-left">
                        <th className="py-2 pr-3 font-medium">Developer</th>
                        <th className="py-2 pr-3 font-medium">Location</th>
                        <th className="py-2 pr-3 text-right font-medium">MW</th>
                        <th className="py-2 pr-3 font-medium">Where it stands</th>
                        <th className="py-2 font-medium">Source</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((p) => (
                        <tr key={p.developer} className="border-b border-ink/10 align-top">
                          <td className="max-w-[15rem] py-2.5 pr-3">
                            <span className="font-medium">{p.developer}</span>
                            {p.group && <span className="block text-xs text-muted-foreground">{p.group}</span>}
                            {p.type !== "Solar" && <span className="block text-xs text-muted-foreground">{p.type}</span>}
                          </td>
                          <td className="max-w-[12rem] py-2.5 pr-3 text-muted-foreground">{p.location}</td>
                          <td className="py-2.5 pr-3 text-right tabular-nums">{mwFmt(p.mw)}</td>
                          <td className="max-w-[24rem] py-2.5 pr-3 leading-snug">{p.status}</td>
                          <td className="py-2.5 text-xs text-muted-foreground"><SourceLink id={p.source} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}

          {schemes.length > 0 && (
            <div className="mt-10">
              <h3 className="text-lg font-semibold">Programmes counted, not listed</h3>
              <dl className="mt-3 grid gap-x-8 border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-3">
                {schemes.map((s) => (
                  <div key={s.name} className="border-b border-ink/10 py-4">
                    <dt className="text-sm font-medium">{s.name}</dt>
                    <dd className="mt-1 font-display text-2xl font-semibold tabular-nums">{s.mw}</dd>
                    <dd className="mt-1 text-sm leading-snug text-muted-foreground">{s.detail}</dd>
                    <dd className="mt-1 text-xs text-muted-foreground"><SourceLink id={s.source} /></dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <DownloadButton slug="state-grid-plants" label="the state-grid list (Excel)" />
            <a
              href={whatsappLink(`Hi Deft Power, I'd like to talk about state-grid power in ${tab}.`)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              <MessageCircle className="h-4 w-4" aria-hidden /> Ask us about power from {tab}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
