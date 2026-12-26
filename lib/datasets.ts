/**
 * The downloadable datasets. Public pages show summaries; the full files
 * (Excel) unlock after a visitor confirms their email (see lib/data-access.ts).
 * Kept free of server-only imports so client components can read the catalogue.
 */
import { ISTS_PLANTS, ISTS_SOURCE } from "@/lib/ists-pipeline";
import { KARNATAKA_INSTS, STATE_GRID_PLANTS, STATE_GRID_READ, STATE_GRID_SCHEMES, sourceById } from "@/lib/state-grid-plants";
import { CAPACITY_AS_ON, CAPACITY_BY_STATE, CAPACITY_SOURCE, INDIA_TOTAL } from "@/lib/re-capacity";
import { TARIFFS, TARIFFS_CHECKED } from "@/lib/tariffs";
import { UPDATES } from "@/lib/updates";

const BASE = "https://deftpowersolutions.com";

export type DatasetSlug = "ists-developer-pipeline" | "state-grid-plants" | "business-tariffs-2026-27" | "renewable-capacity-by-state" | "power-cost-tracker";

export type Dataset = {
  slug: DatasetSlug;
  title: string;
  blurb: string;
  rows: number;
  asOf: string;
  source: string;
  sourceUrl: string;
};

export const DATASETS: Dataset[] = [
  {
    slug: "ists-developer-pipeline",
    title: "ISTS developer pipeline, plant by plant",
    blurb: "Every renewable and storage plant waiting for its inter-state grid connection: developer, state, substation, technology, MW and expected connection date.",
    rows: ISTS_PLANTS.length,
    asOf: ISTS_SOURCE.read,
    source: "CTUIL",
    sourceUrl: ISTS_SOURCE.url,
  },
  {
    slug: "state-grid-plants",
    title: "State-grid (intra-state) plants: Haryana, UP, Karnataka",
    blurb: "Solar parks and plants on the state grid, kept apart from ISTS: developer, location, MW, who buys the power and where each stands, every row tied to a regulator order.",
    rows: STATE_GRID_PLANTS.length + STATE_GRID_SCHEMES.length + KARNATAKA_INSTS.rows.length,
    asOf: STATE_GRID_READ,
    source: "HERC, UPERC orders; KREDL",
    sourceUrl: `${BASE}/data/#state-grid`,
  },
  {
    slug: "business-tariffs-2026-27",
    title: "Business electricity tariffs 2026-27",
    blurb: "Industrial, commercial, institutional and EV-charging rates for Haryana, Tamil Nadu, Maharashtra and Uttar Pradesh, by category and voltage, each row tied to a page of the tariff order.",
    rows: TARIFFS.length,
    asOf: TARIFFS_CHECKED,
    source: "HERC, MERC, UPERC tariff orders",
    sourceUrl: `${BASE}/guides/`,
  },
  {
    slug: "renewable-capacity-by-state",
    title: "Renewable capacity by state",
    blurb: "Installed ground-mounted and rooftop solar, wind, bio and hydro for every state and union territory.",
    rows: CAPACITY_BY_STATE.length + 1,
    asOf: CAPACITY_AS_ON,
    source: "MNRE",
    sourceUrl: CAPACITY_SOURCE.url,
  },
  {
    slug: "power-cost-tracker",
    title: "Power Cost Tracker",
    blurb: "Dated, sourced entries on tariff orders, open access rules, surcharges and incentives, with what each one means for a business bill.",
    rows: UPDATES.length,
    asOf: UPDATES.map((u) => u.checked).sort().at(-1) ?? "",
    source: "State regulators, MoP, MNRE",
    sourceUrl: `${BASE}/updates/`,
  },
];

export type Sheet = { name: string; title: string; note: string; header: string[]; rows: (string | number | null | undefined)[][] };

export function sheetFor(slug: DatasetSlug): Sheet {
  switch (slug) {
    case "ists-developer-pipeline":
      return {
        name: "ISTS pipeline",
        title: "Renewable and storage plants awaiting ISTS connectivity",
        note: `Source: ${ISTS_SOURCE.name}, ${ISTS_SOURCE.url} (read in full ${ISTS_SOURCE.read}; CTUIL site updated ${ISTS_SOURCE.siteUpdated}). Exact duplicate rows removed. Expected dates are CTUIL's; a date in the past means the connection had not been made effective when read. CTUIL does not publish whether a plant has a buyer.`,
        header: ["State", "Developer (as published)", "Technology", "Installed capacity (as published)", "Connectivity MW", "Grid substation", "CTUIL application ID", "Expected effective date"],
        rows: ISTS_PLANTS.map((p) => [p.state, p.developer, p.type, p.installed, p.mw, p.substation, p.appId, p.date]),
      };
    case "state-grid-plants": {
      const src = (id: string) => sourceById(id);
      return {
        name: "State-grid plants",
        title: "State-grid (intra-state) renewable plants: Haryana, Uttar Pradesh, Karnataka",
        note: `Separate from the CTUIL ISTS list. Each row is read from the primary document named in its row (state regulator orders, KREDL). Read ${STATE_GRID_READ}. Status is as the order records it on its date; check the order before relying on a row. Programme rows and Karnataka rows are totals, not single plants.`,
        header: ["State", "Developer / programme", "Group (if named in the order)", "Location", "Technology", "MW", "How the power is sold", "Where it stands", "Source", "Source date", "Source URL"],
        rows: [
          ...STATE_GRID_PLANTS.map((p) => [p.state, p.developer, p.group ?? "", p.location, p.type, p.mw, p.route, p.status, src(p.source).title, src(p.source).date, src(p.source).url]),
          ...STATE_GRID_SCHEMES.map((x) => [x.state, x.name, "", "", "", x.mw, "Programme total", x.detail, src(x.source).title, src(x.source).date, src(x.source).url]),
          ...KARNATAKA_INSTS.rows.map((r) => ["Karnataka", `State grid (InSTS): ${r.type}`, "", "", r.type, r.balance, "State total, not yet commissioned",
            `Allotted ${r.allotted} MW, commissioned ${r.commissioned} MW (${KARNATAKA_INSTS.asOf})`, src(KARNATAKA_INSTS.source).title, src(KARNATAKA_INSTS.source).date, src(KARNATAKA_INSTS.source).url]),
        ],
      };
    }
    case "business-tariffs-2026-27":
      return {
        name: "Tariffs 2026-27",
        title: "Business electricity tariffs FY 2026-27: Haryana, Tamil Nadu, Maharashtra, Uttar Pradesh",
        note: `Every row is tied to a page of the state regulator's tariff order. Checked ${TARIFFS_CHECKED}. Taxes, duty and fuel adjustments are billed on top.`,
        header: ["State", "DISCOMs", "Segment", "Category", "Supply", "Fixed charge", "Energy charge (₹)", "Per", "Wheeling (₹)", "Total variable (₹/unit)", "Notes", "Source", "Source URL", "Checked", "Guide"],
        rows: TARIFFS.map((t) => [
          t.state, t.discoms, t.segment, t.category, t.supply, t.fixedCharge, t.energyCharge, t.energyUnit,
          t.wheelingCharge, t.totalPerUnit, t.notes, t.source, t.sourceUrl, t.checked, `${BASE}/guides/${t.guide}/`,
        ]),
      };
    case "renewable-capacity-by-state":
      return {
        name: "RE capacity by state",
        title: "Installed renewable capacity by state (MW)",
        note: `Source: ${CAPACITY_SOURCE.label}, ${CAPACITY_SOURCE.url}. As on ${CAPACITY_AS_ON}.`,
        header: ["State", "Ground-mounted solar", "Rooftop solar", "Hybrid (solar part)", "Off-grid solar + KUSUM-B", "Solar total", "Wind", "Bio power", "Small hydro", "Large hydro", "Total RE"],
        rows: [...CAPACITY_BY_STATE, INDIA_TOTAL].map((r) => [
          r.state, r.ground, r.rooftop, r.hybridSolar, r.offgridKusum, r.solarTotal, r.wind, r.bioTotal, r.smallHydro, r.largeHydro, r.totalRE,
        ]),
      };
    case "power-cost-tracker":
      return {
        name: "Power Cost Tracker",
        title: "Power Cost Tracker: changes that move a business power bill",
        note: "Each entry links to its primary source and the date we checked it.",
        header: ["Date", "State", "Kind", "Title", "What changed", "Who it affects", "What to do", "Source", "Source URL", "Checked", "Entry"],
        rows: UPDATES.map((u) => [
          u.date, u.state, u.kind, u.title, u.whatChanged, u.whoItAffects, u.whatToDo, u.source.label, u.source.url, u.checked,
          `${BASE}/updates/${u.date.slice(0, 7)}/#${u.id}`,
        ]),
      };
  }
}

export function isDatasetSlug(s: string): s is DatasetSlug {
  return DATASETS.some((d) => d.slug === s);
}
