import { csvResponse, toCsv } from "@/lib/csv";
import { CAPACITY_AS_ON, CAPACITY_BY_STATE, CAPACITY_SOURCE, INDIA_TOTAL } from "@/lib/re-capacity";

export const dynamic = "force-static";

export function GET() {
  const header = [
    "state", "ground_mounted_solar_mw", "rooftop_solar_mw", "hybrid_solar_component_mw", "offgrid_solar_kusum_b_mw",
    "solar_total_mw", "wind_mw", "bio_power_mw", "small_hydro_mw", "large_hydro_mw", "total_re_mw", "as_on", "source", "source_url",
  ];
  const rows = [...CAPACITY_BY_STATE, INDIA_TOTAL].map((r) => [
    r.state, r.ground, r.rooftop, r.hybridSolar, r.offgridKusum, r.solarTotal, r.wind, r.bioTotal, r.smallHydro, r.largeHydro, r.totalRE,
    CAPACITY_AS_ON, CAPACITY_SOURCE.label, CAPACITY_SOURCE.url,
  ]);
  return csvResponse(toCsv(header, rows), "deft-power-india-renewable-capacity-by-state.csv");
}
