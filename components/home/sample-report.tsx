"use client";

import * as React from "react";
import Link from "next/link";

import { Audience } from "@/components/site/kit";

export type ReportData = {
  key: string;
  state: string;
  discom: string;
  company: string;
  monthlyBill: number;
  recoverable: number;
  opportunity: number;
  findings: { name: string; inr: number; note?: string }[];
};

const lakh = (n: number) => `₹${(n / 1e5).toLocaleString("en-IN", { maximumFractionDigits: 1 })} lakh`;
const crore = (n: number) => (n >= 1e7 ? `₹${(n / 1e7).toLocaleString("en-IN", { maximumFractionDigits: 2 })} crore` : lakh(n));

/** Home chapter: the sample audit as a page of the report, switchable by state. Figures come from the diagnosis engine at build time. */
export function SampleReport({ reports }: { reports: ReportData[] }) {
  const [i, setI] = React.useState(0);
  const [seen, setSeen] = React.useState(false);
  const [on, setOn] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  const r = reports[i];
  const max = Math.max(...r.findings.map((f) => f.inr));
  const annual = r.monthlyBill * 12;
  const share = r.recoverable / annual;

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  React.useEffect(() => {
    if (!seen) return;
    setOn(false);
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setOn(true)));
    return () => cancelAnimationFrame(id);
  }, [seen, i]);

  return (
    <div ref={ref} className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
      <div>
        <Audience who={["owners", "managers"]} className="mb-5" />
        <h2 className="text-4xl font-medium sm:text-5xl">This is what you get back.</h2>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
          A written audit of one month&rsquo;s bill: every overcharge in rupees, the clause of the tariff order behind it, and what to do first.
          Here it is on two sample factories. The plants are made up; the rates are the real FY 2026-27 ones.
        </p>
        <div role="tablist" aria-label="Sample audit state" className="mt-8 inline-flex rounded-md border border-ink/15 bg-white p-1">
          {reports.map((x, k) => (
            <button
              key={x.key}
              role="tab"
              aria-selected={k === i}
              onClick={() => setI(k)}
              className={"rounded px-4 py-2 text-sm font-medium transition-colors " + (k === i ? "bg-ink text-white" : "text-muted-foreground hover:text-foreground")}
            >
              {x.state}
            </button>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
          <Link href={`/analyze/?sample=${r.key}`} className="text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">
            Open the full {r.state} audit
          </Link>
          <a href="#audit" className="text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">Get one for your bill, free</a>
        </div>
      </div>

      <article
        data-inview={on ? "true" : "false"}
        className="relative rounded-sm border border-ink/10 bg-white p-6 shadow-[0_1px_0_hsl(var(--ink)/0.04),0_40px_80px_-40px_hsl(var(--ink)/0.45)] sm:p-9"
        aria-label={`Sample audit report, ${r.state}`}
      >
        <header className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-ink pb-3">
          <span className="font-display text-lg font-medium">Bill audit report</span>
          <span className="text-xs text-muted-foreground">{r.company}, {r.discom} (sample)</span>
        </header>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <p className="text-sm text-muted-foreground">Recoverable now</p>
            <p className="mt-1 font-display text-4xl font-medium tabular-nums">{lakh(r.recoverable)}</p>
            <p className="text-sm text-muted-foreground">a year, without changing supplier</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Share of the annual bill</p>
            <p className="mt-1 font-display text-4xl font-medium tabular-nums">{(share * 100).toFixed(1)}%</p>
            <p className="text-sm text-muted-foreground">of {crore(annual)} a year</p>
          </div>
        </div>

        <div className="mt-5 h-3 w-full overflow-hidden rounded-[3px] bg-ink/10" aria-hidden>
          <div className="grow-x h-full bg-meter" style={{ width: `${Math.max(2, share * 100)}%` }} />
        </div>

        <h3 className="mt-8 text-sm font-semibold">Findings, largest first</h3>
        <ul className="mt-3 space-y-4">
          {r.findings.map((f, k) => (
            <li key={f.name}>
              <div className="flex items-baseline justify-between gap-4 text-sm">
                <span>{f.name}</span>
                <span className="shrink-0 font-medium tabular-nums">{lakh(f.inr)}/yr</span>
              </div>
              <div className="mt-1.5 h-2 bg-muted">
                <div className="grow-x h-full rounded-r-[3px] bg-ink" style={{ width: `${(f.inr / max) * 100}%`, transitionDelay: `${150 + k * 120}ms` }} />
              </div>
            </li>
          ))}
        </ul>

        {r.opportunity > 0 && (
          <p className="mt-7 border-t border-dashed border-ink/20 pt-4 text-sm text-muted-foreground">
            Bigger move, priced separately: open access could cut up to {lakh(r.opportunity)} a year more.
          </p>
        )}
        <p className="mt-4 text-xs text-muted-foreground">Estimates from one month&rsquo;s bill. A real audit confirms them against 12 months before anything changes.</p>
      </article>
    </div>
  );
}
