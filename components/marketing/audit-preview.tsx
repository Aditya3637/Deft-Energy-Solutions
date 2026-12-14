import { CheckCircle2, FileText } from "lucide-react";

import { CountUp } from "@/components/marketing/reveal";
import { fullDiagnose } from "@/lib/diagnosis";
import { formatRupeesCompact } from "@/lib/format";
import { SAMPLE_FIELDS } from "@/lib/mock/bill";

/**
 * What a client actually receives: the real audit engine run on the sample
 * bill at build time, so the card always matches /analyze's sample report.
 */
export function AuditPreview() {
  const diag = fullDiagnose(SAMPLE_FIELDS);
  const items = diag.recoverable
    .filter((r) => (r.annualINR ?? 0) > 0)
    .sort((a, b) => (b.annualINR ?? 0) - (a.annualINR ?? 0))
    .slice(0, 3);

  return (
    <div className="relative">
      <div aria-hidden className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/20 via-primary/5 to-transparent blur-2xl" />
      <div className="relative rounded-md border border-ink/15 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b px-5 py-3">
          <div className="flex items-center gap-2 text-sm font-medium">
            <FileText className="h-4 w-4 text-primary" /> Bill audit
          </div>
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-medium text-amber-900 dark:bg-amber-950 dark:text-amber-200">
            Sample report
          </span>
        </div>
        <div className="px-5 py-5">
          <div className="text-xs text-muted-foreground">Illustrative HT factory · one month&rsquo;s bill</div>
          <div className="mt-3 text-sm text-muted-foreground">Overpaying, per year</div>
          <div className="text-4xl font-semibold tracking-tight text-primary">
            <CountUp value={diag.recoverableINR} format="lakh" />
          </div>
          <ul className="mt-5 space-y-3">
            {items.map((r) => (
              <li key={r.check.id} className="flex items-start justify-between gap-4 rounded-lg bg-muted/50 px-3 py-2.5">
                <div className="min-w-0">
                  <div className="text-sm font-medium">{r.check.name}</div>
                  {r.note && <div className="truncate text-xs text-muted-foreground">{r.note}</div>}
                </div>
                <div className="shrink-0 text-sm font-semibold">{formatRupeesCompact(r.annualINR ?? 0)}</div>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-center gap-2 border-t pt-4 text-xs text-muted-foreground">
            <CheckCircle2 className="h-4 w-4 text-primary" />
            {diag.counts.total} checks run · each finding priced in rupees · checked by hand before it reaches you
          </div>
        </div>
      </div>
    </div>
  );
}
