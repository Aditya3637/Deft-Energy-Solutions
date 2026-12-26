"use client";

import { useMemo, useState } from "react";
import { MessageCircle } from "lucide-react";

import { TARIFFS, type TariffRow } from "@/lib/tariffs";
import { whatsappLink } from "@/lib/contact";

/**
 * 30-second check on the home page. Five numbers from the bill, two leaks
 * worked out with the regulator's own rates (lib/tariffs.ts):
 *  - contract demand set too high: only where the fixed charge is levied on the
 *    full contract demand (Haryana HT). Elsewhere billing demand has its own
 *    floor, so we say so instead of guessing a figure.
 *  - power factor on a kVAh bill: units billed above what a 0.99 PF would give;
 *    on Tamil Nadu's kWh bill, the penalty below 0.90 instead.
 * Deliberately conservative; the full audit reads the bill itself.
 */

type Option = { id: string; label: string; row: TariffRow };

const OPTIONS: Option[] = TARIFFS.filter(
  (r) =>
    (r.state === "Haryana" && r.category.startsWith("HT Supply (above") && ["11 kV", "33 kV", "66/132 kV"].includes(r.supply)) ||
    (r.state === "Maharashtra" && ["HT I(A) Industry", "HT II Commercial"].includes(r.category) && r.supply.startsWith("11")) ||
    (r.state === "Uttar Pradesh" && (r.category.startsWith("HV-2 Large and Heavy Power (75") || (r.category.startsWith("HV-1(a)") && r.supply === "11 kV"))) ||
    (r.state === "Tamil Nadu" && (r.category.startsWith("HT I ") || r.category.startsWith("HT III "))),
).map((row, i) => ({ id: String(i), row, label: labelFor(row) }));

function labelFor(r: TariffRow): string {
  if (r.state === "Haryana") return `Haryana: HT supply, ${r.supply}`;
  if (r.state === "Maharashtra") return r.segment === "Commercial" ? "Maharashtra: HT commercial (HT II)" : "Maharashtra: HT industry (HT I-A)";
  if (r.state === "Tamil Nadu") return r.segment === "Commercial" ? "Tamil Nadu: HT III commercial (incl. private hospitals)" : "Tamil Nadu: HT I industry and IT";
  return r.segment === "Commercial" ? "Uttar Pradesh: HV-1(a) commercial, 11 kV" : "Uttar Pradesh: HV-2 industry, up to 11 kV";
}

/** ₹ per kVA a month, read from the tariff row's fixed-charge text. */
function kvaRate(r: TariffRow): number {
  const m = r.fixedCharge.match(/₹\s*([\d,]+)\s*\/kVA/);
  return m ? Number(m[1].replace(/,/g, "")) : 0;
}
const chargedOnFullCd = (r: TariffRow) => /of contract demand/i.test(r.fixedCharge);
/** Share of contract demand billed as a minimum: Haryana HT 100% (fixed charge on
 *  the full contract demand), Tamil Nadu HT 90% (TNERC T.O. 7/2026 p. 24). null = not modelled. */
function cdFloor(r: TariffRow): number | null {
  if (chargedOnFullCd(r)) return 1;
  if (r.state === "Tamil Nadu" && r.category.startsWith("HT")) return 0.9;
  return null;
}
/** Tamil Nadu HT power factor charge, % of current consumption charges (TNERC T.O. 7/2026 p. 23):
 *  for every 0.01 below 0.90, 1% if PF is 0.85 or more, 1.5% if 0.75 to below 0.85, 2% below 0.75. */
function tnPfPct(P: number): number {
  const steps = Math.floor((0.9 - P) * 100 + 1e-6);
  if (steps <= 0) return 0;
  const rate = P >= 0.85 - 1e-9 ? 1 : P >= 0.75 - 1e-9 ? 1.5 : 2;
  return steps * rate;
}

function rupees(n: number) {
  if (n >= 1e7) return `₹${(Math.floor(n / 1e6) / 10).toLocaleString("en-IN", { maximumFractionDigits: 1 })} crore`;
  // Rounded down, never up: an estimate should not flatter itself.
  if (n >= 1e5) return `₹${(Math.floor(n / 1e4) / 10).toLocaleString("en-IN", { maximumFractionDigits: 1 })} lakh`;
  return `₹${(Math.floor(n / 100) * 100).toLocaleString("en-IN")}`;
}

const num = (s: string) => {
  const n = parseFloat(s.replace(/,/g, ""));
  return Number.isFinite(n) && n > 0 ? n : 0;
};

function Field({ id, label, hint, value, onChange, placeholder }: { id: string; label: string; hint: string; value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium">{label}</label>
      <input
        id={id}
        inputMode="decimal"
        autoComplete="off"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 h-11 w-full rounded-md border border-ink/20 bg-white px-3 tabular-nums outline-none focus-visible:border-ink focus-visible:ring-2 focus-visible:ring-primary/30"
      />
      <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}

/** state: open on that state's first tariff. stacked: one column, for narrow
 *  places like the middle of a guide. */
export function QuickCheck({ state, stacked = false }: { state?: string; stacked?: boolean } = {}) {
  const [opt, setOpt] = useState((state && OPTIONS.find((o) => o.row.state === state)?.id) || (OPTIONS[0]?.id ?? ""));
  const [cd, setCd] = useState("");
  const [md, setMd] = useState("");
  const [pf, setPf] = useState("");
  const [kwh, setKwh] = useState("");

  const row = OPTIONS.find((o) => o.id === opt)?.row;

  const result = useMemo(() => {
    if (!row) return null;
    const C = num(cd), M = num(md), K = num(kwh);
    let P = num(pf);
    if (P > 1.5) P = P / 100;
    const lines: { title: string; inr: number | null; note: string }[] = [];
    // Sanity limits for an HT bill; anything outside is a typo, not a plant.
    const problems: string[] = [];
    if (C > 100000) problems.push("contract demand above 1,00,000 kVA");
    if (M > 150000) problems.push("demand above 1,50,000 kVA");
    if (P > 0 && (P < 0.5 || P > 1)) problems.push("power factor outside 0.50 to 1.00");
    if (K > 30000000) problems.push("more than 3 crore units a month");
    if (problems.length) return { lines, total: 0, ready: true, problems };

    // Contract demand
    if (C > 0 && M > 0) {
      if (M > C) {
        lines.push({ title: "Demand went over your contract", inr: null, note: "That usually means a penalty on the excess. The audit checks how often and what it cost." });
      } else if (M < 0.85 * C) {
        const target = Math.ceil((M * 1.15) / 10) * 10;
        const f = cdFloor(row);
        const saving = f !== null && target < C ? (Math.max(M, f * C) - Math.max(M, f * target)) * kvaRate(row) * 12 : 0;
        if (f !== null && saving > 0) {
          lines.push({
            title: `Contract demand: ${C.toLocaleString("en-IN")} kVA contracted, about ${target.toLocaleString("en-IN")} would do`,
            inr: saving,
            note: f === 1
              ? `${row.state} charges ₹${kvaRate(row)}/kVA a month on the full contract demand. Target keeps 15% headroom over your highest demand.`
              : `${row.state} bills at least ${Math.round(f * 100)}% of contract demand at ₹${kvaRate(row)}/kVA a month. Target keeps 15% headroom over your highest demand.`,
          });
        } else if (target < C) {
          lines.push({
            title: "Contract demand looks higher than you use",
            inr: null,
            note: `In ${row.state} the demand charge follows billing demand, which has its own floor. The audit works out whether lowering the contract pays.`,
          });
        }
      }
    }

    // Power factor on kVAh billing
    if (K > 0 && P > 0 && P < 0.99 && row.energyUnit === "kVAh" && row.energyCharge) {
      const extra = K / P - K / 0.99;
      lines.push({
        title: `Power factor ${P.toFixed(2)}: about ${Math.round(extra).toLocaleString("en-IN")} extra units billed a month`,
        inr: extra * row.energyCharge * 12,
        note: `You are billed on kVAh at ₹${row.energyCharge}/unit. Capacitor banks that hold 0.99 remove most of it.`,
      });
    }

    // Power factor penalty on a kWh bill (Tamil Nadu HT: floor 0.90)
    if (K > 0 && P > 0 && P < 0.9 && row.state === "Tamil Nadu" && row.energyUnit === "kWh" && row.energyCharge) {
      const pct = tnPfPct(P);
      if (pct > 0) {
        lines.push({
          title: `Power factor ${P.toFixed(2)}: a ${pct}% penalty`,
          inr: (K * row.energyCharge * pct) / 100 * 12,
          note: `Tamil Nadu charges a penalty below 0.90. Counted here on the energy charge only (₹${row.energyCharge.toFixed(2)}/unit), so the real figure can be higher.`,
        });
      }
    }

    const total = lines.reduce((s, l) => s + (l.inr ?? 0), 0);
    const ready = C > 0 && M > 0 && K > 0 && P > 0;
    return { lines, total, ready, problems };
  }, [row, cd, md, pf, kwh]);

  const waText = result && result.total > 0
    ? `Hi Deft Power Solutions, your quick check says I may be overpaying about ${rupees(result.total)} a year. I'll send my bill for the full audit.`
    : "Hi Deft Power Solutions, I'd like a free audit of my electricity bill.";

  return (
    <div className={stacked ? "grid gap-8" : "grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"}>
      <form className="grid gap-5 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()} aria-describedby="qc-note">
        <div className="sm:col-span-2">
          <label htmlFor="qc-tariff" className="block text-sm font-medium">Your tariff</label>
          <select
            id="qc-tariff"
            value={opt}
            onChange={(e) => setOpt(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-md border border-ink/20 bg-white px-3 outline-none focus-visible:border-ink focus-visible:ring-2 focus-visible:ring-primary/30"
          >
            {OPTIONS.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
          </select>
          <p className="mt-1 text-xs text-muted-foreground">Another state or LT supply? Send the bill instead; we read every DISCOM.</p>
        </div>
        <Field id="qc-cd" label="Contract demand (kVA)" hint="Printed on the bill as sanctioned or contract demand" value={cd} onChange={setCd} placeholder="1000" />
        <Field id="qc-md" label="Highest demand this year (kVA)" hint="Max demand (MD) on your bills; take the highest month" value={md} onChange={setMd} placeholder="720" />
        <Field id="qc-pf" label="Power factor" hint="Average PF on the bill, e.g. 0.94" value={pf} onChange={setPf} placeholder="0.94" />
        <Field id="qc-kwh" label="Units a month (kWh)" hint="Active energy, kWh, on the bill" value={kwh} onChange={setKwh} placeholder="260000" />
      </form>

      <div aria-live="polite" className="flex flex-col rounded-md bg-ink p-6 text-white sm:p-8">
        {result?.problems.length ? (
          <>
            <p className="font-display text-2xl font-medium">Check the numbers.</p>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              That looks like a typo: {result.problems.join(", ")}. Copy the figures straight from the bill.
            </p>
          </>
        ) : !result?.ready ? (
          <>
            <p className="font-display text-2xl font-medium">Your estimate shows here.</p>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Fill in the four numbers from one recent bill. We check contract demand and power factor, the two leaks we can size from
              four numbers. Nothing you type leaves this page.
            </p>
          </>
        ) : result.lines.length === 0 ? (
          <>
            <p className="font-display text-2xl font-medium">These two look healthy.</p>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Contract demand and power factor are in line. The full audit runs 58 checks, including time of day, category and
              surcharges, where most bills still leak.
            </p>
          </>
        ) : (
          <>
            <p className="text-sm text-white/65">You may be overpaying about</p>
            <p className="mt-1 font-display text-5xl font-medium tabular-nums text-[hsl(152_45%_62%)]">
              {result.total > 0 ? rupees(result.total) : "—"}
              {result.total > 0 && <span className="ml-2 text-lg text-white/70">a year</span>}
            </p>
            <ul className="mt-6 space-y-4 border-t border-white/15 pt-5">
              {result.lines.map((l) => (
                <li key={l.title}>
                  <p className="flex justify-between gap-4 font-medium">
                    <span>{l.title}</span>
                    {l.inr !== null && <span className="shrink-0 tabular-nums">{rupees(l.inr)}</span>}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-white/60">{l.note}</p>
                </li>
              ))}
            </ul>
          </>
        )}
        <div className="mt-auto pt-8">
          <a
            href={whatsappLink(waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-5 py-3 font-medium text-ink hover:bg-[#25D366]/90"
          >
            <MessageCircle className="h-5 w-5" aria-hidden /> Send the bill for the full audit
          </a>
          <p id="qc-note" className="mt-4 text-xs leading-relaxed text-white/50">
            A rough estimate from one month&rsquo;s numbers, using {row?.state ?? "the state"}&rsquo;s FY 2026-27 tariff order. The audit
            confirms it against 12 months of bills before anyone acts on it.
          </p>
        </div>
      </div>
    </div>
  );
}
