/** Summaries of the CTUIL pipeline for public pages (the plant-level rows stay in the gated Excel). */
import { ISTS_PLANTS } from "@/lib/ists-pipeline";
import { CAPACITY_BY_STATE } from "@/lib/re-capacity";

export const TODAY_ISO = "2026-12-14";

export type DeveloperSummary = { name: string; plants: number; mw: number; types: string[]; firstDate: string; lastDate: string; overdue: number };
export type StateSummary = {
  state: string;
  mw: number;
  plants: number;
  developers: number;
  overdueMw: number;
  installedRE: number | null;
  byType: { type: string; mw: number }[];
  substations: string[];
  top: DeveloperSummary[];
};

const key = (n: string) =>
  n.toUpperCase()
    .replace(/\(.*?\)/g, "")
    .replace(/\bPVT\b\.?/g, "PRIVATE")
    .replace(/\bLTD\b\.?/g, "LIMITED")
    .replace(/[^A-Z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

function developers(plants: typeof ISTS_PLANTS): DeveloperSummary[] {
  const by = new Map<string, { spellings: Map<string, number>; rows: typeof ISTS_PLANTS }>();
  for (const p of plants) {
    const k = key(p.developer);
    const e = by.get(k) ?? { spellings: new Map<string, number>(), rows: [] as typeof ISTS_PLANTS };
    e.spellings.set(p.developer, (e.spellings.get(p.developer) ?? 0) + 1);
    e.rows.push(p);
    by.set(k, e);
  }
  return [...by.values()]
    .map(({ spellings, rows }) => {
      const dates = rows.map((r) => r.date).sort();
      return {
        name: [...spellings.entries()].sort((a, b) => b[1] - a[1])[0][0],
        plants: rows.length,
        mw: rows.reduce((s, r) => s + r.mw, 0),
        types: [...new Set(rows.map((r) => r.type))],
        firstDate: dates[0],
        lastDate: dates.at(-1)!,
        overdue: rows.filter((r) => r.date < TODAY_ISO).length,
      };
    })
    .sort((a, b) => b.mw - a.mw);
}

export function istsByState(): StateSummary[] {
  const states = [...new Set(ISTS_PLANTS.map((p) => p.state))];
  return states
    .map((state) => {
      const rows = ISTS_PLANTS.filter((p) => p.state === state);
      const types = new Map<string, number>();
      for (const r of rows) types.set(r.type, (types.get(r.type) ?? 0) + r.mw);
      const devs = developers(rows);
      return {
        state,
        mw: rows.reduce((s, r) => s + r.mw, 0),
        plants: rows.length,
        developers: devs.length,
        overdueMw: rows.filter((r) => r.date < TODAY_ISO).reduce((s, r) => s + r.mw, 0),
        installedRE: CAPACITY_BY_STATE.find((c) => c.state === state)?.totalRE ?? null,
        byType: [...types.entries()].map(([type, mw]) => ({ type, mw })).sort((a, b) => b.mw - a.mw),
        substations: [...new Set(rows.map((r) => r.substation))].sort(),
        top: devs,
      };
    })
    .sort((a, b) => b.mw - a.mw);
}

export function istsTotals() {
  return {
    mw: ISTS_PLANTS.reduce((s, r) => s + r.mw, 0),
    plants: ISTS_PLANTS.length,
    developers: developers(ISTS_PLANTS).length,
    overdueMw: ISTS_PLANTS.filter((r) => r.date < TODAY_ISO).reduce((s, r) => s + r.mw, 0),
    states: new Set(ISTS_PLANTS.map((p) => p.state)).size,
  };
}
