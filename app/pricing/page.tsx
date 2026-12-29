import Link from "next/link";

import { PublicShell } from "@/components/layout/public-shell";
import { ENGAGEMENT, PILLARS } from "@/lib/offers";
import { Band, BandHead, PageHero, btn } from "@/components/site/kit";
import { ClosingCta } from "@/components/site/closing-cta";

export const metadata = {
  alternates: { canonical: "/pricing/" },
  title: "How we charge",
  description: "The first bill check is free. A full assessment of every saving is a fixed fee, quoted up front. Fixes are delivered with partners and priced in the proposal.",
};

// How "savings" is defined, so the fee is never a matter of opinion.
const TERMS = [
  {
    title: "The first bill check is free",
    body: "Send one bill and get a written check with the overpayment in rupees. There's no obligation and no card needed.",
  },
  {
    title: "A fixed fee for the full assessment",
    body: "To find every saving across your bills, load, tariff category and supply options, we quote one fixed fee up front, sized to your sites and load. You know the price before we start.",
  },
  {
    title: "Savings come from your bills, not our model",
    body: "Before any fix, we agree a baseline with you in writing: the last 12 months of bills, adjusted for production or occupancy. Savings are what your bills show you paid below it, plus any DISCOM refunds.",
  },
  {
    title: "Fixes, priced in the proposal",
    body: "We deliver the fixes with vetted installers, developers and licensed traders. Each is priced in the proposal, as a fixed price or a share of verified savings, and any partner payment to us is shown before you sign.",
  },
];

/** Baseline vs actual bills, illustrative shape only: the shaded gap is the saving, read from actual bills. */
function SavingsPicture() {
  const actual = [100, 99, 101, 94, 90, 88, 87, 88, 86, 87, 86, 85];
  const x = (i: number) => 30 + i * 27;
  const y = (v: number) => 20 + (110 - v) * 4.2;
  return (
    <figure className="rounded-md border border-white/15 bg-white/[0.05] p-5">
      <svg viewBox="0 0 360 190" className="w-full" role="img" aria-label="Monthly bills fall below the agreed baseline after the fixes; the gap is the saving">
        <path d={`M${x(3) - 10},${y(100)} ` + actual.slice(3).map((v, k) => `L${x(k + 3) + 9},${y(v)}`).join(" ") + ` L${x(11) + 9},${y(100)} Z`} fill="hsl(152 45% 52% / 0.25)" />
        <line x1="20" x2="350" y1={y(100)} y2={y(100)} stroke="white" strokeWidth="1.5" strokeDasharray="5 4" />
        <text x="350" y={y(100) - 6} textAnchor="end" fill="white" className="text-[12px]">Baseline you sign off</text>
        {actual.map((v, i) => (
          <rect key={i} x={x(i)} y={y(v)} width="18" height={170 - y(v)} rx="3" fill={i < 3 ? "hsl(0 0% 100% / 0.35)" : "hsl(152 45% 52%)"} />
        ))}
        <text x={x(7)} y={y(93)} textAnchor="middle" fill="white" className="text-[12px] font-medium">Saving, from your bills</text>
        <line x1="20" x2="350" y1="170" y2="170" stroke="hsl(0 0% 100% / 0.3)" />
        <text x={x(1) + 9} y="185" textAnchor="middle" fill="hsl(0 0% 100% / 0.6)" className="text-[11px]">Before</text>
        <text x={x(7) + 9} y="185" textAnchor="middle" fill="hsl(0 0% 100% / 0.6)" className="text-[11px]">After the fixes, month by month</text>
      </svg>
      <figcaption className="mt-3 text-sm text-white/70">The green gap is the saving, read from your actual bills each month against a baseline you agreed in writing.</figcaption>
    </figure>
  );
}

export default function PricingPage() {
  return (
    <PublicShell>
      <PageHero
        who="owners"
        title="A free first look, then a fixed-fee assessment."
        intro="There is no price list, because no two sites are alike. The first bill check is free. A full assessment of every saving is a fixed fee, quoted up front for your load, tariff and DISCOM. Fixes are delivered with partners and priced in the proposal."
        actions={<>
          <Link href="/contact/" className={btn.light}>Get a free bill check</Link>
          <Link href="/analyze/?sample=haryana" className={btn.ghostDark}>See a sample audit</Link>
        </>}
        visual={<SavingsPicture />}
      />

      <Band id="measured" tone="white">
        <BandHead who={["owners", "managers"]} title="How savings are measured." intro="So the saving is never a matter of opinion." />
        <ol className="mt-12 grid gap-px overflow-hidden rounded-md border border-ink/15 bg-ink/15 sm:grid-cols-2">
          {TERMS.map((t, i) => (
            <li key={t.title} className="bg-white p-7">
              <span className="font-display text-3xl text-primary">{i + 1}</span>
              <h3 className="mt-3 text-xl font-medium">{t.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.body}</p>
            </li>
          ))}
        </ol>
      </Band>

      <Band id="engagement">
        <BandHead who="owners" title="What an engagement looks like." />
        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {ENGAGEMENT.map((e, i) => (
            <li key={e.title} className="border-t-2 border-ink pt-5">
              <span className="font-display text-sm text-muted-foreground">Step {i + 1}</span>
              <h3 className="mt-1 text-xl font-medium">{e.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{e.body}</p>
            </li>
          ))}
        </ol>
        <h3 className="mt-20 text-3xl font-medium">Three kinds of work</h3>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {PILLARS.map((p) => (
            <div key={p.id} className="rounded-md bg-ink p-6 text-white">
              <h4 className="font-display text-xl font-medium">{p.name}</h4>
              <p className="mt-1 text-sm text-white/60">{p.tagline}</p>
              <p className="mt-4 text-sm leading-relaxed text-white/85">{p.outcome}</p>
            </div>
          ))}
        </div>
      </Band>

      <ClosingCta who="owners" />
    </PublicShell>
  );
}
