import Link from "next/link";

import { ISTS_SOURCE } from "@/lib/ists-pipeline";
import { istsByState, istsTotals } from "@/lib/ists-summary";
import { UPDATES } from "@/lib/updates";

const gw = (mw: number) => (mw / 1000).toLocaleString("en-IN", { maximumFractionDigits: 1 });
const day = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

/** Homepage: the data desk in one screen. Server-rendered; the plant rows never reach the browser. */
export function MarketSnapshot() {
  const states = istsByState().slice(0, 6);
  const t = istsTotals();
  const max = states[0].mw;
  const latest = UPDATES.slice(0, 4);
  return (
    <section id="market" className="scroll-mt-16 border-b border-ink/10 bg-white">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <p className="text-sm text-muted-foreground">From our data desk · {day(ISTS_SOURCE.read)}</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            {Math.round(t.mw / 1000)} GW of clean power is being built. We know who is building it.
          </h2>
          <p className="mt-3 max-w-xl text-muted-foreground">
            {t.developers} developers, {t.plants} grid connections, read line by line from the grid operator&rsquo;s list. When you
            are ready to buy green power, we already know which plants can reach you.
          </p>
          <figure className="mt-8">
            <figcaption className="mb-3 flex justify-between text-xs text-muted-foreground">
              <span>Renewable and storage capacity waiting for an ISTS connection</span><span>GW</span>
            </figcaption>
            <ul className="space-y-2.5">
              {states.map((s) => (
                <li key={s.state} className="grid grid-cols-[8.5rem_1fr_3.5rem] items-center gap-3 text-sm" title={`${s.state}: ${s.developers} developers, ${s.plants} connections`}>
                  <span className="truncate">{s.state}</span>
                  <span className="h-3 rounded-r-[4px] bg-primary" style={{ width: `${Math.max(2, (s.mw / max) * 100)}%` }} />
                  <span className="text-right font-medium tabular-nums">{gw(s.mw)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted-foreground">Source: CTUIL connectivity list, read in full {day(ISTS_SOURCE.read)}.</p>
          </figure>
          <Link href="/data/" className="mt-6 inline-flex items-center rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-background hover:bg-ink/90">
            See every developer, state by state
          </Link>
        </div>
        <div className="lg:border-l lg:border-ink/10 lg:pl-12">
          <h3 className="text-lg font-semibold">What changed for business power bills</h3>
          <ul className="mt-4 border-t-2 border-ink">
            {latest.map((u) => (
              <li key={u.id} className="border-b border-ink/10 py-4">
                <p className="text-xs tabular-nums text-muted-foreground">{day(u.date)} · {u.state}</p>
                <Link href={`/updates/${u.date.slice(0, 7)}/#${u.id}`} className="mt-1 block font-medium leading-snug hover:text-primary">
                  {u.title}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/updates/" className="mt-4 inline-block text-sm font-medium text-primary hover:underline">The full Power Cost Tracker</Link>
        </div>
      </div>
    </section>
  );
}
