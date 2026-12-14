/**
 * The homepage's signature: an HT bill as we read it, with the overcharges
 * circled in marker. Figures are illustrative but use Haryana FY 2026-27 HT
 * rates (₹290/kVA, ₹6.95/kVAh at 11 kV; lib/tariffs.ts). Arithmetic:
 *   (1000 − 720) kVA × ₹290 = ₹81,200 a month
 *   1,50,000 kVAh × (1 − 0.91/0.99) × ₹6.95 ≈ ₹84,200 a month
 *   (81,200 + 84,242) × 12 ≈ ₹19.9 lakh a year
 * No DISCOM name or logo: this is not a real bill.
 */
function Ring({ delay, w = 120 }: { delay: number; w?: number }) {
  return (
    <svg aria-hidden viewBox="0 0 140 44" className="pointer-events-none absolute -inset-x-3 -inset-y-2 h-[calc(100%+1rem)]" style={{ width: w + 24 }} preserveAspectRatio="none">
      <path
        d="M8 24 C 10 6, 120 2, 132 18 C 140 32, 112 42, 64 41 C 22 40, 4 34, 10 18"
        fill="none"
        stroke="hsl(var(--marker))"
        strokeWidth="2.4"
        strokeLinecap="round"
        className="marker-ring"
        style={{ animationDelay: `${delay}ms` }}
      />
    </svg>
  );
}

const ROWS: { label: string; value: string; ring?: { delay: number; note: string } }[] = [
  { label: "Contract demand", value: "1,000 kVA", ring: { delay: 500, note: "280 kVA never used: ₹81,200 a month" } },
  { label: "Maximum demand recorded", value: "720 kVA" },
  { label: "Energy billed", value: "1,50,000 kVAh" },
  { label: "Average power factor", value: "0.91", ring: { delay: 1300, note: "at 0.99: about ₹84,200 a month less" } },
  { label: "Fixed charge @ ₹290/kVA", value: "₹2,90,000" },
  { label: "Energy charge @ ₹6.95/kVAh", value: "₹10,42,500" },
  { label: "Duty, fuel adjustment, other", value: "as billed" },
];

export function AnnotatedBill() {
  return (
    <figure className="relative mx-auto w-full max-w-[30rem]">
      <div className="relative -rotate-[0.6deg] rounded-sm border border-ink/15 bg-white px-6 pb-6 pt-5 shadow-[0_1px_0_hsl(var(--ink)/0.05),0_18px_40px_-18px_hsl(var(--ink)/0.35)]">
        <div className="flex items-baseline justify-between border-b-2 border-ink pb-2">
          <span className="font-display text-lg font-semibold">Electricity bill</span>
          <span className="text-xs text-muted-foreground">HT supply, 11 kV · Nov 2026</span>
        </div>
        <table className="mt-3 w-full text-[13px]">
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.label} className="border-b border-dashed border-ink/15 last:border-0">
                <td className="py-2 pr-4 align-top text-muted-foreground sm:whitespace-nowrap">{r.label}</td>
                <td className="py-2 text-right align-top font-medium">
                  <span className="relative inline-block">
                    {r.value}
                    {r.ring && <Ring delay={r.ring.delay} w={r.value.length * 8 + 8} />}
                  </span>
                  {r.ring && (
                    <span
                      className="marker-note ml-auto mt-1.5 block max-w-[12.5rem] -rotate-[1.5deg] font-hand text-[1.3rem] font-medium leading-none text-marker"
                      style={{ animationDelay: `${r.ring.delay + 600}ms` }}
                    >
                      {r.ring.note}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-3 flex items-baseline justify-between border-t-2 border-ink pt-2 text-sm">
          <span className="font-medium">Before duty and adjustments</span>
          <span className="font-display text-lg font-semibold">₹13,32,500</span>
        </div>

        <p className="marker-note mt-4 font-hand text-[1.55rem] font-medium leading-tight text-marker" style={{ animationDelay: "2400ms" }}>
          <span className="underline decoration-2 underline-offset-4">≈ ₹19.9 lakh a year</span>, no new equipment beyond capacitors
        </p>
      </div>
      <figcaption className="mt-4 text-center text-xs text-muted-foreground">
        An illustrative Haryana HT bill at FY 2026-27 rates, read the way we read yours.
      </figcaption>
    </figure>
  );
}
