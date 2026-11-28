import Link from "next/link";

import { Reveal } from "@/components/marketing/reveal";

// Figures from the Haryana guide's worked example (HERC FY 2026-27 charges,
// solar at an assumed ₹3.50/unit). Keep in step with lib/guides.ts.
const BARS = [
  { label: "DISCOM energy charge (11 kV)", value: 6.95, tone: "muted" },
  { label: "Solar, third-party, additional surcharge applies", value: 7.39, tone: "bad" },
  { label: "Solar, third-party, no additional surcharge", value: 6.02, tone: "mid" },
  { label: "Same solar, as captive or group captive", value: 4.57, tone: "good" },
] as const;

const MAX = 8;

export function LandedCostChart() {
  return (
    <div className="rounded-2xl border bg-card p-6 sm:p-8">
      <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        Haryana, 2026-27 · ₹ per unit, before losses and banking
      </div>
      <ul className="mt-5 space-y-4">
        {BARS.map((b, i) => (
          <li key={b.label}>
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span>{b.label}</span>
              <span className="font-semibold tabular-nums">₹{b.value.toFixed(2)}</span>
            </div>
            <Reveal delay={i * 120}>
              <div className="mt-1.5 h-3 w-full rounded-full bg-muted">
                <div
                  className={
                    "h-3 rounded-full " +
                    (b.tone === "good"
                      ? "bg-primary"
                      : b.tone === "bad"
                        ? "bg-destructive/70"
                        : b.tone === "mid"
                          ? "bg-amber-500/70"
                          : "bg-foreground/30")
                  }
                  style={{ width: `${(b.value / MAX) * 100}%` }}
                />
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm text-muted-foreground">
        Same plant, same power price, a ₹2.82 a unit swing depending on how the deal is structured.{" "}
        <Link href="/guides/haryana" className="font-medium text-primary hover:underline">
          See the working, with sources
        </Link>
      </p>
    </div>
  );
}
