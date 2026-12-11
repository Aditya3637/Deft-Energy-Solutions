/**
 * Business electricity tariffs, FY 2026-27: one row per category, voltage and
 * load band, for industrial, commercial, institutional and EV-charging supply.
 * Residential and agriculture are left out on purpose: we serve businesses.
 *
 * This is the data behind the downloadable CSV (/data/business-electricity-tariffs-2026-27.csv).
 * The tariff guides (lib/guides.ts) show the same figures as prose tables: when
 * a rate changes, change it in both places and re-date `checked`.
 *
 * Every row carries its source and page. Nothing goes in that isn't read from
 * the regulator's own order or the DISCOM's tariff circular.
 */
export type TariffRow = {
  state: "Haryana" | "Maharashtra" | "Uttar Pradesh";
  discoms: string;
  segment: "Industrial" | "Commercial" | "Industrial and commercial" | "Institutional" | "EV charging" | "Agro-industry";
  category: string; // the regulator's own category code or name
  supply: string; // voltage or load band
  fixedCharge: string; // ₹ amount with unit, or "Nil"
  energyCharge: number | null; // ₹ per unit, null when the order sets it another way (see notes)
  energyUnit: "kVAh" | "kWh" | "";
  wheelingCharge: number | null; // ₹ per unit, where the order bills it separately
  totalPerUnit: number | null; // energy + wheeling, where both are set
  notes: string;
  source: string;
  sourceUrl: string;
  checked: string;
  guide: string; // slug of the guide that explains this table
};

const HR = {
  state: "Haryana" as const,
  discoms: "DHBVN and UHBVN",
  source: "HERC tariff order FY 2026-27 (25 Mar 2026), Annexure A, pp. 355–357; DHBVN Sales Circular D-06/2026",
  sourceUrl: "https://herc.gov.in/WriteReadData/Orders/O2026250325.pdf",
  checked: "2026-12-11",
  guide: "uhbvn-dhbvn-tariff-2026-27",
};
const MH = {
  state: "Maharashtra" as const,
  discoms: "MSEDCL",
  source: "MERC order, Case No. 75 of 2025 (post-remand), 25 Mar 2026: LT summary p. 95, HT summary p. 100",
  sourceUrl: "https://www.mahadiscom.in/wp-content/uploads/2026/07/Tariff-Order_Case-No.-75-of-2025-dated-25th-March-2026.pdf",
  checked: "2026-12-11",
  guide: "msedcl-tariff-2026-27",
};
const UP = {
  state: "Uttar Pradesh" as const,
  discoms: "UP state DISCOMs (UPPCL)",
  source: "UPERC tariff order FY 2026-27, Annexure rate schedules (pp. 423–446 of 501)",
  sourceUrl: "https://uppcl.org/site/writereaddata/siteContent/202607041714155157Tariff%20ORDER%202026-27.pdf",
  checked: "2026-12-11",
  guide: "uppcl-tariff-2026-27",
};

function row(base: typeof HR | typeof MH | typeof UP, r: Omit<TariffRow, keyof typeof HR | "totalPerUnit"> & { totalPerUnit?: number | null }): TariffRow {
  const total =
    r.totalPerUnit !== undefined
      ? r.totalPerUnit
      : r.energyCharge !== null && r.wheelingCharge !== null
        ? Math.round((r.energyCharge + r.wheelingCharge) * 100) / 100
        : r.energyCharge;
  return { ...base, ...r, totalPerUnit: total };
}

const hrHT = (supply: string, ec: number, notes = "") =>
  row(HR, { segment: "Industrial and commercial", category: "HT Supply (above 50 kW)", supply, fixedCharge: "₹290/kVA of contract demand a month", energyCharge: ec, energyUnit: "kVAh", wheelingCharge: null, notes: notes || "Industrial and non-domestic (commercial) loads above 50 kW are on the same HT Supply tariff." });

export const TARIFFS: TariffRow[] = [
  // ── Haryana ────────────────────────────────────────────────────────────
  hrHT("11 kV", 6.95),
  hrHT("33 kV", 6.85),
  hrHT("66/132 kV", 6.75),
  hrHT("220 kV", 6.7),
  hrHT("400 kV", 6.55),
  row(HR, { segment: "Industrial", category: "HT Supply: arc furnaces / steel rolling mills", supply: "11 kV", fixedCharge: "₹290/kVA of contract demand a month", energyCharge: 7.25, energyUnit: "kVAh", wheelingCharge: null, notes: "Includes surcharge. At 33 kV and above, the HT industrial tariff for that voltage applies. Open access consumers in this category also pay a 30 paise/unit surcharge (DHBVN D-06/2026 notes)." }),
  row(HR, { segment: "Industrial and commercial", category: "LT Supply", supply: "Up to 10 kW", fixedCharge: "₹100/kW a month", energyCharge: 6.45, energyUnit: "kVAh", wheelingCharge: null, notes: "Commercial (non-domestic) and industrial LT loads share one tariff." }),
  row(HR, { segment: "Industrial and commercial", category: "LT Supply", supply: "Above 10 kW up to 20 kW", fixedCharge: "₹100/kW a month", energyCharge: 6.8, energyUnit: "kVAh", wheelingCharge: null, notes: "" }),
  row(HR, { segment: "Industrial and commercial", category: "LT Supply", supply: "Above 20 kW up to 50 kW", fixedCharge: "₹250/kW a month", energyCharge: 6.6, energyUnit: "kVAh", wheelingCharge: null, notes: "Existing LT consumers above 50 kW up to 70 kW are merged with HT Supply." }),
  row(HR, { segment: "Commercial", category: "Bulk Supply (non-domestic)", supply: "LT", fixedCharge: "₹250/kVA of contract demand a month, or ₹250/kW of connected load where no contract demand is sanctioned", energyCharge: 6.9, energyUnit: "kVAh", wheelingCharge: null, notes: "Single-point bulk supply other than Bulk Supply (Domestic). The fixed-charge rule is from the DHBVN circular's notes; the scanned schedule prints ₹250 against the LT row only, so confirm the HT fixed charge with your DISCOM." }),
  row(HR, { segment: "Commercial", category: "Bulk Supply (non-domestic)", supply: "11 kV", fixedCharge: "See notes", energyCharge: 6.8, energyUnit: "kVAh", wheelingCharge: null, notes: "Fixed charges for Bulk Supply are per kVA of contract demand (DHBVN D-06/2026 note 3); confirm the amount with your DISCOM." }),
  row(HR, { segment: "Commercial", category: "Bulk Supply (non-domestic)", supply: "33 kV", fixedCharge: "See notes", energyCharge: 6.7, energyUnit: "kVAh", wheelingCharge: null, notes: "As above." }),
  row(HR, { segment: "Commercial", category: "Bulk Supply (non-domestic)", supply: "66/132 kV", fixedCharge: "See notes", energyCharge: 6.6, energyUnit: "kVAh", wheelingCharge: null, notes: "As above." }),
  row(HR, { segment: "Commercial", category: "Bulk Supply (non-domestic)", supply: "220 kV", fixedCharge: "See notes", energyCharge: 6.5, energyUnit: "kVAh", wheelingCharge: null, notes: "As above." }),
  row(HR, { segment: "EV charging", category: "EV Charging Stations", supply: "HT", fixedCharge: "Nil", energyCharge: null, energyUnit: "", wheelingCharge: null, notes: "Single-part tariff equal to HERC's cost of supply (CoS) at HT; no fixed or demand charge; night concession applies (HERC order section 9.1). The schedule prints 'CoS-HT' without a figure." }),
  row(HR, { segment: "EV charging", category: "EV Charging Stations", supply: "LT", fixedCharge: "Nil", energyCharge: 7.48, energyUnit: "", wheelingCharge: null, notes: "Equal to the CoS of LT Supply, ₹7.48 per unit, per DHBVN D-06/2026. Applies from 1 Apr 2026." }),
  row(HR, { segment: "Agro-industry", category: "Agro Industries / FPO: mushroom compost & spawn, hydroponics, aeroponics, FPO cold storage", supply: "Up to 20 kW", fixedCharge: "Nil", energyCharge: 4.75, energyUnit: "kWh", wheelingCharge: null, notes: "" }),
  row(HR, { segment: "Agro-industry", category: "Agro Industries / FPO: mushroom compost & spawn, hydroponics, aeroponics, FPO cold storage", supply: "Above 20 kW", fixedCharge: "Nil", energyCharge: 6.5, energyUnit: "kWh", wheelingCharge: null, notes: "" }),
  row(HR, { segment: "Agro-industry", category: "Agro Industries / FPO: others", supply: "Up to 20 kW", fixedCharge: "Nil", energyCharge: 4.75, energyUnit: "kWh", wheelingCharge: null, notes: "From 20 to 50 kW the LT Supply tariff applies; above 50 kW, HT Supply." }),

  // ── Maharashtra ────────────────────────────────────────────────────────
  row(MH, { segment: "Industrial", category: "HT I(A) Industry", supply: "11–33 kV (HT)", fixedCharge: "₹650/kVA a month", energyCharge: 8.44, energyUnit: "kVAh", wheelingCharge: 0.81, notes: "ToD: −15% (Apr–Sep) / −25% (Oct–Mar) 09:00–17:00; +20% 17:00–24:00 (MERC Table 8, pp. 76–77)." }),
  row(MH, { segment: "Industrial", category: "HT I(A) Industry", supply: "66 kV and above (EHV)", fixedCharge: "₹650/kVA a month", energyCharge: 8.44, energyUnit: "kVAh", wheelingCharge: 0, notes: "No wheeling charge at EHV." }),
  row(MH, { segment: "Industrial", category: "HT I(B) Industry (seasonal)", supply: "11–33 kV (HT)", fixedCharge: "₹650/kVA a month", energyCharge: 8.47, energyUnit: "kVAh", wheelingCharge: 0.81, notes: "" }),
  row(MH, { segment: "Industrial", category: "HT I(B) Industry (seasonal)", supply: "66 kV and above (EHV)", fixedCharge: "₹650/kVA a month", energyCharge: 8.47, energyUnit: "kVAh", wheelingCharge: 0, notes: "" }),
  row(MH, { segment: "Commercial", category: "HT II Commercial", supply: "11–33 kV (HT)", fixedCharge: "₹650/kVA a month", energyCharge: 13.72, energyUnit: "kVAh", wheelingCharge: 0.81, notes: "Hotels with lodging stay in the commercial category (MERC 25 Mar 2026, para 19.8)." }),
  row(MH, { segment: "Commercial", category: "HT II Commercial", supply: "66 kV and above (EHV)", fixedCharge: "₹650/kVA a month", energyCharge: 13.72, energyUnit: "kVAh", wheelingCharge: 0, notes: "" }),
  row(MH, { segment: "Institutional", category: "HT VIII Public Services (Govt)", supply: "11–33 kV (HT)", fixedCharge: "₹650/kVA a month", energyCharge: 10.35, energyUnit: "kVAh", wheelingCharge: 0.81, notes: "" }),
  row(MH, { segment: "Institutional", category: "HT VIII(B) Public Services (Others)", supply: "11–33 kV (HT)", fixedCharge: "₹650/kVA a month", energyCharge: 11.21, energyUnit: "kVAh", wheelingCharge: 0.81, notes: "" }),
  row(MH, { segment: "EV charging", category: "HT IX EV Charging Station", supply: "11–33 kV (HT)", fixedCharge: "Nil", energyCharge: 8.92, energyUnit: "kVAh", wheelingCharge: 0.81, notes: "" }),
  row(MH, { segment: "Commercial", category: "LT II(A) Non-Residential", supply: "0–20 kW", fixedCharge: "₹540 per connection a month", energyCharge: 8.51, energyUnit: "kWh", wheelingCharge: 1.6, notes: "Below 20 kW, energy and wheeling are per kWh." }),
  row(MH, { segment: "Commercial", category: "LT II(B) Non-Residential", supply: "Above 20 kW up to 50 kW", fixedCharge: "₹550/kVA a month", energyCharge: 12.4, energyUnit: "kVAh", wheelingCharge: 1.52, notes: "" }),
  row(MH, { segment: "Commercial", category: "LT II(C) Non-Residential", supply: "Above 50 kW", fixedCharge: "₹550/kVA a month", energyCharge: 14.89, energyUnit: "kVAh", wheelingCharge: 1.52, notes: "" }),
  row(MH, { segment: "Industrial", category: "LT V(i) Industry", supply: "0–20 kW", fixedCharge: "₹650 per connection a month", energyCharge: 6.26, energyUnit: "kWh", wheelingCharge: 1.6, notes: "" }),
  row(MH, { segment: "Industrial", category: "LT V(ii) Industry", supply: "Above 20 kW", fixedCharge: "₹420/kVA a month", energyCharge: 7.66, energyUnit: "kVAh", wheelingCharge: 1.52, notes: "" }),
  row(MH, { segment: "Institutional", category: "LT VII(B) Public Services (Others)", supply: "Up to 20 kW", fixedCharge: "₹525 per connection a month", energyCharge: 5.51, energyUnit: "kWh", wheelingCharge: 1.6, notes: "" }),
  row(MH, { segment: "Institutional", category: "LT VII(B) Public Services (Others)", supply: "Above 20 kW up to 50 kW", fixedCharge: "₹525/kVA a month", energyCharge: 9.37, energyUnit: "kVAh", wheelingCharge: 1.52, notes: "" }),
  row(MH, { segment: "Institutional", category: "LT VII(B) Public Services (Others)", supply: "Above 50 kW", fixedCharge: "₹525/kVA a month", energyCharge: 9.63, energyUnit: "kVAh", wheelingCharge: 1.52, notes: "" }),
  row(MH, { segment: "EV charging", category: "LT VIII EV Charging Station", supply: "LT, all loads", fixedCharge: "Nil", energyCharge: 7.73, energyUnit: "kVAh", wheelingCharge: 1.52, notes: "Per kVAh at all loads." }),

  // ── Uttar Pradesh ──────────────────────────────────────────────────────
  row(UP, { segment: "Industrial", category: "HV-2 Large and Heavy Power (75 kW and above), urban", supply: "Up to 11 kV", fixedCharge: "₹300/kVA a month", energyCharge: 7.1, energyUnit: "kVAh", wheelingCharge: null, notes: "ToD: winter +15% 17:00–23:00, −15% 23:00–05:00; summer −15% 05:00–10:00, +15% 19:00–03:00. Covers arc/induction furnaces and rolling mills. Rural schedule: 7.5% rebate on the 11 kV base rate, no ToD." }),
  row(UP, { segment: "Industrial", category: "HV-2 Large and Heavy Power, urban", supply: "Above 11 kV up to 66 kV", fixedCharge: "₹290/kVA a month", energyCharge: 6.8, energyUnit: "kVAh", wheelingCharge: null, notes: "" }),
  row(UP, { segment: "Industrial", category: "HV-2 Large and Heavy Power, urban", supply: "Above 66 kV up to 132 kV", fixedCharge: "₹270/kVA a month", energyCharge: 6.4, energyUnit: "kVAh", wheelingCharge: null, notes: "" }),
  row(UP, { segment: "Industrial", category: "HV-2 Large and Heavy Power, urban", supply: "Above 132 kV", fixedCharge: "₹270/kVA a month", energyCharge: 6.1, energyUnit: "kVAh", wheelingCharge: null, notes: "" }),
  row(UP, { segment: "Commercial", category: "HV-1(a) Non-Industrial Bulk: commercial, private institutions, non-domestic bulk (75 kW and above)", supply: "11 kV", fixedCharge: "₹430/kVA a month", energyCharge: 8.32, energyUnit: "kVAh", wheelingCharge: null, notes: "Also IT/ITeS units of 75 kW+ not covered by a GoUP policy notification (covered units go to HV-2)." }),
  row(UP, { segment: "Commercial", category: "HV-1(a) Non-Industrial Bulk", supply: "Above 11 kV", fixedCharge: "₹400/kVA a month", energyCharge: 8.12, energyUnit: "kVAh", wheelingCharge: null, notes: "" }),
  row(UP, { segment: "Institutional", category: "HV-1(b) Public institutions, registered societies, residential colonies and multi-storey buildings (75 kW and above)", supply: "11 kV", fixedCharge: "₹380/kVA a month", energyCharge: 7.7, energyUnit: "kVAh", wheelingCharge: null, notes: "" }),
  row(UP, { segment: "Institutional", category: "HV-1(b)", supply: "Above 11 kV", fixedCharge: "₹360/kVA a month", energyCharge: 7.5, energyUnit: "kVAh", wheelingCharge: null, notes: "" }),
  row(UP, { segment: "Industrial", category: "LMV-6 Small and Medium Power (below 75 kW), urban", supply: "LT", fixedCharge: "₹290/kW a month", energyCharge: 7.3, energyUnit: "kWh", wheelingCharge: null, notes: "Same ToD slots as HV-2. Rural schedule: 7.5% rebate, no ToD." }),
  row(UP, { segment: "Commercial", category: "LMV-2 Non-Domestic, urban", supply: "Up to 4 kW", fixedCharge: "₹330/kW a month", energyCharge: 7.5, energyUnit: "kWh", wheelingCharge: null, notes: "₹7.50 up to 300 kWh a month, ₹8.40 above." }),
  row(UP, { segment: "Commercial", category: "LMV-2 Non-Domestic, urban", supply: "Above 4 kW (below 75 kW)", fixedCharge: "₹450/kW a month", energyCharge: 7.5, energyUnit: "kWh", wheelingCharge: null, notes: "₹7.50 up to 1,000 kWh a month, ₹8.75 above. Minimum charge ₹600/kW a month (Apr–Sep), ₹475 (Oct–Mar). Includes companies under the Companies Act below 75 kW." }),
  row(UP, { segment: "Commercial", category: "LMV-2 Non-Domestic, rural schedule", supply: "LT", fixedCharge: "₹110/kW a month", energyCharge: 5.5, energyUnit: "kWh", wheelingCharge: null, notes: "" }),
  row(UP, { segment: "Institutional", category: "LMV-4(A) Public Institutions (below 75 kW)", supply: "LT", fixedCharge: "₹300/kW a month", energyCharge: 8.25, energyUnit: "kWh", wheelingCharge: null, notes: "Government hospitals, offices and educational institutions; registered charitable trusts." }),
  row(UP, { segment: "Institutional", category: "LMV-4(B) Private Institutions (below 75 kW)", supply: "LT", fixedCharge: "₹350/kW a month", energyCharge: 9.0, energyUnit: "kWh", wheelingCharge: null, notes: "Private hospitals, nursing homes, clinics, research institutes, schools and colleges." }),
  row(UP, { segment: "EV charging", category: "LMV-11 Public EV charging, battery swapping and BaaS", supply: "LT", fixedCharge: "None printed in the schedule", energyCharge: 7.7, energyUnit: "kWh", wheelingCharge: null, notes: "Has its own ToD structure (rate schedule LMV-11(3))." }),
  row(UP, { segment: "EV charging", category: "LMV-11 Public EV charging, battery swapping and BaaS", supply: "HT", fixedCharge: "None printed in the schedule", energyCharge: 7.3, energyUnit: "kWh", wheelingCharge: null, notes: "" }),
  row(UP, { segment: "EV charging", category: "LMV-11 EV charging in multi-storey buildings (common use)", supply: "LT", fixedCharge: "None printed in the schedule", energyCharge: 6.2, energyUnit: "kWh", wheelingCharge: null, notes: "Separate connection required." }),
  row(UP, { segment: "EV charging", category: "LMV-11 EV charging in multi-storey buildings (common use)", supply: "HT", fixedCharge: "None printed in the schedule", energyCharge: 5.9, energyUnit: "kWh", wheelingCharge: null, notes: "" }),
];

/** The newest `checked` date across all rows. */
export const TARIFFS_CHECKED = TARIFFS.map((t) => t.checked).sort().at(-1)!;
