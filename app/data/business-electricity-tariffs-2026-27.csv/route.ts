/** Download: business electricity tariffs FY 2026-27 (Haryana, Maharashtra, UP), one row per category and voltage. */
import { csvResponse, toCsv } from "@/lib/csv";
import { TARIFFS } from "@/lib/tariffs";

export const dynamic = "force-static";

const BASE = "https://deftpowersolutions.com";

export function GET() {
  const header = [
    "state", "discoms", "segment", "category", "supply", "fixed_charge",
    "energy_charge_inr", "per", "wheeling_charge_inr", "total_variable_inr_per_unit",
    "notes", "source", "source_url", "checked", "guide_url",
  ];
  const rows = TARIFFS.map((t) => [
    t.state, t.discoms, t.segment, t.category, t.supply, t.fixedCharge,
    t.energyCharge, t.energyUnit, t.wheelingCharge, t.totalPerUnit,
    t.notes, t.source, t.sourceUrl, t.checked, `${BASE}/guides/${t.guide}/`,
  ]);
  return csvResponse(toCsv(header, rows), "deft-power-business-electricity-tariffs-2026-27.csv");
}
