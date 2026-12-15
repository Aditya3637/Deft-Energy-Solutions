"use client";

import * as React from "react";

/**
 * Home chapter 2: the four places an HT bill leaks money, each with its own
 * picture. Rates are real FY 2026-27 figures (lib/tariffs.ts); plant numbers
 * are the illustrative Haryana sample (lib/mock/bill.ts) so they match the
 * sample audit further down the page.
 *
 * Contract demand: 12-month peak 720 kVA, +15% headroom → 830 kVA;
 *   (1000 − 830) × ₹290 × 12 = ₹5,91,600 a year.
 * Power factor: 2,60,000 kWh at PF 0.94 → 2,76,600 kVAh; at 0.99 → 2,62,626;
 *   (2,76,600 − 2,62,626) × ₹6.95 × 12 ≈ ₹11.65 lakh a year (engine check 2.2).
 * ToD: MERC Table 8 (pp. 76–77): +20% 17:00–24:00; −15%/−25% 09:00–17:00.
 * Category: MSEDCL HT I(A) ₹8.44 vs HT II ₹13.72 per kVAh → 63% more.
 */

type Leak = { id: string; name: string; figure: string; body: string; source: string; Graphic: () => React.ReactElement };

const MD = [610, 640, 660, 700, 720, 690, 650, 640, 600, 630, 640, 610];
const MONTHS = ["A", "M", "J", "J", "A", "S", "O", "N", "D", "J", "F", "M"];

function DemandGraphic() {
  const H = 180, top = 1060;
  const y = (v: number) => H - (v / top) * H;
  return (
    <svg viewBox="0 -24 360 244" className="w-full" role="img" aria-label="Monthly peak demand between 600 and 720 kVA against a contract demand of 1,000 kVA">
      <rect x="28" y={y(1000)} width="324" height={y(720) - y(1000)} fill="hsl(var(--meter) / 0.18)" />
      <line x1="28" x2="352" y1={y(1000)} y2={y(1000)} stroke="hsl(var(--ink))" strokeWidth="2" />
      <text x="352" y={y(1000) - 6} textAnchor="end" className="fill-ink text-[12.5px] font-medium">Contract demand 1,000 kVA, billed every month</text>
      <text x="32" y={y(1000) + 15} className="fill-[hsl(38_70%_30%)] text-[12.5px] font-medium">280 kVA paid for, never used</text>
      <line x1="28" x2="352" y1={y(830)} y2={y(830)} stroke="hsl(var(--primary))" strokeWidth="1.5" strokeDasharray="5 4" />
      <text x="350" y={y(830) - 4} textAnchor="end" className="fill-primary text-[11.5px] font-medium">830 kVA would do</text>
      {MD.map((v, i) => (
        <g key={i}>
          <rect className="grow-y" style={{ transitionDelay: `${i * 50}ms` }} x={34 + i * 26.5} y={y(v)} width="18" height={H - y(v)} rx="3" fill="hsl(var(--ink) / 0.75)" />
          <text x={43 + i * 26.5} y={H + 16} textAnchor="middle" className="fill-muted-foreground text-[11.5px]">{MONTHS[i]}</text>
        </g>
      ))}
      <line x1="28" x2="352" y1={H} y2={H} stroke="hsl(var(--border))" />
      <text x="28" y={H + 34} className="fill-muted-foreground text-[11.5px]">Peak demand each month, kVA</text>
    </svg>
  );
}

function PowerFactorGraphic() {
  const used = 260000;
  const rows = [
    { label: "What your plant used", extra: 0, note: "2,60,000 kWh", c: "" },
    { label: "What you are billed for at power factor 0.94", extra: 16600, note: "+16,600 kVAh", c: "hsl(var(--meter))" },
    { label: "What you would be billed for at 0.99", extra: 2626, note: "+2,626 kVAh", c: "hsl(var(--primary))" },
  ];
  const scale = 280000;
  return (
    <div className="space-y-6" role="img" aria-label="Used 2,60,000 kWh; billed 2,76,600 kVAh at power factor 0.94, or 2,62,626 kVAh at 0.99">
      {rows.map((r, i) => (
        <div key={r.label}>
          <div className="flex justify-between gap-4 text-sm"><span>{r.label}</span><span className="shrink-0 font-medium tabular-nums" style={{ color: r.c || undefined }}>{r.note}</span></div>
          <div className="mt-2 flex h-5 bg-muted">
            <div className="grow-x h-full bg-ink/75" style={{ width: `${(used / scale) * 100}%`, transitionDelay: `${i * 150}ms` }} />
            {r.extra > 0 && <div className="grow-x h-full rounded-r-[4px]" style={{ width: `${(r.extra / scale) * 100}%`, background: r.c, transitionDelay: `${i * 150 + 500}ms` }} />}
          </div>
        </div>
      ))}
      <p className="text-xs text-muted-foreground">One month, illustrative Haryana plant. The coloured end of each bar is billed on top of what the plant used.</p>
    </div>
  );
}

function TodGraphic() {
  // Illustrative 24-hour load shape (kVA), hourly.
  const load = [420, 400, 390, 385, 390, 420, 520, 640, 700, 720, 730, 735, 700, 720, 730, 720, 700, 690, 680, 650, 620, 560, 500, 450];
  const x = (h: number) => 24 + h * 13.5;
  const y = (v: number) => 170 - (v / 800) * 150;
  const d = load.map((v, h) => `${h ? "L" : "M"}${x(h)},${y(v)}`).join(" ") + ` L${x(24)},${y(load[0])}`;
  return (
    <svg viewBox="0 0 360 220" className="w-full" role="img" aria-label="A 24-hour load curve with a cheaper band from 9 am to 5 pm and a 20% dearer band from 5 pm to midnight">
      <rect x={x(9)} y="14" width={x(17) - x(9)} height="156" fill="hsl(var(--primary) / 0.12)" />
      <rect x={x(17)} y="14" width={x(24) - x(17)} height="156" fill="hsl(var(--meter) / 0.2)" />
      <text x={(x(9) + x(17)) / 2} y="30" textAnchor="middle" className="fill-primary text-[12.5px] font-medium">15–25% cheaper</text>
      <text x={(x(17) + x(24)) / 2} y="30" textAnchor="middle" className="fill-[hsl(38_70%_30%)] text-[12.5px] font-medium">20% dearer</text>
      <path d={d} fill="none" stroke="hsl(var(--ink))" strokeWidth="2.25" strokeLinejoin="round" className="draw-line" />
      <line x1="24" x2={x(24)} y1="170" y2="170" stroke="hsl(var(--border))" />
      {[0, 6, 9, 12, 17, 24].map((h) => (
        <text key={h} x={x(h)} y="186" textAnchor={h === 24 ? "end" : h === 0 ? "start" : "middle"} className="fill-muted-foreground text-[11.5px]">{h === 24 ? "24:00" : `${String(h).padStart(2, "0")}:00`}</text>
      ))}
      <text x="24" y="206" className="fill-muted-foreground text-[11.5px]">Plant load through the day, illustrative</text>
    </svg>
  );
}

function CategoryGraphic() {
  const rows = [
    { label: "HT industry, MSEDCL", v: 8.44, c: "hsl(var(--primary))" },
    { label: "HT commercial, MSEDCL", v: 13.72, c: "hsl(var(--meter))" },
  ];
  return (
    <div role="img" aria-label="MSEDCL energy charge: ₹8.44 per kVAh for HT industry against ₹13.72 for HT commercial">
      <div className="flex h-44 items-end gap-10 border-b border-border px-6">
        {rows.map((r, i) => (
          <div key={r.label} className="flex flex-1 flex-col items-center">
            <span className="mb-2 font-display text-2xl font-medium tabular-nums">₹{r.v.toFixed(2)}</span>
            <div className="grow-y w-full max-w-[7rem] rounded-t-[4px]" style={{ height: `${(r.v / 14) * 120}px`, background: r.c, transitionDelay: `${i * 150}ms` }} />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-10 px-6 text-center text-xs text-muted-foreground">
        {rows.map((r) => <span key={r.label} className="flex-1">{r.label}</span>)}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">Energy charge per kVAh, 11–33 kV, FY 2026-27. The same unit costs 63% more on the commercial category.</p>
    </div>
  );
}

const LEAKS: Leak[] = [
  {
    id: "demand",
    name: "Contract demand set too high",
    figure: "₹5.9 lakh a year",
    body: "In Haryana you pay ₹290 for every kVA of contract demand each month, used or not. This plant never went above 720 kVA in a year but pays for 1,000.",
    source: "HERC tariff order FY 2026-27: HT Supply, ₹290/kVA of contract demand a month.",
    Graphic: DemandGraphic,
  },
  {
    id: "pf",
    name: "Low power factor on a kVAh bill",
    figure: "₹11.6 lakh a year",
    body: "Many states now bill HT units per kVAh, not kWh. At a power factor of 0.94 you pay for about 6% more units than you used. Capacitors that bring it to 0.99 cost far less than a year of that loss on a bill like this.",
    source: "HERC tariff order FY 2026-27: HT energy charge ₹6.95/kVAh at 11 kV.",
    Graphic: PowerFactorGraphic,
  },
  {
    id: "tod",
    name: "Running heavy load in peak hours",
    figure: "up to 20% on evening units",
    body: "Several states price units by the hour. On MSEDCL HT, units from 5 pm to midnight cost 20% more and daytime units cost 15–25% less. Moving furnaces, chillers or pumps out of the evening is often the cheapest saving there is.",
    source: "MERC order, Case 75 of 2025 (25 Mar 2026), Table 8, pp. 76–77.",
    Graphic: TodGraphic,
  },
  {
    id: "category",
    name: "Billed on the wrong category",
    figure: "63% more per unit",
    body: "A site on the wrong tariff category pays the gap on every unit, every month. Some offices and IT/ITeS units can qualify for the industrial category; we check the rules for your state and DISCOM.",
    source: "MERC order, Case 75 of 2025: HT I(A) Industry ₹8.44, HT II Commercial ₹13.72 per kVAh.",
    Graphic: CategoryGraphic,
  },
];

/** Replays the chart's entry each time a new leak is shown, once the panel has been seen. */
function Play({ play, children }: { play: boolean; children: React.ReactNode }) {
  const [on, setOn] = React.useState(false);
  React.useEffect(() => {
    if (!play) return;
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setOn(true)));
    return () => cancelAnimationFrame(id);
  }, [play]);
  return <div data-inview={on ? "true" : "false"}>{children}</div>;
}

export function LeakExplorer() {
  const [active, setActive] = React.useState(0);
  const panel = React.useRef<HTMLDivElement>(null);
  const [seen, setSeen] = React.useState(false);
  React.useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const tabs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const leak = LEAKS[active];
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!n) return;
    e.preventDefault();
    const next = (i + n + LEAKS.length) % LEAKS.length;
    setActive(next);
    tabs.current[next]?.focus();
  };
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
      <div role="tablist" aria-label="Where bills leak money" aria-orientation="vertical" className="flex flex-col">
        {LEAKS.map((l, i) => (
          <button
            key={l.id}
            ref={(el) => { tabs.current[i] = el; }}
            role="tab"
            id={`leak-tab-${l.id}`}
            aria-selected={i === active}
            aria-controls="leak-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={
              "group border-l-2 py-4 pl-5 pr-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-meter " +
              (i === active ? "border-meter bg-white/[0.06]" : "border-white/15 hover:border-white/40 hover:bg-white/[0.03]")
            }
          >
            <span className={"block font-display text-lg " + (i === active ? "text-white" : "text-white/70 group-hover:text-white")}>{l.name}</span>
            <span className={"mt-1 block text-sm tabular-nums " + (i === active ? "text-meter" : "text-white/45")}>{l.figure}</span>
          </button>
        ))}
      </div>
      <div ref={panel} id="leak-panel" role="tabpanel" aria-labelledby={`leak-tab-${leak.id}`} className="rounded-md bg-white p-6 text-foreground shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] sm:p-8">
        <div key={leak.id} className="fade-swap">
          <Play play={seen}><leak.Graphic /></Play>
          <p className="mt-6 leading-relaxed">{leak.body}</p>
          <p className="mt-3 border-t border-border pt-3 text-xs text-muted-foreground">Source: {leak.source}</p>
        </div>
      </div>
    </div>
  );
}
