import Link from "next/link";

import { TARIFFS } from "@/lib/tariffs";
import { GUIDES } from "@/lib/guides";
import { TOTAL_CHECKS } from "@/lib/loss-taxonomy";
import { CAPACITY_AS_ON, INDIA_TOTAL } from "@/lib/re-capacity";
import { cn } from "@/lib/utils";

const gw = (mw: number) => (mw / 1000).toLocaleString("en-IN", { maximumFractionDigits: 0 });

/**
 * What our advice is built on: real counts from the data behind the site, as a
 * ruled ledger rather than cards. No client or deal counts until we have them.
 */
export function PlatformStats({ tone = "light" }: { tone?: "light" | "dark" }) {
  const stats = [
    { value: `${gw(INDIA_TOTAL.totalRE)} GW`, label: `of renewable capacity mapped by state, from MNRE's ${new Date(CAPACITY_AS_ON).toLocaleDateString("en-IN", { month: "long", year: "numeric" })} figures`, href: "/green-power/supply-tracker/" },
    { value: "43.9 GW", label: "awarded by central agencies with no power sale agreement signed (MNRE, Sept 2025)", href: "/green-power/supply-tracker/" },
    { value: String(TARIFFS.length), label: "business tariff rows for Haryana, Maharashtra and UP, each tied to a page of the order", href: "/data/business-electricity-tariffs-2026-27.csv" },
    { value: String(TOTAL_CHECKS), label: "checks we run on every bill", href: "/analyze" },
    { value: String(GUIDES.length), label: "sourced guides on tariffs, open access and captive rules", href: "/guides" },
  ];
  const dark = tone === "dark";
  return (
    <dl className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
      {stats.map((s) => (
        <div key={s.label}>
          <dt className="sr-only">{s.label}</dt>
          <dd>
            <Link href={s.href} prefetch={false} className="group block">
              <span className={cn("block font-display text-3xl font-semibold tabular-nums", dark ? "text-background" : "text-foreground")}>{s.value}</span>
              <span className={cn("mt-1 block text-sm leading-snug", dark ? "text-background/65 group-hover:text-background" : "text-muted-foreground group-hover:text-foreground")}>{s.label}</span>
            </Link>
          </dd>
        </div>
      ))}
    </dl>
  );
}
