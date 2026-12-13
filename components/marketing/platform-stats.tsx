import Link from "next/link";

import { TARIFFS } from "@/lib/tariffs";
import { GUIDES } from "@/lib/guides";
import { TOTAL_CHECKS } from "@/lib/loss-taxonomy";
import { CAPACITY_AS_ON, INDIA_TOTAL } from "@/lib/re-capacity";

const gw = (mw: number) => (mw / 1000).toLocaleString("en-IN", { maximumFractionDigits: 0 });

/** Real counts from the data behind the site. No client or deal counts until we have them. */
export function PlatformStats() {
  const stats = [
    { value: `${gw(INDIA_TOTAL.totalRE)} GW`, label: `renewable capacity tracked by state (MNRE, ${CAPACITY_AS_ON.slice(0, 7)})`, href: "/green-power/supply-tracker/" },
    { value: "43.9 GW", label: "awarded by central agencies with no power sale agreement signed (MNRE, Sep 2025)", href: "/green-power/supply-tracker/" },
    { value: String(TARIFFS.length), label: "business tariff rows, sourced page by page (Haryana, Maharashtra, UP)", href: "/data/business-electricity-tariffs-2026-27.csv" },
    { value: String(TOTAL_CHECKS), label: "checks in our bill audit engine", href: "/analyze" },
    { value: String(GUIDES.length), label: "sourced guides on tariffs, open access and captive rules", href: "/guides" },
  ];
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-5">
      {stats.map((s) => (
        <Link key={s.label} href={s.href} prefetch={false} className="bg-card p-4 transition-colors hover:bg-muted/50">
          <div className="text-2xl font-semibold tabular-nums">{s.value}</div>
          <div className="mt-1 text-xs leading-snug text-muted-foreground">{s.label}</div>
        </Link>
      ))}
    </div>
  );
}
