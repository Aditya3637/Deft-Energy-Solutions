"use client";

import * as React from "react";
import Link from "next/link";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LeadForm } from "@/components/lead/lead-form";
import { TARIFFS, type TariffRow } from "@/lib/tariffs";

const STATES = ["Haryana", "Maharashtra", "Uttar Pradesh"] as const;
const selectClass =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

/** "₹290/kVA …" → 290 per kVA; "₹100/kW …" → 100 per kW; anything else → null. */
function fixedRate(r: TariffRow): { rate: number; unit: "kVA" | "kW" } | null {
  const m = r.fixedCharge.match(/^₹(\d+)\/(kVA|kW)\b/);
  return m ? { rate: Number(m[1]), unit: m[2] as "kVA" | "kW" } : null;
}

/** Rows we can price: a per-unit total is set. */
const PRICEABLE = TARIFFS.filter((r) => r.totalPerUnit !== null && r.energyUnit !== "");

export function BillEstimator() {
  const [state, setState] = React.useState<(typeof STATES)[number]>("Haryana");
  const rows = PRICEABLE.filter((r) => r.state === state);
  const [idx, setIdx] = React.useState(0);
  const [demand, setDemand] = React.useState("500");
  const [units, setUnits] = React.useState("150000");
  const row = rows[Math.min(idx, rows.length - 1)];

  const d = Number(demand) || 0;
  const u = Number(units) || 0;
  const fr = fixedRate(row);
  const energy = u * (row.totalPerUnit ?? 0);
  const fixed = fr ? fr.rate * d : null;

  const summary = `Bill check (green power page): ${row.state}, ${row.category}, ${row.supply}; demand/load ${d} ${fr?.unit ?? ""}; ${u} units a month; tariff estimate ${inr(energy + (fixed ?? 0))} before duty, adjustments and taxes.`;

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-4 rounded-md border border-ink/15 bg-white p-6">
        <h2 className="font-semibold">1. What the tariff says you should pay</h2>
        <div className="space-y-1.5">
          <Label htmlFor="be-state">State</Label>
          <select id="be-state" className={selectClass} value={state} onChange={(e) => { setState(e.target.value as typeof state); setIdx(0); }}>
            {STATES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="be-cat">Category and supply</Label>
          <select id="be-cat" className={selectClass} value={idx} onChange={(e) => setIdx(Number(e.target.value))}>
            {rows.map((r, i) => <option key={i} value={i}>{r.category} · {r.supply}</option>)}
          </select>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="be-demand">Contract demand / load ({fr?.unit ?? "kVA"})</Label>
            <Input id="be-demand" inputMode="numeric" value={demand} onChange={(e) => setDemand(e.target.value.replace(/[^0-9.]/g, ""))} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="be-units">Units a month ({row.energyUnit})</Label>
            <Input id="be-units" inputMode="numeric" value={units} onChange={(e) => setUnits(e.target.value.replace(/[^0-9.]/g, ""))} />
          </div>
        </div>
        <dl className="mt-2 space-y-2 border-t pt-4 text-sm">
          <div className="flex justify-between gap-4"><dt>Energy{row.wheelingCharge ? " + wheeling" : ""} at ₹{row.totalPerUnit!.toFixed(2)}/{row.energyUnit}</dt><dd className="tabular-nums">{inr(energy)}</dd></div>
          <div className="flex justify-between gap-4"><dt>Fixed / demand charge ({row.fixedCharge})</dt><dd className="tabular-nums">{fixed !== null ? inr(fixed) : "see order"}</dd></div>
          <div className="flex justify-between gap-4 font-semibold"><dt>Tariff estimate a month</dt><dd className="tabular-nums">{inr(energy + (fixed ?? 0))}</dd></div>
        </dl>
        <p className="text-xs text-muted-foreground">
          Before electricity duty, fuel and power-purchase adjustments, time-of-day charges or rebates, penalties and taxes.
          Rates from {row.source} (checked {row.checked}). <Link href={`/guides/${row.guide}/`} className="text-primary hover:underline">Full rate list</Link>.
        </p>
        <p className="rounded-md bg-muted px-3 py-2 text-sm">
          If your bill is well above this, something on it is worth checking. For green power, we work out your open-access cost from your bill.
        </p>
      </div>
      <div className="rounded-md border border-ink/15 bg-white p-6">
        <h2 className="font-semibold">2. Send your bill for a free audit</h2>
        <p className="mt-1 mb-4 text-sm text-muted-foreground">
          We read it line by line, then show what you could pay through open access or group captive, with every charge.
        </p>
        <LeadForm source="gp-buy: Green power, buy page" note={summary} />
      </div>
    </div>
  );
}
