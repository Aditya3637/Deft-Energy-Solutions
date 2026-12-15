import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SAMPLES, type SampleKey } from "@/lib/mock/bill";
import { fullDiagnose } from "@/lib/diagnosis";
import { formatRupeesCompact } from "@/lib/format";

/**
 * Home-page strip: what an audit actually returns, on two illustrative bills
 * (Haryana DHBVN and Maharashtra MSEDCL). Figures are computed at build time by
 * the same engine that runs on /analyze, so the strip can never drift from the
 * sample report it links to.
 */
export function SampleAuditStrip() {
  const cards = (["haryana", "maharashtra"] as SampleKey[]).map((k) => {
    const d = fullDiagnose(SAMPLES[k].fields);
    return { k, s: SAMPLES[k], total: d.recoverableINR, top: d.recoverable.slice(0, 3) };
  });
  return (
    <section id="sample" className="scroll-mt-16 border-b border-ink/10 bg-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">What an audit finds</h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Two sample audits on illustrative factory bills. The plants are made up; the tariff rates are the real
            FY 2026-27 ones. Your report looks like this, for your bill, in your state.
          </p>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {cards.map(({ k, s, total, top }) => (
            <div key={k} className="flex flex-col rounded-md border border-ink/15 p-6">
              <div className="text-xs font-medium text-muted-foreground">
                Sample · {s.label} · {s.discom} · HT industrial
              </div>
              <div className="mt-2 font-display text-4xl font-semibold tabular-nums">
                {formatRupeesCompact(total)}
                <span className="text-base font-normal text-muted-foreground"> a year recoverable</span>
              </div>
              <ul className="mt-4 flex-1 divide-y divide-ink/10 border-t border-ink/10 text-sm">
                {top.map((r) => (
                  <li key={r.check.id} className="flex items-baseline justify-between gap-4 py-2.5">
                    <span>{r.check.name}</span>
                    <span className="shrink-0 font-medium tabular-nums">{formatRupeesCompact(r.annualINR ?? 0)}/yr</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/analyze/?sample=${k}`}
                className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                Open the full {s.label} sample audit <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Figures are estimates from one month&rsquo;s bill. A real audit confirms them with 12 months of bills before
          anything changes.
        </p>
      </div>
    </section>
  );
}
