"use client";

import * as React from "react";
import { MessageCircle } from "lucide-react";

import { DownloadButton } from "@/components/data/download-button";
import { whatsappLink } from "@/lib/contact";
import type { StateSummary } from "@/lib/ists-summary";

const gw = (mw: number) => (mw / 1000).toLocaleString("en-IN", { maximumFractionDigits: 1, minimumFractionDigits: mw < 10000 ? 1 : 0 });
const mwFmt = (mw: number) => Math.round(mw).toLocaleString("en-IN");
const month = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { month: "short", year: "numeric" });

/** State list with magnitude bars on the left, the selected state's developers on the right. */
export function StateExplorer({ states, today }: { states: StateSummary[]; today: string }) {
  const [sel, setSel] = React.useState(states[0].state);
  const [all, setAll] = React.useState(false);
  const s = states.find((x) => x.state === sel)!;
  const max = Math.max(...states.map((x) => x.mw));
  const shown = all ? s.top : s.top.slice(0, 12);

  return (
    <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
      <div role="tablist" aria-label="States" className="flex flex-col self-start lg:sticky lg:top-20">
        {states.map((x) => {
          const active = x.state === sel;
          return (
            <button
              key={x.state}
              role="tab"
              aria-selected={active}
              onClick={() => { setSel(x.state); setAll(false); }}
              title={`${x.state}: ${mwFmt(x.mw)} MW across ${x.plants} grid connections`}
              className={
                "group border-b border-ink/10 px-3 py-3 text-left transition-colors first:border-t " +
                (active ? "bg-ink text-background" : "hover:bg-white")
              }
            >
              <span className="flex items-baseline justify-between gap-3">
                <span className="font-medium">{x.state}</span>
                <span className={"tabular-nums text-sm " + (active ? "text-background/80" : "text-muted-foreground")}>{gw(x.mw)} GW</span>
              </span>
              <span className={"mt-2 block h-1.5 rounded-full " + (active ? "bg-background/15" : "bg-ink/5")}>
                <span
                  className={"block h-1.5 rounded-full " + (active ? "bg-meter" : "bg-primary/70 group-hover:bg-primary")}
                  style={{ width: `${Math.max(2, (x.mw / max) * 100)}%` }}
                />
              </span>
            </button>
          );
        })}
      </div>

      <div className="min-w-0" role="tabpanel" aria-label={s.state}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h3 className="text-3xl font-semibold tracking-tight">{s.state}</h3>
          <a
            href={whatsappLink(`Hi Deft Power Solutions, I'm interested in power from plants in ${s.state}. Our company: `)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            <MessageCircle className="h-4 w-4" /> Ask us about power from {s.state}
          </a>
        </div>

        <dl className="mt-5 grid grid-cols-2 border-t-2 border-ink sm:grid-cols-4">
          {[
            [`${gw(s.mw)} GW`, "waiting for an ISTS connection"],
            [String(s.plants), "grid connections listed"],
            [String(s.developers), "developers"],
            [`${gw(s.overdueMw)} GW`, `past CTUIL's expected date as on ${month(today)}`],
          ].map(([v, l]) => (
            <div key={l} className="border-b border-ink/10 py-4 pr-4">
              <dt className="sr-only">{l}</dt>
              <dd className="font-display text-2xl font-semibold tabular-nums">{v}</dd>
              <dd className="mt-1 text-xs leading-snug text-muted-foreground">{l}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-5 grid gap-6 sm:grid-cols-2">
          <div>
            <p className="text-sm font-medium">By technology</p>
            <ul className="mt-2 space-y-2">
              {s.byType.map((t) => (
                <li key={t.type} className="text-sm" title={`${t.type}: ${mwFmt(t.mw)} MW`}>
                  <span className="flex justify-between"><span>{t.type}</span><span className="tabular-nums text-muted-foreground">{mwFmt(t.mw)} MW</span></span>
                  <span className="mt-1 block h-1 rounded-full bg-ink/5"><span className="block h-1 rounded-full bg-primary" style={{ width: `${Math.max(1.5, (t.mw / s.mw) * 100)}%` }} /></span>
                </li>
              ))}
            </ul>
          </div>
          <div className="text-sm">
            <p className="font-medium">Context</p>
            {s.installedRE !== null && (
              <p className="mt-2 text-muted-foreground">
                Already installed in {s.state}: <span className="font-medium text-foreground tabular-nums">{gw(s.installedRE)} GW</span> of renewable capacity (MNRE, 31 Oct 2026).
              </p>
            )}
            <p className="mt-2 text-muted-foreground">
              Connects at {s.substations.length} grid substation{s.substations.length === 1 ? "" : "s"}, including {s.substations.slice(0, 4).join(", ")}
              {s.substations.length > 4 ? " and others" : ""}.
            </p>
          </div>
        </div>

        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[40rem] text-sm">
            <caption className="mb-2 text-left text-sm font-medium">Developers in {s.state}, by capacity</caption>
            <thead>
              <tr className="border-b-2 border-ink text-left">
                <th className="py-2 pr-3 font-medium">Developer (as CTUIL lists it)</th>
                <th className="py-2 pr-3 text-right font-medium">Connections</th>
                <th className="py-2 pr-3 text-right font-medium">MW</th>
                <th className="py-2 pr-3 font-medium">Technology</th>
                <th className="py-2 font-medium">Expected to connect</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((d) => (
                <tr key={d.name} className="border-b border-ink/10 align-top">
                  <td className="max-w-[18rem] py-2.5 pr-3 font-medium">{d.name}</td>
                  <td className="py-2.5 pr-3 text-right tabular-nums">{d.plants}</td>
                  <td className="py-2.5 pr-3 text-right tabular-nums">{mwFmt(d.mw)}</td>
                  <td className="py-2.5 pr-3 text-muted-foreground">{d.types.join(", ")}</td>
                  <td className="whitespace-nowrap py-2.5 tabular-nums text-muted-foreground">
                    {d.firstDate === d.lastDate ? month(d.firstDate) : `${month(d.firstDate)} – ${month(d.lastDate)}`}
                    {d.overdue > 0 && <span className="ml-1.5 block w-fit sm:inline whitespace-nowrap rounded-sm bg-meter/20 px-1.5 py-0.5 text-[11px] text-ink">{d.overdue} past date</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          {s.top.length > 12 ? (
            <button onClick={() => setAll(!all)} className="text-sm font-medium text-primary hover:underline">
              {all ? "Show the top 12" : `Show all ${s.top.length} developers`}
            </button>
          ) : <span />}
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">Plant by plant, with substations and CTUIL IDs</span>
            <DownloadButton slug="ists-developer-pipeline" />
          </div>
        </div>
      </div>
    </div>
  );
}
