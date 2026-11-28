"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const selectClass =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const UNIT_BANDS = [
  { id: "s", label: "Under 20,000 units" },
  { id: "m", label: "20,000 – 1 lakh units" },
  { id: "l", label: "1 – 5 lakh units" },
  { id: "xl", label: "Over 5 lakh units" },
] as const;

type Band = (typeof UNIT_BANDS)[number]["id"];

/**
 * Two questions → which of our services fit. Rules of thumb only (GEOA from
 * 100 kW, conventional OA ~1 MW); the audit gives the real answer.
 */
function verdict(conn: "HT" | "LT", band: Band): { title: string; body: string } {
  if (conn === "LT" || band === "s") {
    return {
      title: "Fix the bill, plus rooftop solar and automation",
      body: "At this size the money is usually in the bill itself: tariff category, sanctioned load and penalties. Rooftop solar on a net-metering or gross-metering plan is the next step.",
    };
  }
  if (band === "m") {
    return {
      title: "Fix the bill first, then green open access",
      body: "You are likely above the 100 kW green open access threshold. Fix the bill first, then we check whether a solar PPA through open access beats your DISCOM tariff after every charge.",
    };
  }
  if (band === "l") {
    return {
      title: "Fix the bill + buy cheaper power",
      body: "Plants of your size often save 15–30% on power cost through green open access or solar + battery PPAs. We compare supplier quotes for you.",
    };
  }
  return {
    title: "All three: fix the bill, buy cheaper power, use less",
    body: "At this load, the power exchange (IEX), group captive solar and wind all come into play. Getting the mix right is worth crores a year, and keeping it right needs monthly tracking.",
  };
}

export function Qualifier() {
  const [conn, setConn] = React.useState<"HT" | "LT" | "">("");
  const [band, setBand] = React.useState<Band | "">("");
  const result = conn && band ? verdict(conn, band) : null;

  return (
    <div className="grid gap-6 rounded-xl border bg-card p-6 lg:grid-cols-[1fr_1.2fr]">
      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="q-conn">Connection type</Label>
          <select id="q-conn" className={selectClass} value={conn} onChange={(e) => setConn(e.target.value as "HT" | "LT" | "")}>
            <option value="">Select</option>
            <option value="HT">HT (11 kV or above)</option>
            <option value="LT">LT (low tension)</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="q-units">Units used per month</Label>
          <select id="q-units" className={selectClass} value={band} onChange={(e) => setBand(e.target.value as Band | "")}>
            <option value="">Select</option>
            {UNIT_BANDS.map((b) => (
              <option key={b.id} value={b.id}>{b.label}</option>
            ))}
          </select>
          <p className="text-xs text-muted-foreground">It&rsquo;s printed on your bill as kWh or units consumed.</p>
        </div>
      </div>
      <div className="flex flex-col justify-center rounded-lg bg-muted/40 p-5">
        {result ? (
          <>
            <div className="text-xs font-medium uppercase tracking-wide text-primary">What fits you</div>
            <h3 className="mt-1 text-lg font-semibold">{result.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{result.body}</p>
            <div className="mt-4">
              <Button asChild>
                <a href="#audit">
                  Get the exact figure, free <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            Answer two questions to see which of our services fit your plant.
          </p>
        )}
      </div>
    </div>
  );
}
