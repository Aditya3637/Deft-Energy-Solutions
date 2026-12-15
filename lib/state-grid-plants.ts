/**
 * State-grid (intra-state) renewable plants, kept separate from the CTUIL ISTS list.
 *
 * No state publishes one clean list of approved intra-state plants, so every row here
 * is read from a primary document: a state regulator's order (HERC, UPERC) or the state
 * nodal agency's own progress sheet (KREDL). Each row carries its source and the date
 * of that document. Company names are as the order prints them; individuals and
 * single-farmer KUSUM plants are counted only in the scheme totals (DPDP).
 *
 * Read in full on 14 Dec 2026: every HERC order dated 1 Jan 2025 to 14 Dec 2026 that
 * the HERC site serves by date, and UPERC's order list from Apr to Dec 2026.
 */

export const STATE_GRID_READ = "2026-12-14";

export type StateGridSource = { id: string; title: string; url: string; date: string };

export const STATE_GRID_SOURCES: StateGridSource[] = [
  {
    id: "herc-47-2026",
    title: "HERC order, Petition 47 of 2026 (HVPNL: extension of connectivity completion time; impleaded solar parks)",
    url: "https://www.herc.org.in/WriteReadData/Orders/O20261012.pdf",
    date: "2026-10-12",
  },
  {
    id: "herc-16-2026",
    title: "HERC order, Petition 16 of 2026 (Ask Automotive and CMES Power 2 v. DHBVNL)",
    url: "https://www.herc.org.in/WriteReadData/Orders/O20261030.pdf",
    date: "2026-10-30",
  },
  {
    id: "herc-53-2026",
    title: "HERC order, Petition 53 of 2026 (Avtar Steel: green energy open access)",
    url: "https://www.herc.org.in/WriteReadData/Orders/O20261015.pdf",
    date: "2026-10-15",
  },
  {
    id: "herc-38-2026",
    title: "HERC order, Petition 38 of 2026 (BSL Castings: connectivity for captive solar)",
    url: "https://www.herc.org.in/WriteReadData/Orders/O20260921A.pdf",
    date: "2026-09-21",
  },
  {
    id: "herc-21-2025",
    title: "HERC order, Petition 21 of 2025 (Avaada Green HN Project: cancelled connectivity)",
    url: "https://www.herc.org.in/WriteReadData/Orders/O20250704.pdf",
    date: "2025-07-04",
  },
  {
    id: "herc-11-2026",
    title: "HERC order, Petition 11 of 2026 (HPPC: 495 MW solar from plants in Haryana, RfS 123/HPPC/Solar/LTP-III)",
    url: "https://www.herc.org.in/WriteReadData/Orders/O20260605.pdf",
    date: "2026-06-05",
  },
  {
    id: "herc-12-2026",
    title: "HERC order, Petition 12 of 2026 (HPPC: PM-KUSUM Component-A PPAs)",
    url: "https://www.herc.org.in/WriteReadData/Orders/O20260430A.pdf",
    date: "2026-04-30",
  },
  {
    id: "herc-28-2026",
    title: "HERC order, Petition 28 of 2026 (SJVN: 250 MW / 500 MWh battery storage in Haryana)",
    url: "https://www.herc.org.in/WriteReadData/Orders/O20260805A.pdf",
    date: "2026-08-05",
  },
  {
    id: "uperc-2273-2025",
    title: "UPERC order, Petition 2273 of 2025 (UPPCL: 300 MW solar PPA with MB Power (Madhya Pradesh))",
    url: "https://www.uperc.org/App_File/Pt-no-2273of2025UPPCL-25-08-2026-PDF825202654136PM.pdf",
    date: "2026-08-25",
  },
  {
    id: "uperc-2360-2026",
    title: "UPERC order, Petition 2360 of 2026 (110 MW Kanpur Dehat and Kanpur Nagar solar)",
    url: "https://www.uperc.org/App_File/Pt-no-2360of2026UPNEDA%2CUPPCL-13-07-2026-PDF713202644408PM.pdf",
    date: "2026-07-13",
  },
  {
    id: "uperc-2348-2026",
    title: "UPERC order, Petition 2348 of 2026 (5 MW solar, Mau)",
    url: "https://www.uperc.org/App_File/Pt-no-2348of2026UPNEDAandUPPCL-11-06-2026-PDF611202644041PM.pdf",
    date: "2026-06-11",
  },
  {
    id: "uperc-2392-2025",
    title: "UPERC order, Petition 2392 of 2025 (Coal India: 20 MW floating solar, Gorakhpur)",
    url: "https://www.uperc.org/App_File/Order2392_2026-pdf617202671500PM.pdf",
    date: "2026-06-17",
  },
  {
    id: "uperc-2412-2026",
    title: "UPERC order, Petition 2412 of 2026 (PM-KUSUM C-2 feeder solar PPAs)",
    url: "https://www.uperc.org/App_File/Pt-no-2412of2026UPNEDA%2CUPPCL-13-10-2026-PDF1013202664417PM.pdf",
    date: "2026-10-13",
  },
  {
    id: "kredl-oct-2026",
    title: "KREDL, RE progress: allotted, commissioned and balance capacity, InSTS and ISTS (October 2026)",
    url: "https://kredl.karnataka.gov.in/uploads/RE-ISTS-InSTS_1763111856.pdf",
    date: "2026-10-31",
  },
];

export type Route = "Open access / captive" | "Sells to the state DISCOM";

export type StateGridPlant = {
  state: "Haryana" | "Uttar Pradesh";
  developer: string;
  /** Parent group, only where the order itself names it. */
  group?: string;
  location: string;
  type: "Solar" | "Floating solar";
  mw: number;
  route: Route;
  status: string;
  source: string;
};

export const STATE_GRID_PLANTS: StateGridPlant[] = [
  // Haryana: open access and captive solar parks with HVPNL connectivity
  {
    state: "Haryana", developer: "Hexa Sun Energy Pvt. Ltd.", group: "Hexa Climate Solutions", location: "Jamal, Nathusari Chopta, Sirsa",
    type: "Solar", mw: 70, route: "Open access / captive",
    status: "Park commissioned. The developer told HERC about 56 MW built there by 15 captive users sat idle, waiting for connection agreements and meters.",
    source: "herc-47-2026",
  },
  {
    state: "Haryana", developer: "Hexa Renewable Solutions Pvt. Ltd.", group: "Hexa Climate Solutions", location: "Bhidola, Tosham, Bhiwani",
    type: "Solar", mw: 50, route: "Open access / captive",
    status: "Connectivity approved 12 Sep 2024. Completion date of 11 Oct 2025 passed; extension sought.",
    source: "herc-47-2026",
  },
  {
    state: "Haryana", developer: "FPEL Sustain Energy Pvt. Ltd.", location: "Ramnagar and Nuhainwali, Kalanwali, Sirsa",
    type: "Solar", mw: 70, route: "Open access / captive",
    status: "Connectivity approved for 50 MW (12 Mar 2025) and 20 MW more (24 Oct 2025). Completion dates 11 Apr 2026 and 23 Nov 2026; extension sought.",
    source: "herc-47-2026",
  },
  {
    state: "Haryana", developer: "Truere Solar Pvt. Ltd.", location: "Chilkani Dhab and Bhuratwala, Sirsa",
    type: "Solar", mw: 50, route: "Open access / captive",
    status: "Connectivity approved 19 Dec 2024. The developer told HERC its 132 kV line bay was built and ready for charging.",
    source: "herc-47-2026",
  },
  {
    state: "Haryana", developer: "Truere Green Pvt. Ltd.", location: "Chilkani Dhab and Bhuratwala, Sirsa",
    type: "Solar", mw: 50, route: "Open access / captive",
    status: "Connectivity approved 14 Aug 2025. Completion date 13 Sep 2026; extension sought.",
    source: "herc-47-2026",
  },
  {
    state: "Haryana", developer: "Urmiya Solar Pvt. Ltd.", location: "Dhudianwali, Rania, Sirsa",
    type: "Solar", mw: 50, route: "Open access / captive",
    status: "Connectivity approved 20 Dec 2024. The developer told HERC its 132 kV line bay was built and ready for charging.",
    source: "herc-47-2026",
  },
  {
    state: "Haryana", developer: "Clean Renewable Energy HR 1A Pvt. Ltd.", location: "Jalana and Jagmalwali, Kalanwali, Sirsa",
    type: "Solar", mw: 50, route: "Open access / captive",
    status: "Connectivity approved 14 Aug 2025. Completion date 13 Sep 2026; extension sought.",
    source: "herc-47-2026",
  },
  {
    state: "Haryana", developer: "CMES Power 2 Pvt. Ltd.", group: "Clean Max Enviro Energy Solutions", location: "Chormar and Salamkheda, Sirsa",
    type: "Solar", mw: 50, route: "Open access / captive",
    status: "50 MWac park connected at 132 kV; supplies captive users under green energy open access.",
    source: "herc-16-2026",
  },
  {
    state: "Haryana", developer: "GLS Aluminium Industries Pvt. Ltd.", location: "Not stated in the order",
    type: "Solar", mw: 12, route: "Open access / captive",
    status: "Connectivity approved 21 May 2025. Completion date 20 Mar 2026; extension sought.",
    source: "herc-47-2026",
  },
  {
    state: "Haryana", developer: "GLS Films Industries Pvt. Ltd.", location: "Not stated in the order",
    type: "Solar", mw: 12, route: "Open access / captive",
    status: "Connectivity approved 21 May 2025. Completion date 20 Mar 2026; extension sought.",
    source: "herc-47-2026",
  },
  {
    state: "Haryana", developer: "GLS Polyfilms Industries Pvt. Ltd.", location: "Not stated in the order",
    type: "Solar", mw: 12, route: "Open access / captive",
    status: "Connectivity approved 14 Aug 2025. Completion date 13 Jun 2026; extension sought.",
    source: "herc-47-2026",
  },
  {
    state: "Haryana", developer: "Avtar Steel Pvt. Ltd.", location: "Chack Kharij Bahu, Rewari",
    type: "Solar", mw: 9, route: "Open access / captive",
    status: "Captive plant built. HERC set out how pending open access applications must be processed.",
    source: "herc-53-2026",
  },
  {
    state: "Haryana", developer: "HPCL Renewable & Green Ltd.", location: "Not stated in the order",
    type: "Solar", mw: 6, route: "Open access / captive",
    status: "Connectivity approved 14 Nov 2024. Completion date 13 Sep 2025; extension sought.",
    source: "herc-47-2026",
  },
  {
    state: "Haryana", developer: "BSL Castings Pvt. Ltd.", location: "Bhojraj, Hisar",
    type: "Solar", mw: 6, route: "Open access / captive",
    status: "Captive plant built. HERC found HVPNL missed the 30-day deadline (connectivity was due by 6 May 2026) and ordered it to pay costs.",
    source: "herc-38-2026",
  },
  {
    state: "Haryana", developer: "Avaada Green HN Project Pvt. Ltd.", location: "Adampur, Hisar",
    type: "Solar", mw: 50, route: "Open access / captive",
    status: "HVPNL cancelled its final connectivity over captive status; HERC declined to restore it.",
    source: "herc-21-2025",
  },

  // Haryana: plants bid to sell to HPPC (RfS 123, plants to be built in Haryana)
  ...([
    ["Waaree Forever Energy Pvt. Ltd.", 140, 2.86],
    ["SAEL Industries Ltd.", 200, 2.88],
    ["Sindhu Farms Pvt. Ltd.", 100, 2.89],
    ["Galo Energy Pvt. Ltd.", 20, 2.93],
    ["Ultravibrant Solar Energy Pvt. Ltd.", 15, 2.97],
    ["SPS Solarmax Pvt. Ltd.", 10, 2.87],
    ["ADM Solar Infra Pvt. Ltd.", 10, 2.95],
  ] as const).map(([developer, mw, tariff]): StateGridPlant => ({
    state: "Haryana", developer, location: "Haryana (site not given in the order)", type: "Solar", mw, route: "Sells to the state DISCOM",
    status: `Won HPPC's auction at ₹${tariff.toFixed(2)}/kWh. HERC rejected HPPC's purchase on 5 Jun 2026.`,
    source: "herc-11-2026",
  })),

  // Uttar Pradesh: plants selling to UPPCL
  {
    state: "Uttar Pradesh", developer: "MB Power (Madhya Pradesh) Ltd.", location: "Talbehat, Lalitpur",
    type: "Solar", mw: 300, route: "Sells to the state DISCOM",
    status: "PPA with UPPCL approved at ₹2.57/kWh for 25 years. Connectivity at UPPTCL's 765/220 kV Talbehat substation.",
    source: "uperc-2273-2025",
  },
  {
    state: "Uttar Pradesh", developer: "Vedu Kanpur Dehat Solar Pvt. Ltd.", group: "Vedu Infrastructure", location: "Kanpur Dehat",
    type: "Solar", mw: 75, route: "Sells to the state DISCOM",
    status: "PPA with UPPCL (16 Jan 2026) approved at ₹2.65/kWh for 25 years.",
    source: "uperc-2360-2026",
  },
  {
    state: "Uttar Pradesh", developer: "Vedu Kanpur Nagar Solar Pvt. Ltd.", group: "Vedu Infrastructure", location: "Jainpur, Kanpur Nagar",
    type: "Solar", mw: 35, route: "Sells to the state DISCOM",
    status: "PPA with UPPCL (16 Jan 2026) approved at ₹2.71/kWh for 25 years.",
    source: "uperc-2360-2026",
  },
  {
    state: "Uttar Pradesh", developer: "Coal India Ltd.", location: "Chilwa Tal, Gorakhpur",
    type: "Floating solar", mw: 20, route: "Sells to the state DISCOM",
    status: "UPERC allowed it on a cost-plus basis; tariff to be set by CERC, then the PPA comes back for approval.",
    source: "uperc-2392-2025",
  },
  {
    state: "Uttar Pradesh", developer: "Nexgen Digital Infrastructures Pvt. Ltd.", location: "Saraisadi, Mau",
    type: "Solar", mw: 5, route: "Sells to the state DISCOM",
    status: "PPA with UPPCL (11 Sep 2025) approved at ₹2.24/kWh for 25 years, on UPNEDA land.",
    source: "uperc-2348-2026",
  },
];

/** Programmes whose plants are too small or too many to list (or are owned by individuals). */
export type StateGridScheme = { state: string; name: string; mw: string; detail: string; source: string };

export const STATE_GRID_SCHEMES: StateGridScheme[] = [
  {
    state: "Uttar Pradesh",
    name: "PM-KUSUM C-2 feeder solar",
    mw: "1,686 MW",
    detail: "Awarded at 566 substations, at ₹2.20 to ₹2.99/kWh; 496 PPAs placed before UPERC by Sep 2026. Small plants (from 0.5 MW) at substations, selling to UPPCL.",
    source: "uperc-2412-2026",
  },
  {
    state: "Haryana",
    name: "PM-KUSUM Component-A",
    mw: "126.8 MW",
    detail: "PPAs with 74 developers approved as a one-time measure at ₹3.11/kWh. Plants of up to 2 MW each, selling to HPPC.",
    source: "herc-12-2026",
  },
  {
    state: "Haryana",
    name: "Battery storage, 250 MW / 500 MWh",
    mw: "250 MW",
    detail: "Ministry of Power asked for a fresh combined tender for 530 MWh; re-tendering under way, developer not yet chosen.",
    source: "herc-28-2026",
  },
];

/** KREDL's own split of Karnataka capacity into state grid (InSTS) and ISTS, MW. */
export const KARNATAKA_INSTS = {
  asOf: "October 2026",
  source: "kredl-oct-2026",
  rows: [
    { type: "Solar (incl. rooftop, KUSUM-C)", allotted: 15978.09, commissioned: 9219.06, balance: 6759.03 },
    { type: "Wind", allotted: 7542.05, commissioned: 5684.59, balance: 1857.46 },
    { type: "Solar-wind hybrid", allotted: 1949.77, commissioned: 466.5, balance: 1483.27 },
    { type: "Co-generation", allotted: 2212.65, commissioned: 1731.16, balance: 481.49 },
    { type: "Biomass", allotted: 395.13, commissioned: 139.03, balance: 256.1 },
    { type: "Small hydro", allotted: 1174.96, commissioned: 943.84, balance: 231.12 },
    { type: "Waste to energy", allotted: 59, commissioned: 11.5, balance: 47.5 },
  ],
  total: { allotted: 29311.65, commissioned: 18195.68, balance: 11115.97 },
};

export const sourceById = (id: string) => STATE_GRID_SOURCES.find((s) => s.id === id)!;
