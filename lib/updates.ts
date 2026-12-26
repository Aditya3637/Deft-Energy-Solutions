/**
 * The Power Cost Tracker: short, sourced entries on tariff orders, open access
 * rules, policies and incentives that move a business's power bill. Also the
 * monthly newsletter and LinkedIn post. Nothing goes in without a primary (or
 * named secondary) source and a checked date. Newest first is computed.
 */
export type Update = {
  id: string;
  date: string; // ISO date the change was issued or took effect
  state: "Haryana" | "Maharashtra" | "Uttar Pradesh" | "Tamil Nadu" | "Karnataka" | "All India";
  kind: "Tariff" | "Open access" | "Policy" | "Incentive";
  title: string;
  whatChanged: string;
  whoItAffects: string;
  whatToDo: string;
  source: { label: string; url: string };
  checked: string;
  guideSlug?: string;
};

const UPDATES_RAW: Update[] = [
  {
    id: "merc-msedcl-post-remand-2026-03",
    date: "2026-03-25",
    state: "Maharashtra",
    kind: "Tariff",
    title: "MERC's final MSEDCL tariff order after the court remand: FY 2026-27 rates confirmed, peak premium shown at +20%",
    whatChanged:
      "The Bombay High Court set aside MERC's June 2025 review order on 3 November 2025. MERC's fresh order of 25 March 2026 keeps the FY 2026-27 rates (HT industry ₹8.44/kVAh and HT commercial ₹13.72/kVAh energy, ₹0.81 wheeling at 11–33 kV, ₹650/kVA demand charge), removes the night rebate, gives −15% (Apr–Sep) or −25% (Oct–Mar) in 09:00–17:00, and shows +20% for 17:00–24:00. Hotels with lodging stay commercial.",
    whoItAffects: "All MSEDCL HT and LT industrial and commercial consumers, and hotels that expected the industrial tariff.",
    whatToDo: "Check the peak-hour percentage on your bill against Table 8, and move flexible load into 09:00–17:00, where winter units are 25% cheaper.",
    source: { label: "MERC order, Case No. 75 of 2025 (post-remand), 25 Mar 2026", url: "https://www.mahadiscom.in/wp-content/uploads/2026/07/Tariff-Order_Case-No.-75-of-2025-dated-25th-March-2026.pdf" },
    checked: "2026-12-11",
    guideSlug: "msedcl-tariff-2026-27",
  },
  {
    id: "haryana-night-concession-2026-27",
    date: "2026-11-01",
    state: "Haryana",
    kind: "Tariff",
    title: "Haryana's winter night concession is open until March",
    whatChanged:
      "HT consumers who opt in pay ₹4.25 per kVAh (11/33 kV) or ₹3.75 per kVAh (66 kV and above) for extra units drawn 10 pm to 5:30 am on DHBVN (Sales Circular D-13/2026), November to 31 March 2027, above the same month last year. A time-of-day capable smart meter is required.",
    whoItAffects: "HT consumers on DHBVN and UHBVN, including furnaces, that can add night load.",
    whatToDo: "On DHBVN, apply to your SDO (Op); decisions are due within three days. UHBVN consumers: check UHBVN's own circular for slots.",
    source: { label: "DHBVN Sales Circular D-13/2026 (6 Nov 2026)", url: "https://dhbvn.org.in/staticContent/saleregulation/salecircular/circular2026/SC_D_2026-13.pdf" },
    checked: "2026-11-30",
    guideSlug: "haryana-night-concession",
  },
  {
    id: "herc-geoa-shared-feeder",
    date: "2026-10-15",
    state: "Haryana",
    kind: "Open access",
    title: "Green open access allowed for consumers not on independent feeders",
    whatChanged:
      "HERC ruled that consumers of 100 kW and above on a shared feeder can get green energy open access if they accept the DISCOM's system constraints and power-cut restrictions. The order governs all pending applications.",
    whoItAffects: "Haryana businesses of 100 kW+ whose open access application was stuck on feeder grounds.",
    whatToDo: "If your application is pending, ask the DISCOM to process it under the 15 October 2026 order.",
    source: { label: "HERC order in Petition 53 of 2026 (15 Oct 2026)", url: "http://www.herc.org.in/WriteReadData/Orders/O20261015.pdf" },
    checked: "2026-11-28",
    guideSlug: "haryana",
  },
  {
    id: "ists-waiver-50pc",
    date: "2026-07-01",
    state: "All India",
    kind: "Open access",
    title: "New solar and wind projects now pay 50% of ISTS charges",
    whatChanged:
      "Projects commissioned from 1 July 2026 to 30 June 2027 pay 50% of inter-state transmission charges, up from 25% the year before. Full charges apply after June 2028.",
    whoItAffects: "Buyers sourcing inter-state renewable power through open access.",
    whatToDo: "Ask any supplier for the commissioning date of the plant your power comes from; it fixes the ISTS share for 25 years.",
    source: { label: "PIB: Ministry of New and Renewable Energy on ISTS waiver", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2241170" },
    checked: "2026-11-28",
    guideSlug: "ists-waiver-phase-out",
  },
  {
    id: "haryana-gcc-policy-2026",
    date: "2026-05-27",
    state: "Haryana",
    kind: "Incentive",
    title: "Haryana GCC Policy 2026: electricity charges count as reimbursable OPEX",
    whatChanged:
      "OPEX support reimburses eligible expenditure including electricity charges: 50% for 5 years in Gurugram outside TOD zones, 65% for 7 years in TOD zones, 65% for 9 years in other districts, within annual ceilings.",
    whoItAffects: "GCCs starting commercial operations in Haryana on or after 1 January 2026.",
    whatToDo: "Keep monthly electricity bills and units in claim-ready form from day one.",
    source: { label: "Grant Thornton: Haryana GCC Policy 2026 (12 Jun 2026)", url: "https://www.grantthornton.in/globalassets/1.-member-firms/india/assets/pdfs/alerts/haryana-global-capability-centres-policy-2026.pdf" },
    checked: "2026-11-28",
    guideSlug: "it-ites-industrial-tariff",
  },
  {
    id: "tnerc-tariff-fy27-unchanged",
    date: "2026-12-07",
    state: "Tamil Nadu",
    kind: "Tariff",
    title: "TNERC keeps Tamil Nadu business tariffs unchanged for 2026-27",
    whatChanged: "TNERC's order of 7 Dec 2026 (effective 1 Jul 2026) worked out a 3.48% inflation-linked rise, but the state government absorbed it for subsidised categories and deferred it for the rest. HT industry and IT services stay at ₹7.50 per kWh and HT commercial at ₹9.40, each plus ₹608 per kVA a month.",
    whoItAffects: "Every TNPDCL business consumer, HT and LT.",
    whatToDo: "Budget at the July 2025 rates for this year. Check two things on your bill: that IT services are on HT I, not commercial HT III, and that power factor stays at 0.90 or above.",
    source: { label: "TNERC Suo-motu Order No. 7 of 2026 (7 Dec 2026), pp. 13–19", url: "https://www.tnerc.tn.gov.in/Orders/files/TO-Suo-motu%20O071220261822.pdf" },
    checked: "2026-12-26",
    guideSlug: "tnpdcl-tariff-2026-27",
  },
  {
    id: "herc-additional-surcharge-109",
    date: "2026-12-15",
    state: "Haryana",
    kind: "Open access",
    title: "HERC cuts additional surcharge to ₹1.09 per unit",
    whatChanged: "From 15 Dec 2026, open access consumers in DHBVN and UHBVN areas pay an additional surcharge of ₹1.09 per kWh, down from ₹1.37, until HERC revises it. Captive users stay exempt.",
    whoItAffects: "Haryana businesses buying power from a third party through open access.",
    whatToDo: "Re-price third-party open access quotes: on our 11 kV example the landed cost falls from ₹7.39 to ₹7.11 a unit, still above the ₹6.95 DISCOM energy charge. Captive and group captive still come out cheapest.",
    source: { label: "HERC order of 15 Dec 2026 (Petitions 70 and 75 of 2026)", url: "http://www.herc.org.in/WriteReadData/Orders/O20261215.pdf" },
    checked: "2026-12-26",
    guideSlug: "haryana",
  },
  {
    id: "herc-additional-surcharge-137",
    date: "2026-04-30",
    state: "Haryana",
    kind: "Open access",
    title: "HERC sets additional surcharge at ₹1.37 per unit",
    whatChanged: "Open access consumers in DHBVN and UHBVN areas pay an additional surcharge of ₹1.37 per kWh; captive users are exempt.",
    whoItAffects: "Haryana businesses buying power from a third party through open access.",
    whatToDo: "Re-check the landed cost of any third-party open access quote; captive or group captive may now beat it.",
    source: { label: "DHBVN Sales Circular D-06/2026 (citing HERC order of 30 Apr 2026)", url: "https://dhbvn.org.in/staticContent/saleregulation/salecircular/circular2026/SC_D_2026-06.pdf" },
    checked: "2026-11-28",
    guideSlug: "haryana",
  },
  {
    id: "group-captive-rules-2026",
    date: "2026-04-01",
    state: "All India",
    kind: "Policy",
    title: "Group captive proportionality rules take effect",
    whatChanged:
      "Under the Electricity (Amendment) Rules, 2026, the 26% ownership and 51% consumption tests are checked on aggregate consumption, with each member's benefit capped at its proportionate entitlement (members holding 26%+ exempt).",
    whoItAffects: "Businesses in, or planning, a group captive solar or wind project.",
    whatToDo: "Check your share of consumption against your equity before the financial year closes.",
    source: { label: "pv magazine India: Electricity (Amendment) Rules, 2026", url: "https://www.pv-magazine-india.com/2026/03/31/reforming-captive-power-in-india-key-changes-under-the-electricity-amendment-rules-2026" },
    checked: "2026-11-28",
    guideSlug: "group-captive-2026-rules",
  },
  {
    id: "herc-tariff-fy27-unchanged",
    date: "2026-03-25",
    state: "Haryana",
    kind: "Tariff",
    title: "HERC keeps 2026-27 tariffs unchanged",
    whatChanged: "Retail tariffs for DHBVN and UHBVN stay at 2025-26 levels from 1 April 2026: HT supply at 11 kV ₹6.95 per kVAh plus ₹290 per kVA per month. EV charging stations on LT now pay the LT cost of supply (₹7.48 per unit in DHBVN's schedule), with no fixed charge.",
    whoItAffects: "Every business on DHBVN or UHBVN.",
    whatToDo: "With rates flat, the savings are in your bill: contract demand, power factor and the night concession.",
    source: { label: "HERC tariff order FY 2026-27 (25 Mar 2026)", url: "https://herc.gov.in/WriteReadData/Orders/O2026250325.pdf" },
    checked: "2026-12-11",
    guideSlug: "haryana",
  },
  {
    "id": "almm-list-ii-open-access-deadline",
    "date": "2026-07-18",
    "state": "All India",
    "kind": "Policy",
    "title": "Open-access and rooftop solar must use Indian-made cells from 1 January 2027",
    "whatChanged": "MNRE's office memorandum of 18 July 2026 lets net-metering and open-access renewable projects commission with imported solar cells only until 31 December 2026. Projects commissioned after that must use cells from ALMM List-II. MNRE says there will be no blanket extension.",
    "whoItAffects": "Businesses signing rooftop (net-metered), captive, group captive or third-party open-access solar deals whose plants commission in 2027.",
    "whatToDo": "Get the developer's expected commissioning date and a written price for both cases, and check who carries the extra cost if commissioning slips past 31 December.",
    "source": {
      "label": "MNRE OM No. 283/53/2026-GRID SOLAR, 18 Jul 2026",
      "url": "https://cdnbbsr.s3waas.gov.in/s3716e1b8c6cd17b771da77391355749f3/uploads/2026/07/202607181895863474.pdf"
    },
    "checked": "2026-12-14",
    "guideSlug": "31-december-2026-solar-deadline"
  },
];

export const UPDATES: Update[] = [...UPDATES_RAW].sort((a, b) => b.date.localeCompare(a.date));

/** "2026-11" → entries dated in that month. */
export function monthKey(iso: string) {
  return iso.slice(0, 7);
}
export const MONTHS: string[] = Array.from(new Set(UPDATES.map((u) => monthKey(u.date))));

export function monthLabel(key: string) {
  return new Date(`${key}-01`).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
}
