/**
 * The public knowledge hub: plain-English guides to the rules that move a
 * business's power bill. Every factual claim carries a source, and every
 * guide a "checked" date — regulations change, so re-check before re-dating.
 * To publish a new guide, add an entry here; the hub and the page pick it up.
 */
import type { ImageKey } from "@/lib/images";

export type GuideBlock =
  | { kind: "p"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "table"; head: string[]; rows: string[][] }
  | { kind: "note"; text: string };

export type Guide = {
  slug: string;
  title: string;
  summary: string;
  topic: "State guide" | "Policy" | "Tariff" | "Buying power";
  checked: string; // ISO date the facts were last verified
  image?: ImageKey; // header photo from lib/images.ts
  sections: { heading: string; blocks: GuideBlock[] }[];
  sources: { label: string; url: string }[];
  /** Short questions and answers, shown on the page and sent to search engines as FAQ data. */
  faq?: { q: string; a: string }[];
  /** Search-result title and description when they should differ from the on-page title and summary. */
  metaTitle?: string;
  metaDescription?: string;
};

export const GUIDES: Guide[] = [
  {
    slug: "haryana-night-concession",
    image: "gurugramNight",
    metaTitle: "Haryana night concession 2026-27: ₹4.25/kVAh night power for HT units (DHBVN, UHBVN)",
    metaDescription:
      "HT units in Haryana can pay ₹4.25/kVAh instead of ₹6.95 for extra night units, November to March. Who qualifies, the lesser-of rule, the smart meter and how to opt in.",
    title: "Haryana's winter night concession 2026-27: who can claim ₹4.25 power, and how",
    summary:
      "From November to March, HT consumers on DHBVN and UHBVN can pay ₹4.25 per kVAh (₹3.75 at 66 kV and above) for extra night-time units. How it's calculated, the catch, and how to apply.",
    topic: "State guide",
    checked: "2026-11-30",
    sections: [
      {
        heading: "The scheme in one paragraph",
        blocks: [
          {
            kind: "p",
            text: "HERC's tariff order for 2026-27 continues an optional concessional tariff for extra night-time power from November to March, and lets the DISCOMs set the hours. For this season DHBVN has set the night window at 10 pm to 5:30 am (Sales Circular D-13/2026, 6 November 2026), for units above your normal consumption in the same month of the previous year. It is open to HT supply consumers (HT industry including arc furnaces, HT non-domestic and bulk supply) who opt in, and it ends on 31 March 2027 unless HERC extends it. UHBVN has issued its own circular for its area; check its slots before applying.",
          },
          {
            kind: "table",
            head: ["Supply voltage", "Concessional rate (night, extra units)", "Normal HT rate"],
            rows: [
              ["11 kV or 33 kV", "₹4.25 per kVAh", "₹6.95 (11 kV) / ₹6.85 (33 kV) per kVAh"],
              ["66 kV and above", "₹3.75 per kVAh", "₹6.75 (66/132 kV) per kVAh"],
            ],
          },
          {
            kind: "note",
            text: "The concessional rate excludes fuel surcharge adjustment, electricity duty and municipal tax, which are charged on top. The DISCOMs can set the exact slots and months depending on power availability, after publicising them, so check your DISCOM's notice for the current season.",
          },
        ],
      },
      {
        heading: "The catch: shifting load isn't enough",
        blocks: [
          {
            kind: "p",
            text: "The units that get the concession are the lesser of two numbers over the billing cycle: the increase in your night-time consumption (10 pm to 5:30 am on DHBVN this season), and the increase in your total consumption (all 24 hours), both compared with the same month of the previous year. The DISCOM fixes your base consumption case by case, allowing for seasonality and any load or contract demand change.",
          },
          {
            kind: "list",
            items: [
              "Move a day shift to night with the same total output: night units rise, total units don't, so the concession is zero.",
              "Add a night shift or extra night production: both numbers rise, and the smaller increase is billed at the concessional rate.",
              "So the scheme rewards new night production, not rescheduling. It suits plants with spare capacity and orders to fill.",
            ],
          },
        ],
      },
      {
        heading: "Worked example (illustrative)",
        blocks: [
          {
            kind: "p",
            text: "An 11 kV plant used 4,00,000 kVAh in December last year. This December it adds a partial night shift: night units rise by 60,000 kVAh and total units by 50,000 kVAh. The concession applies to the lesser figure, 50,000 kVAh, which is billed at ₹4.25 instead of ₹6.95.",
          },
          {
            kind: "table",
            head: ["Item", "Amount"],
            rows: [
              ["Units eligible (lesser of 60,000 and 50,000)", "50,000 kVAh"],
              ["Saving per unit (₹6.95 − ₹4.25)", "₹2.70"],
              ["Saving for the month, before duty and taxes", "₹1,35,000"],
            ],
          },
        ],
      },
      {
        heading: "How to apply",
        blocks: [
          {
            kind: "list",
            items: [
              "You need a smart meter that records consumption by time slot. Trivector meters are not smart meters, though DHBVN says ToD can work with existing HT trivector meters used for AMR. If your meter isn't compliant, you can buy one from a DHBVN-empanelled firm and hand it to your SDO (Op); the XEN (Op) must have it installed within ten days.",
              "On DHBVN, apply to your SDO (Op). It forwards the application the same day, and the decision must reach you within three days.",
              "Billing at the concessional rate starts from the billing period after your application is accepted.",
              "Once you opt in, you stay on the scheme until 31 March 2027.",
              "DHBVN can stop taking new applications if it runs short of power margin, and can curtail the scheme on one week's notice, so apply early in the season.",
            ],
          },
          {
            kind: "note",
            text: "On DHBVN this season, peak hours are 6:30 pm to 10 pm, billed at normal energy charges plus applicable peak load exemption charges, so extra evening load can cost more, not less.",
          },
        ],
      },
    ],
    sources: [
      { label: "DHBVN Sales Circular D-13/2026 (6 Nov 2026): ToD / night-time concessional tariff for FY 2026-27", url: "https://dhbvn.org.in/staticContent/saleregulation/salecircular/circular2026/SC_D_2026-13.pdf" },
      { label: "HERC tariff order for FY 2026-27 (25 March 2026), section 10.1 ToD / night-time concessional tariff", url: "https://herc.gov.in/WriteReadData/Orders/O2026250325.pdf" },
      { label: "DHBVN Sales Circular D-06/2026: schedule of tariff for FY 2026-27", url: "https://dhbvn.org.in/staticContent/saleregulation/salecircular/circular2026/SC_D_2026-06.pdf" },
    ],
  },
  {
    slug: "haryana",
    image: "gurugramPanorama",
    title: "Haryana: what businesses pay for power in 2026-27, and how to pay less",
    summary:
      "DHBVN and UHBVN tariffs, open access charges, the night-time concession, rooftop limits and the levers that actually move a Haryana bill.",
    topic: "State guide",
    checked: "2026-12-26",
    sections: [
      {
        heading: "Who supplies you",
        blocks: [
          {
            kind: "p",
            text: "Haryana has two DISCOMs. Dakshin Haryana Bijli Vitran Nigam (DHBVN) serves the south, including Gurugram, Faridabad, Hisar and Rewari. Uttar Haryana Bijli Vitran Nigam (UHBVN) serves the north, including Panipat, Sonipat, Karnal, Rohtak and Panchkula. Both charge the same tariff, set by the Haryana Electricity Regulatory Commission (HERC). For 2026-27, HERC kept tariffs unchanged from 2025-26 (order dated 25 March 2026, effective 1 April 2026).",
          },
        ],
      },
      {
        heading: "The tariff, 2026-27",
        blocks: [
          {
            kind: "table",
            head: ["Connection", "Energy charge", "Fixed charge"],
            rows: [
              ["HT supply, 11 kV", "₹6.95 per kVAh", "₹290 per kVA of contract demand per month"],
              ["HT supply, 33 kV", "₹6.85 per kVAh", "₹290 per kVA per month"],
              ["HT supply, 66 / 132 kV", "₹6.75 per kVAh", "₹290 per kVA per month"],
              ["HT supply, 220 kV", "₹6.70 per kVAh", "₹290 per kVA per month"],
              ["LT supply, up to 10 kW", "₹6.45 per kVAh", "₹100 per kW per month"],
              ["LT supply, 10–20 kW", "₹6.80 per kVAh", "₹100 per kW per month"],
              ["LT supply, 20–50 kW", "₹6.60 per kVAh", "₹250 per kW per month"],
            ],
          },
          {
            kind: "list",
            items: [
              "Commercial (non-domestic) connections above 50 kW are on the same HT supply tariff as industry. There is no separate, higher commercial rate to escape.",
              "Billing is in kVAh, not kWh. Poor power factor directly inflates the units you pay for.",
              "Electricity duty, municipal tax and the fuel surcharge adjustment (FSA) are charged on top of these rates.",
              "Consumers on prepaid smart meters get a 5% rebate on both fixed and energy charges.",
            ],
          },
        ],
      },
      {
        heading: "Five levers on a Haryana bill",
        blocks: [
          {
            kind: "list",
            items: [
              "Right-size contract demand. At ₹290 per kVA per month, 100 kVA you never use costs ₹3.48 lakh a year. Offices and commercial buildings merged into HT supply without a declared contract demand are charged fixed charges on their full sanctioned load, so check what your connection is billed on.",
              "Fix power factor. Because Haryana bills in kVAh, capacitor banks or an APFC panel that bring power factor close to 1 cut the billed units directly.",
              "Use the night-time concession. HT consumers who opt in pay ₹4.25 per kVAh (11/33 kV) or ₹3.75 per kVAh (66 kV and above) for extra units drawn at night (10 pm to 5:30 am on DHBVN this season), from November to March, above the same month of the previous year. You need a time-of-day capable smart meter; on DHBVN, apply to your SDO (Op) for a decision within three days.",
              "Move to a prepaid smart meter for the 5% rebate.",
              "Watch the evening peak. DHBVN treats 6:30 pm to 10 pm as peak hours from November to March, where peak load exemption charges apply to connections that use them; shifting load out of this window is usually the cheapest saving after the night concession.",
            ],
          },
        ],
      },
      {
        heading: "Open access in Haryana",
        blocks: [
          {
            kind: "p",
            text: "Under HERC's Green Energy Open Access Regulations, 2023 (amended February 2025), a consumer with 100 kW or more can buy green power from someone other than the DISCOM. The 100 kW can be one connection or several connections in the same DISCOM operation division added together. Captive consumers have no limit on the power they take this way. If you are not on an independent feeder, you can still get open access by accepting the DISCOM's system constraints and power-cut restrictions; HERC confirmed this for all pending applications in an order of 15 October 2026.",
          },
          {
            kind: "table",
            head: ["Charge (2026-27)", "Rate"],
            rows: [
              ["Wheeling, HT", "₹0.73 per kWh"],
              ["Wheeling, LT", "₹0.94 per kWh"],
              ["Cross-subsidy surcharge, HT supply", "₹1.45 per kWh"],
              ["Cross-subsidy surcharge, LT supply", "₹1.18 per kWh"],
              ["Additional surcharge", "₹1.09 per kWh from 15 Dec 2026 (HERC order of 15 Dec 2026, Petitions 70 and 75 of 2026; was ₹1.37 from 30 Apr 2026); captive users exempt"],
              ["Intra-state transmission, short-term open access", "₹0.34 per kWh"],
              ["Distribution network cost, consumers at 66 kV and above", "₹0.45 per kWh"],
            ],
          },
          {
            kind: "note",
            text: "Losses, banking, scheduling and deviation charges come on top. The national Green Energy Open Access Rules, 2022 say additional surcharge shall not apply to green open access consumers who pay fixed charges; how that is applied in Haryana should be confirmed for each case before you sign.",
          },
        ],
      },
      {
        heading: "Worked example: is solar open access worth it at 11 kV?",
        blocks: [
          {
            kind: "p",
            text: "Illustrative only. Assume solar power at ₹3.50 per unit delivered to the state grid, and compare against the DISCOM energy charge of ₹6.95. Fixed charges on the contract demand you keep are payable either way, and losses and banking are left out.",
          },
          {
            kind: "table",
            head: ["Structure", "Power + charges (₹/unit)", "Saving vs ₹6.95"],
            rows: [
              ["Third-party, additional surcharge applies", "3.50 + 0.73 + 1.45 + 1.09 + 0.34 = 7.11", "None (costs ₹0.16 more)"],
              ["Third-party, additional surcharge not applied", "3.50 + 0.73 + 1.45 + 0.34 = 6.02", "About ₹0.93"],
              ["Captive or group captive (no CSS, no additional surcharge)", "3.50 + 0.73 + 0.34 = 4.57", "About ₹2.38"],
            ],
          },
          {
            kind: "p",
            text: "In Haryana the structure of the deal matters more than the power price. The same solar plant can lose you money as a plain third-party supply and save over ₹2 a unit as captive. That is why we model every structure before recommending one.",
          },
        ],
      },
      {
        heading: "Rooftop solar and green tariff",
        blocks: [
          {
            kind: "list",
            items: [
              "Rooftop and on-site solar is under HERC's net and gross metering regulations of 2021. In a September 2026 case, HERC held a large project to the 500 kW net-metering ceiling and directed gross metering for the larger system.",
              "A draft 2025 amendment proposes paying for surplus exported units at 75% of the last SECI solar tariff, settled each April–March. It is a draft until notified.",
              "Net metering is not available to open access consumers.",
              "If you only need green power on paper for ESG reporting, the DISCOM's green tariff costs ₹0.88 per unit above your normal tariff.",
            ],
          },
        ],
      },
    ],
    sources: [
      { label: "DHBVN Sales Circular D-06/2026: schedule of tariff for FY 2026-27", url: "https://dhbvn.org.in/staticContent/saleregulation/salecircular/circular2026/SC_D_2026-06.pdf" },
      { label: "HERC tariff order for FY 2026-27 (25 March 2026)", url: "https://herc.gov.in/WriteReadData/Orders/O2026250325.pdf" },
      { label: "HERC Green Energy Open Access Regulations, 1st Amendment 2025 (gazette)", url: "https://herc.gov.in/WriteReadData/Pdf/R20250225.pdf" },
      { label: "HERC order of 15 October 2026 on green open access for consumers not on independent feeders", url: "http://www.herc.org.in/WriteReadData/Orders/O20261015.pdf" },
      { label: "HERC order of 15 Dec 2026 (Petitions 70 and 75 of 2026): additional surcharge ₹1.09/kWh", url: "http://www.herc.org.in/WriteReadData/Orders/O20261215.pdf" },
      { label: "SolarQuarter: HERC holds 500 kW net-metering ceiling, orders gross metering", url: "https://solarquarter.com/2026/09/22/herc-rejects-1412-kw-net-metering-relaxation-orders-gross-metering-for-svsu-solar-project-in-haryana/" },
      { label: "HERC draft 2nd amendment to rooftop solar regulations (2025)", url: "https://herc.gov.in/WriteReadData/Pdf/D20250709.pdf" },
      { label: "Ministry of Power: Green Energy Open Access Rules, 2022", url: "https://merc.gov.in/wp-content/uploads/2022/07/Electricity-Promoting-RE-through-Green-Energy-OA-_Rules_2022-1.pdf" },
    ],
  },
  {
    slug: "which-clean-power-deal-fits",
    image: "wind2",
    title: "Solar, wind, hybrid, battery or the exchange: which power deal fits your plant?",
    summary:
      "Six ways a business can buy cheaper or greener power in India, what each costs today, and the load profile each one suits.",
    topic: "Buying power",
    checked: "2026-11-28",
    sections: [
      {
        heading: "Start from your load, not the technology",
        blocks: [
          {
            kind: "p",
            text: "Solar only produces in the day. If your plant runs two or three shifts, a solar-only deal covers a third to a half of your units, and the rest still comes from the DISCOM at full tariff. The right deal is the one that matches the hours you actually use power.",
          },
        ],
      },
      {
        heading: "The options, side by side",
        blocks: [
          {
            kind: "table",
            head: ["Option", "Best for", "Indicative price (ex-busbar, ₹/unit)"],
            rows: [
              ["Solar (open access or captive)", "Day-shift plants, offices, cold storage with daytime load", "3.00 – 4.50"],
              ["Wind", "Night and monsoon-heavy load; complements solar", "4.50 – 5.50"],
              ["Solar + wind hybrid", "Two-shift plants wanting a flatter supply profile", "4.50 – 5.50"],
              ["Solar + battery (80:20)", "Plants with an evening peak or high peak-hour (ToD) charges", "5.00 – 7.00"],
              ["Round-the-clock (RTC) renewable", "24×7 process industry that needs firm supply", "about 5.25 (SECI auction, 2026)"],
              ["Power exchange (IEX day-ahead, real-time, green)", "Large buyers with flexible or shiftable load", "Varies every 15 minutes"],
            ],
          },
          {
            kind: "note",
            text: "Prices are indicative 15-year ex-busbar levels reported for projects above 100 MW in September 2026, and an August 2026 SECI auction for RTC. Your landed cost adds transmission, wheeling, cross-subsidy surcharge, banking and scheduling charges, which differ by state. That landed figure is what we compare against your DISCOM tariff.",
          },
        ],
      },
      {
        heading: "Three questions that decide it",
        blocks: [
          {
            kind: "list",
            items: [
              "How many hours a day, and which hours, does your plant draw power? (Your 15-minute meter data answers this.)",
              "What is your connected load? Green energy open access starts at 100 kW; conventional open access usually needs 1 MW or more.",
              "Can you commit for 10–25 years? Long contracts get the lowest prices; the exchange suits buyers who want no lock-in.",
            ],
          },
        ],
      },
    ],
    sources: [
      {
        label: "S&P Global: India PPA market shifts toward hybrid and BESS-backed projects (Sept 2026)",
        url: "https://www.spglobal.com/energy/en/news-research/latest-news/energy-transition/092526-india-ppa-market-shifts-toward-hybrid-and-bess-backed-projects-amid-grid-risks",
      },
      { label: "PV Tech: SECI awards 1 GW RTC tender at ₹5.25–5.26/kWh", url: "https://www.pv-tech.org/seci-awards-1gw-rtc-tender-at-tariffs-of-inr-5-25-5-26-kwh/" },
    ],
  },
  {
    slug: "ists-waiver-phase-out",
    image: "transmission",
    metaTitle: "ISTS waiver phase-out schedule: 25% steps to June 2028, and what it costs you",
    metaDescription:
      "Inter-state transmission charges return in 25% steps until June 2028. The year-by-year schedule, which projects keep the waiver, and how it changes open access deals.",
    title: "The ISTS waiver is ending: what it means for your open access deal",
    summary:
      "Inter-state transmission charges are coming back in 25% steps until June 2028. Here is the schedule and how it changes which deals make sense.",
    topic: "Policy",
    checked: "2026-11-28",
    sections: [
      {
        heading: "What the waiver was",
        blocks: [
          {
            kind: "p",
            text: "Solar and wind power moved across state lines on the inter-state transmission system (ISTS) used to pay no ISTS charges, which made cheap Rajasthan or Gujarat solar competitive almost anywhere. That waiver is now being withdrawn in steps, based on when the generating project is commissioned.",
          },
        ],
      },
      {
        heading: "The schedule",
        blocks: [
          {
            kind: "table",
            head: ["Project commissioned", "Share of ISTS charges payable"],
            rows: [
              ["On or before 30 June 2025", "0% (full waiver, for 25 years)"],
              ["1 July 2025 – 30 June 2026", "25%"],
              ["1 July 2026 – 30 June 2027", "50%"],
              ["1 July 2027 – 30 June 2028", "75%"],
              ["After 30 June 2028", "100%"],
            ],
          },
          {
            kind: "p",
            text: "Battery storage co-located with a renewable plant and charged from it keeps a 100% waiver for projects commissioned up to 30 June 2028, subject to conditions in the Ministry of Power order.",
          },
        ],
      },
      {
        heading: "What it means for a buyer",
        blocks: [
          {
            kind: "list",
            items: [
              "Capacity from projects already commissioned with the full waiver is worth more. Ask any supplier which project your power comes from and its commissioning date.",
              "For new projects, intra-state supply (a plant in your own state) gets relatively more attractive as inter-state charges return.",
              "Solar plus co-located battery keeps its waiver longer, which helps plants with evening peaks.",
            ],
          },
        ],
      },
    ],
    sources: [
      { label: "PIB: Ministry of New and Renewable Energy release on ISTS waiver", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2241170" },
      { label: "Mercom: ISTS charges to be levied on solar and wind projects", url: "https://mercomindia.com/ists-charges-levied-solar-wind/" },
    ],
  },
  {
    slug: "green-energy-open-access-who-qualifies",
    image: "wind",
    title: "Green energy open access: who qualifies, and what you pay on top",
    summary:
      "Since the 2022 rules, a business with 100 kW of load can buy green power from someone other than its DISCOM. What the threshold means and the charges to watch.",
    topic: "Policy",
    checked: "2026-11-28",
    sections: [
      {
        heading: "The 100 kW threshold",
        blocks: [
          {
            kind: "p",
            text: "The Green Energy Open Access Rules, 2022 brought the minimum for buying renewable power through open access down to 100 kW of contracted demand or sanctioned load. States implement this through their own regulations. Conventional (non-green) open access usually still needs 1 MW or more.",
          },
          {
            kind: "p",
            text: "Haryana, for example, allows green energy open access for consumers with at least 100 kW under its HERC regulations of 2023.",
          },
        ],
      },
      {
        heading: "The charges on top of the power price",
        blocks: [
          {
            kind: "list",
            items: [
              "Transmission and wheeling charges, for using the grid",
              "Cross-subsidy surcharge (CSS), which compensates the DISCOM for the subsidised consumers it still serves",
              "Additional surcharge, where the state levies one",
              "Banking charges, for storing surplus units with the DISCOM to use later",
              "Standby, scheduling, application and deviation charges",
            ],
          },
          {
            kind: "p",
            text: "These charges are where most open access deals win or lose. Two suppliers quoting the same power price can give very different landed costs depending on the state and how banking is used.",
          },
        ],
      },
      {
        heading: "Examples of how states differ",
        blocks: [
          {
            kind: "table",
            head: ["State", "Notable rule"],
            rows: [
              ["Rajasthan (2025 regulations)", "CSS capped at 20% of the average cost of supply; captive renewable plants can be up to 200% of contract demand; banking up to 100% of contract demand"],
              ["Tamil Nadu (2025 regulations)", "Banking only for intra-state supply, at 8% charged in kind, with no carry-forward beyond a month (older wind projects excepted)"],
              ["Haryana (2023 regulations)", "Eligible from 100 kW; charges set by the HERC green open access regulations"],
            ],
          },
          {
            kind: "note",
            text: "Charges are revised in each state's tariff orders. We check the current order for your state and DISCOM before quoting a landed cost.",
          },
        ],
      },
    ],
    sources: [
      { label: "Renewable Watch: HERC notifies Green Open Access Regulations", url: "https://renewablewatch.in/2023/04/27/herc-notifies-green-open-access-regulations/" },
      { label: "K&S Partners: Rajasthan Green Energy Open Access Regulations 2025", url: "https://ksandk.com/newsletter/rajasthan-releases-green-energy-open-access-regulations-2025/" },
      { label: "Mercom: Tamil Nadu notifies Green Energy Open Access Regulations, 2025", url: "https://www.mercomindia.com/tamil-nadu-notifies-green-energy-open-access-regulations-2025" },
    ],
  },
  {
    slug: "it-ites-industrial-tariff",
    image: "gurugramNight",
    metaTitle: "IT/ITeS and GCC electricity benefits by state: industrial tariff, duty, subsidy (2026)",
    metaDescription:
      "Haryana’s GCC Policy 2026 reimburses 50–65% of eligible costs including electricity; Maharashtra subsidises ₹1–2/unit for eligible GCCs. State-by-state power benefits for IT offices and GCCs, with sources.",
    title: "IT/ITeS offices and GCCs: the electricity benefits your state offers",
    summary:
      "Industrial instead of commercial tariff, electricity duty exemptions, per-unit power subsidies and electricity-bill reimbursement under the new GCC policies, state by state.",
    topic: "Tariff",
    checked: "2026-11-28",
    sections: [
      {
        heading: "Why IT and GCC sites leave money on the table",
        blocks: [
          {
            kind: "p",
            text: "Offices are usually billed on a commercial tariff, among the most expensive categories. Several states let certified IT/ITeS units pay the industrial rate instead, waive electricity duty, or, for Global Capability Centres (GCCs), subsidise or reimburse the power bill itself. None of this is applied automatically. Each benefit needs the right registration, an application, and a check that the bill actually changes.",
          },
        ],
      },
      {
        heading: "Tariff category: industrial instead of commercial",
        blocks: [
          {
            kind: "table",
            head: ["State", "What the rules say"],
            rows: [
              ["Karnataka", "KERC's tariff order applies the HT2A industrial schedule to IT and ITeS entities certified by the state IT & BT department or the Government of India. Government guidance has withdrawn the concession on the main meter for units in IT parks or rented premises, so check how your premises is metered."],
              ["Maharashtra", "BEST's tariff booklet places IT and ITeS units, as defined in the state IT/ITeS policy, in the HT I industrial category. We have not yet confirmed how MSEDCL applies this for 2026-27, so check with your DISCOM before relying on it."],
              ["Telangana", "Units under the state ITeS policy have been placed in the industrial category, according to filings before the state commission. Confirm against the current tariff order."],
              ["Haryana", "Not a lever here: commercial (non-domestic) connections above 50 kW are already on the same HT supply tariff as industry. The levers are contract demand and the GCC policy below."],
            ],
          },
        ],
      },
      {
        heading: "Electricity duty",
        blocks: [
          {
            kind: "list",
            items: [
              "Maharashtra: the IT/ITeS Policy 2023 provides an electricity duty exemption for IT, ITeS and data centre units registered with the Directorate of Industries; the state issued a notification on it in June 2026.",
              "SEZ units: the SEZ framework provides exemption from electricity duty and taxes on the sale of power used in the processing area, implemented through each state's SEZ law and policy.",
            ],
          },
        ],
      },
      {
        heading: "GCC policies that touch the power bill",
        blocks: [
          {
            kind: "table",
            head: ["State", "Electricity benefit", "Key conditions"],
            rows: [
              ["Haryana (GCC Policy 2026)", "OPEX support reimburses eligible expenditure, which explicitly includes electricity charges (with rent, bandwidth and cloud): 50% for 5 years in Gurugram outside TOD zones, 65% for 7 years in Gurugram TOD zones, 65% for 9 years in other districts", "Units starting commercial operations on or after 1 Jan 2026; policy valid 5 years from 27 May 2026; annual ceilings per 100 eligible employees; total incentives capped at 100% of fixed capital investment"],
              ["Maharashtra (GCC Policy 2025)", "Power tariff subsidy of ₹1 per unit (Zone I) or ₹2 per unit (Zone II) for 5 years, capped at ₹20 lakh per unit per year; electricity duty exemption for 10 years; open access as applicable under the state IT policy", "GCCs serving their parent or global affiliates; BPOs, call centres and pure sales units excluded"],
              ["Karnataka (GCC Policy 2024-29)", "100% reimbursement of electricity duty (the draft offered an exemption for 5 years outside Bengaluru)", "Confirm location scope and duration in the final policy"],
              ["Rajasthan (GCC Policy 2025)", "Electricity duty exemption listed among GCC incentives", "Claim procedure follows RIPS 2024 guidelines; confirm the term"],
            ],
          },
          {
            kind: "note",
            text: "Summarised from law and advisory firm briefings on the notified policies. Caps, zones and eligibility have conditions; we check the notified text for your project before you apply.",
          },
        ],
      },
      {
        heading: "How we help",
        blocks: [
          {
            kind: "list",
            items: [
              "Map which benefits your centre qualifies for, by state, location zone, registration and start date.",
              "Get the tariff category on each connection right, and keep the approval on file in case of a later DISCOM audit (some DISCOMs have tried to back-bill IT consumers at commercial rates).",
              "Prepare the electricity side of the incentive claim: the bills, the units and the reimbursable amount.",
              "Then cut the units themselves, starting with HVAC, usually the biggest load in an office or campus.",
            ],
          },
        ],
      },
    ],
    sources: [
      { label: "Grant Thornton: Haryana Global Capability Centres Policy, 2026 (12 June 2026)", url: "https://www.grantthornton.in/globalassets/1.-member-firms/india/assets/pdfs/alerts/haryana-global-capability-centres-policy-2026.pdf" },
      { label: "Grant Thornton: Maharashtra Global Capability Centre Policy 2025", url: "https://www.grantthornton.in/globalassets/1.-member-firms/india/assets/pdfs/maharashtra-global-capability-centre-policy-2025.pdf" },
      { label: "Khaitan & Co: Karnataka's final GCC Policy launched", url: "https://khaitanco.com/thought-leadership/Karnatakas-Final-GCC-Policy-Launched" },
      { label: "Khaitan & Co: Rajasthan releases its GCC Policy (Dec 2025)", url: "https://www.khaitanco.com/sites/default/files/2025-12/Ergo%20-%20Impetus%20to%20GCCs%20in%20India%20-%20Rajasthan%20releases%20its%20GCC%20Policy%20-%2016%20December%202025.pdf" },
      { label: "TeamLease RegTech: Maharashtra electricity duty exemption for IT, ITeS and data centre units", url: "https://teamleaseregtech.com/updates/article/57168/govt-of-maharashtra-issued-a-notification-regarding-electricity-duty-exemptions-for-it-ites-and-data-centre-units-under-the-maharashtra-it-ites-policy-2023/" },
      { label: "MEPZ SEZ: incentives for SEZ units (electricity duty)", url: "https://mepz.gov.in/faq/" },
      { label: "JSA: Threat of back-billing charges on IT companies (Karnataka)", url: "https://www.jsalaw.com/newsletters-and-updates/jsa-prism-real-estate-august-2023/" },
      { label: "Mondaq: Karnataka High Court on software industries' HT2A tariff", url: "https://www.mondaq.com/india/oil-gas--electricity/661612/karnataka-high-court-rules-on-entitlement-of-software-industries-to-concessional-rate-of-power-tariff-under-ht2a-category" },
      { label: "BEST tariff booklet (Maharashtra HT I industrial category)", url: "https://customercare.bestundertaking.com/pdf/Tariff%20Booklet%20English.pdf" },
      { label: "Telangana: filing before TGERC on ITeS category", url: "https://tgerc.telangana.gov.in/file_upload/uploads/Objections%20Received/ARR%20Objection%2022-23/Both%20SP%20&%20NP/COAI.pdf" },
    ],
  },
  {
    slug: "group-captive-2026-rules",
    image: "wind2",
    title: "Group captive rules 2026: the 26% equity and 51% consumption test, and the surcharge exemption",
    metaTitle: "Group captive 26% equity, 51% consumption rule (2026): CSS exemption explained",
    metaDescription:
      "Captive users must own 26% of the plant and use 51% of its output each year. Meet both and you pay no cross-subsidy or additional surcharge (₹2.54/kWh in Haryana at HT). What the March 2026 amendment changed.",
    summary:
      "A plant counts as captive when its users own at least 26% of it and consume at least 51% of its output in the financial year. Captive users don't pay the cross-subsidy surcharge or additional surcharge. What the March 2026 amendment changed, and the Haryana catch on banking.",
    topic: "Policy",
    checked: "2026-12-26",
    sections: [
      {
        heading: "The 26% and 51% rule in one paragraph",
        blocks: [
          {
            kind: "p",
            text: "Under Rule 3 of the Electricity Rules, 2005, a generating plant is a captive plant only if its captive users hold at least 26% of the ownership and consume at least 51% of the electricity it generates, checked over the financial year. In a group captive, several businesses meet those tests together. In return, open access power from the plant to its captive users is exempt from the cross-subsidy surcharge and the additional surcharge, often the largest charges in an open access deal.",
          },
        ],
      },
      {
        heading: "What the exemption is worth in Haryana",
        blocks: [
          {
            kind: "table",
            head: ["Charge (HT supply, FY 2026-27)", "Non-captive open access", "Captive user", "Source"],
            rows: [
              ["Cross-subsidy surcharge", "₹1.45/kWh", "Not payable", "HERC tariff order FY 2026-27, §7.2 and CSS table"],
              ["Additional surcharge", "₹1.09/kWh", "Not payable", "HERC order of 15 Dec 2026 (Petitions 70 and 75 of 2026)"],
              ["Together", "₹2.54/kWh", "₹0", ""],
            ],
          },
          {
            kind: "p",
            text: "Wheeling, transmission, banking charges and losses still apply to captive users. The exemption removes the two surcharges, not every open access charge.",
          },
        ],
      },
      {
        heading: "What the Electricity (Amendment) Rules, 2026 changed",
        blocks: [
          {
            kind: "list",
            items: [
              "Notified on 13 March 2026 (G.S.R. 186(E)), replacing Rule 3 of the Electricity Rules, 2005.",
              "The 26% ownership and 51% consumption tests stay, checked over the financial year.",
              "Proportionality: each captive user's benefit is capped at its proportionate share, worked out from its share of the captive ownership. A user that holds 26% or more on its own is not subject to that cap.",
              "The proportionality provisions apply from 1 April 2026.",
              "Ownership can include the subsidiaries and holding company of the entity that set up the plant.",
              "Captive status is verified by a nodal agency, central or state depending on whether the plant and its users are in the same state. If a plant fails verification, the surcharges become payable, with carrying cost.",
            ],
          },
          {
            kind: "note",
            text: "This section is summarised from law-firm briefings on the notified rules (Khaitan & Co, JSA, pv magazine India), which agree on these points. We have not yet read the gazette text itself. Structure any group captive investment on the gazette text and legal advice.",
          },
        ],
      },
      {
        heading: "The Haryana catch: banking needs one user with 26%",
        blocks: [
          {
            kind: "p",
            text: "HERC's Green Energy Open Access Regulations allow banking only for renewable captive plants in which a single captive user holds at least 26% of the ownership (Regulation 7). In a group captive where no single user reaches 26%, the users can still avoid the two surcharges, but cannot bank surplus daytime solar for use later.",
          },
        ],
      },
    ],
    faq: [
      { q: "What is the 26% equity and 51% consumption rule?", a: "A plant is captive only if its captive users own at least 26% of it and consume at least 51% of its output in the financial year (Rule 3, Electricity Rules, 2005)." },
      { q: "Do group captive users pay the cross-subsidy surcharge?", a: "No, if the plant meets the captive tests. In Haryana that saves ₹1.45/kWh of cross-subsidy surcharge and ₹1.09/kWh of additional surcharge (from 15 Dec 2026) at HT supply in FY 2026-27." },
      { q: "What happens if the 51% consumption test is missed?", a: "The plant loses captive status for that year and, per law-firm summaries of the 2026 rules, the surcharges become payable with carrying cost." },
      { q: "Can a group captive solar plant bank power in Haryana?", a: "Only if a single captive user holds at least 26% of the plant (HERC GEOA Regulations, Regulation 7)." },
      { q: "Does ownership through a subsidiary count?", a: "Under the 2026 amendment, as summarised by law firms, ownership can include the subsidiaries and holding company of the entity that set up the plant." },
    ],
    sources: [
      { label: "HERC tariff order FY 2026-27 (25 Mar 2026): cross-subsidy surcharge, §7.2", url: "https://herc.gov.in/WriteReadData/Orders/O2026250325.pdf" },
      { label: "HERC order on additional surcharge (30 Apr 2026)", url: "https://herc.org.in/WriteReadData/Orders/O20260430.pdf" },
      { label: "HERC Green Energy Open Access Regulations 2023 (banking, Regulation 7)", url: "https://herc.org.in/WriteReadData/Pdf/R20230424.pdf" },
      { label: "Khaitan & Co: Electricity Amendment Rules 2026", url: "https://www.khaitanco.com/sites/default/files/2026-03/ERGO_Electricity%20Amendment%20Rules%202026_20%20March%202026.pdf" },
      { label: "JSA Prism: Electricity Amendment Rules 2026", url: "https://www.jsalaw.com/wp-content/uploads/2026/03/JSA-Prism-Electricity-and-Power-March-2026-Electricity-Amendment-Rules-2026.Final_.pdf" },
      { label: "pv magazine India: Key changes under the Electricity (Amendment) Rules, 2026", url: "https://www.pv-magazine-india.com/2026/03/31/reforming-captive-power-in-india-key-changes-under-the-electricity-amendment-rules-2026" },
    ],
  },
  {
    slug: "uhbvn-dhbvn-tariff-2026-27",
    image: "gurugramNight",
    title: "UHBVN and DHBVN tariff rate list 2026-27: HT, LT and domestic electricity rates",
    metaTitle: "UHBVN & DHBVN tariff rate list 2026-27 (Haryana electricity rates)",
    metaDescription:
      "Haryana's FY 2026-27 electricity tariff for UHBVN and DHBVN: HT ₹6.95/kVAh at 11 kV + ₹290/kVA a month, LT and domestic slabs, from the HERC tariff order. Base rates unchanged from 2025-26.",
    summary:
      "The rates both Haryana DISCOMs charge from 1 April 2026, taken from HERC's tariff order. HT supply is ₹6.95 per kVAh at 11 kV plus ₹290 per kVA a month. The energy and fixed charges are the same as in 2025-26.",
    topic: "Tariff",
    checked: "2026-12-26",
    sections: [
      {
        heading: "The short answer",
        blocks: [
          {
            kind: "p",
            text: "UHBVN (north Haryana) and DHBVN (south Haryana, including Gurugram and Faridabad) charge the same tariff, set by HERC. For FY 2026-27 the energy and fixed charges are unchanged from FY 2025-26. Businesses above 50 kW, industrial and commercial alike, are on the HT supply tariff.",
          },
        ],
      },
      {
        heading: "HT supply (above 50 kW), from 1 April 2026",
        blocks: [
          {
            kind: "table",
            head: ["Supply voltage", "Energy charge", "Fixed charge"],
            rows: [
              ["11 kV", "₹6.95/kVAh", "₹290/kVA of contract demand a month"],
              ["33 kV", "₹6.85/kVAh", "₹290/kVA a month"],
              ["66/132 kV", "₹6.75/kVAh", "₹290/kVA a month"],
              ["220 kV", "₹6.70/kVAh", "₹290/kVA a month"],
              ["400 kV", "₹6.55/kVAh", "₹290/kVA a month"],
              ["Arc furnaces / steel rolling mills (11 kV)", "₹7.25/kVAh", "₹290/kVA a month"],
            ],
          },
          {
            kind: "p",
            text: "Non-domestic (commercial) connections above 50 kW are merged into HT supply, so an office or mall pays the same rate as a factory at the same voltage. Existing LT consumers between 50 and 70 kW are also on HT supply.",
          },
        ],
      },
      {
        heading: "LT supply (up to 50 kW)",
        blocks: [
          {
            kind: "table",
            head: ["Connected load", "Energy charge", "Fixed charge"],
            rows: [
              ["Up to 10 kW", "₹6.45/kVAh", "₹100/kW a month"],
              ["Above 10 kW, up to 20 kW", "₹6.80/kVAh", "₹100/kW a month"],
              ["Above 20 kW, up to 50 kW", "₹6.60/kVAh", "₹250/kW a month"],
            ],
          },
        ],
      },
      {
        heading: "Domestic supply",
        blocks: [
          {
            kind: "table",
            head: ["Category and monthly units", "Energy charge", "Fixed charge"],
            rows: [
              ["Category I (up to 2 kW): 0–50", "₹2.20/kWh", "Nil"],
              ["Category I: 51–100", "₹2.70/kWh", "Nil"],
              ["Category II (up to 5 kW): 0–150", "₹2.95/kWh", "Nil"],
              ["Category II: 151–300", "₹5.25/kWh", "Nil"],
              ["Category II: 301–500", "₹6.45/kWh", "₹50/kW"],
              ["Category II: above 500", "₹7.10/kWh", "₹50/kW"],
              ["Category III (above 5 kW): 0–500", "₹6.50/kWh", "₹75/kW"],
              ["Category III: 501–1,000", "₹7.15/kWh", "₹75/kW"],
              ["Category III: above 1,000", "₹7.50/kWh", "₹75/kW"],
            ],
          },
        ],
      },
      {
        heading: "Bulk supply, EV charging, furnaces and agro-industry",
        blocks: [
          {
            kind: "table",
            head: ["Category", "Supply", "Energy charge", "Fixed charge"],
            rows: [
              ["Bulk Supply (non-domestic, single point)", "LT", "₹6.90/kVAh", "₹250/kVA of contract demand a month (₹250/kW of connected load where no contract demand is sanctioned)"],
              ["Bulk Supply (non-domestic)", "11 kV", "₹6.80/kVAh", "Per kVA of contract demand: confirm the amount with your DISCOM"],
              ["Bulk Supply (non-domestic)", "33 kV", "₹6.70/kVAh", "As above"],
              ["Bulk Supply (non-domestic)", "66/132 kV", "₹6.60/kVAh", "As above"],
              ["Bulk Supply (non-domestic)", "220 kV", "₹6.50/kVAh", "As above"],
              ["EV charging stations", "LT", "₹7.48 per unit (cost of supply, LT)", "Nil"],
              ["EV charging stations", "HT", "HERC's cost of supply at HT (no figure printed in the schedule)", "Nil"],
              ["Agro industries / FPOs: mushroom, hydroponics, aeroponics, FPO cold storage", "Up to 20 kW", "₹4.75/kWh", "Nil"],
              ["Same", "Above 20 kW", "₹6.50/kWh", "Nil"],
              ["Other agro industries / FPOs", "Up to 20 kW", "₹4.75/kWh", "Nil (20–50 kW: LT Supply tariff; above 50 kW: HT Supply)"],
            ],
          },
          {
            kind: "list",
            items: [
              "Arc furnaces and steel rolling mills pay ₹7.25/kVAh at 11 kV, which includes a surcharge. At 33 kV and above they pay the ordinary HT tariff for their voltage. Those buying power through open access also pay a 30 paise per unit surcharge.",
              "Railway traction and DMRC are merged into HT Supply at their voltage.",
              "EV charging has no fixed or demand charge, and the night concession applies (HERC order, section 9.1).",
            ],
          },
          {
            kind: "note",
            text: "The bulk-supply fixed charge is printed only against the LT row of the scanned schedule; the DHBVN circular's notes say bulk-supply fixed charges are per kVA of contract demand. Ask your DISCOM for the HT amount.",
          },
        ],
      },
      {
        heading: "What else lands on the bill",
        blocks: [
          {
            kind: "list",
            items: [
              "Fuel and power purchase adjustment (FPPAS): the deferred FY 2024-25 amount is being recovered per unit, so a bill can still move even though the base tariff is frozen.",
              "Electricity duty and municipal tax, set by the state, not HERC.",
              "Winter night concession (November to March, opt-in, HT): extra units drawn 10 pm to 5:30 am on DHBVN cost ₹4.25/kVAh at 11/33 kV. See our night concession guide.",
              "Open access buyers pay wheeling, cross-subsidy surcharge (₹1.45/kWh at HT) and additional surcharge (₹1.09/kWh from 15 Dec 2026) instead of the energy charge for the units they buy outside.",
            ],
          },
          {
            kind: "note",
            text: "Rates are from HERC's tariff order for UHBVN and DHBVN dated 25 March 2026 (tariff schedule, pages 355–356). Check the DISCOM's sales circular for your category before relying on a figure.",
          },
        ],
      },
    ],
    faq: [
      { q: "What is the HT electricity rate in Haryana for 2026-27?", a: "₹6.95 per kVAh at 11 kV, ₹6.85 at 33 kV and ₹6.75 at 66/132 kV, plus a fixed charge of ₹290 per kVA of contract demand a month (HERC tariff order, 25 March 2026)." },
      { q: "What is the DHBVN HT tariff per kVAh in 2026-27?", a: "₹6.95 per kVAh at 11 kV, ₹6.85 at 33 kV, ₹6.75 at 66/132 kV, ₹6.70 at 220 kV and ₹6.55 at 400 kV, plus ₹290 per kVA of contract demand a month. UHBVN charges the same." },
      { q: "Are UHBVN and DHBVN rates different?", a: "No. HERC sets one tariff for both DISCOMs." },
      { q: "Did Haryana electricity rates go up in 2026-27?", a: "The energy and fixed charges are the same as in 2025-26. Fuel and power purchase adjustments can still change the bill." },
      { q: "Do commercial offices pay more than factories in Haryana?", a: "Not above 50 kW: non-domestic connections above 50 kW are merged into the HT supply tariff that industry pays." },
    ],
    sources: [
      { label: "HERC tariff order FY 2026-27 for UHBVN and DHBVN (25 Mar 2026), tariff schedule pp. 355–356", url: "https://herc.gov.in/WriteReadData/Orders/O2026250325.pdf" },
      { label: "DHBVN Sales Circular D-06/2026: tariff schedule FY 2026-27", url: "https://dhbvn.org.in" },
      { label: "DHBVN Sales Circular D-13/2026: winter night concession", url: "https://dhbvn.org.in" },
      { label: "HERC order on additional surcharge (30 Apr 2026)", url: "https://herc.org.in/WriteReadData/Orders/O20260430.pdf" },
    ],
  },
  {
    slug: "msedcl-tariff-2026-27",
    image: "meters",
    title: "MSEDCL tariff rate list 2026-27: HT and LT industrial and commercial electricity rates in Maharashtra",
    metaTitle: "MSEDCL tariff 2026-27: HT & LT industrial and commercial rates (Maharashtra)",
    metaDescription:
      "Maharashtra's FY 2026-27 MSEDCL tariff: HT industrial ₹9.25/kVAh and HT commercial ₹14.53/kVAh at 11–33 kV (energy + wheeling) plus ₹650/kVA a month, LT rates and the solar-hours ToD rebate, from MERC's 25 March 2026 order.",
    summary:
      "The rates MSEDCL charges businesses from 1 April 2026, from MERC's final review order of 25 March 2026. HT industry pays ₹9.25 per kVAh at 11–33 kV and HT commercial ₹14.53, each plus ₹650 per kVA a month. Daytime units get a ToD rebate.",
    topic: "Tariff",
    checked: "2026-12-11",
    sections: [
      {
        heading: "The short answer",
        blocks: [
          {
            kind: "p",
            text: "In Maharashtra the category is the biggest number on the bill. At 11–33 kV, an HT commercial connection pays ₹14.53 per kVAh in energy and wheeling charges, against ₹9.25 for HT industry: ₹5.28 more for every unit. Both pay the same demand charge of ₹650 per kVA a month.",
          },
          {
            kind: "note",
            text: "Which order applies: MERC's review order of 25 June 2025 (Case No. 75 of 2025) was set aside by the Bombay High Court on 3 November 2025 and sent back to MERC. MERC's final order after the remand is dated 25 March 2026. Its FY 2026-27 rates, listed here, are the same as in the June 2025 version.",
          },
        ],
      },
      {
        heading: "HT supply, from 1 April 2026",
        blocks: [
          {
            kind: "table",
            head: ["Category", "Demand charge", "Energy charge", "Wheeling charge", "Total per kVAh"],
            rows: [
              ["HT I(A) Industry, at 11–33 kV", "₹650/kVA a month", "₹8.44/kVAh", "₹0.81/kVAh", "₹9.25"],
              ["HT I(A) Industry, at EHV (66 kV and above)", "₹650/kVA a month", "₹8.44/kVAh", "Nil", "₹8.44"],
              ["HT I(B) Industry (seasonal), at 11–33 kV", "₹650/kVA a month", "₹8.47/kVAh", "₹0.81/kVAh", "₹9.28"],
              ["HT II Commercial, at 11–33 kV", "₹650/kVA a month", "₹13.72/kVAh", "₹0.81/kVAh", "₹14.53"],
              ["HT II Commercial, at EHV", "₹650/kVA a month", "₹13.72/kVAh", "Nil", "₹13.72"],
              ["HT VIII Public services (Govt), at 11–33 kV", "₹650/kVA a month", "₹10.35/kVAh", "₹0.81/kVAh", "₹11.16"],
              ["HT VIII(B) Public services (others), at 11–33 kV", "₹650/kVA a month", "₹11.21/kVAh", "₹0.81/kVAh", "₹12.02"],
              ["HT IX EV charging station, at 11–33 kV", "Nil", "₹8.92/kVAh", "₹0.81/kVAh", "₹9.73"],
            ],
          },
          {
            kind: "p",
            text: "A site that can take supply at 66 kV or above saves the ₹0.81 wheeling charge on every unit, on top of any other voltage benefit.",
          },
        ],
      },
      {
        heading: "LT supply, from 1 April 2026",
        blocks: [
          {
            kind: "table",
            head: ["Category", "Fixed or demand charge", "Energy charge", "Wheeling charge", "Total per unit"],
            rows: [
              ["LT II(A) Non-residential, 0–20 kW", "₹540 per connection a month", "₹8.51/kWh", "₹1.60/kWh", "₹10.11"],
              ["LT II(B) Non-residential, above 20 kW up to 50 kW", "₹550/kVA a month", "₹12.40/kVAh", "₹1.52/kVAh", "₹13.92"],
              ["LT II(C) Non-residential, above 50 kW", "₹550/kVA a month", "₹14.89/kVAh", "₹1.52/kVAh", "₹16.42"],
              ["LT V(i) Industry, 0–20 kW", "₹650 per connection a month", "₹6.26/kWh", "₹1.60/kWh", "₹7.86"],
              ["LT V(ii) Industry, above 20 kW", "₹420/kVA a month", "₹7.66/kVAh", "₹1.52/kVAh", "₹9.19"],
            ],
          },
          {
            kind: "p",
            text: "Loads of 20 kW and above are billed per kVAh, which includes the effect of power factor; loads below 20 kW are billed per kWh.",
          },
        ],
      },
      {
        heading: "Time-of-day: cheaper daytime, dearer evening",
        blocks: [
          {
            kind: "table",
            head: ["Slot", "Hours", "Charge or rebate on the energy charge, FY 2026-27"],
            rows: [
              ["Normal", "00:00–06:00", "0% (the old night rebate is removed)"],
              ["Normal", "06:00–09:00", "0%"],
              ["Solar hours", "09:00–17:00", "−15% from April to September; −25% from October to March"],
              ["Peak", "17:00–24:00", "+20% (MERC's Table 8)"],
            ],
          },
          {
            kind: "note",
            text: "MERC's Table 8 (March 2026) shows +20% for peak hours. The June 2025 version of the order had a footnote setting +25% for HT and LT industrial and commercial; the March 2026 table still carries the footnote mark, but the footnote itself is gone. Check the peak percentage on your own MSEDCL bill. The solar-hours rebate rises to −20% (April–September) and −30% (October–March) from FY 2027-28.",
          },
          {
            kind: "p",
            text: "For a plant that can move load into 09:00–17:00 in winter, the rebate takes 25% off the energy charge of those units. Moving the same units out of the evening also avoids the peak premium.",
          },
        ],
      },
      {
        heading: "Hospitals, schools and other public services; EV charging",
        blocks: [
          {
            kind: "table",
            head: ["Category", "Supply", "Fixed or demand charge", "Energy + wheeling", "Total per unit"],
            rows: [
              ["LT VII(B) Public services (others)", "Up to 20 kW", "₹525 per connection a month", "₹5.51 + ₹1.60 per kWh", "₹7.11"],
              ["LT VII(B) Public services (others)", "Above 20 kW up to 50 kW", "₹525/kVA a month", "₹9.37 + ₹1.52 per kVAh", "₹10.89"],
              ["LT VII(B) Public services (others)", "Above 50 kW", "₹525/kVA a month", "₹9.63 + ₹1.52 per kVAh", "₹11.16"],
              ["LT VIII EV charging station", "LT, all loads", "Nil", "₹7.73 + ₹1.52 per kVAh", "₹9.26"],
              ["HT IX EV charging station", "11–33 kV", "Nil", "₹8.92 + ₹0.81 per kVAh", "₹9.73"],
            ],
          },
          {
            kind: "p",
            text: "Hotels with lodging stay in the commercial category: MERC's March 2026 order reversed the move to industrial and cancelled the location-based rebate (para 19.8).",
          },
        ],
      },
      {
        heading: "What else lands on the bill",
        blocks: [
          {
            kind: "list",
            items: [
              "Fuel adjustment charge (FAC), which MSEDCL levies month by month on top of the energy charge.",
              "Electricity duty and tax on sale of electricity, set by the state government, not MERC. Some IT/ITeS, data centre and GCC units are exempt from duty: see our IT/ITeS and GCC guide.",
              "Category: an IT/ITeS office billed as HT II commercial pays ₹5.28 per kVAh more than HT I industrial at 11–33 kV. Whether a unit qualifies for the industrial category depends on the state IT/ITeS policy; check with MSEDCL.",
            ],
          },
          {
            kind: "note",
            text: "Rates are from MERC's order in Case No. 75 of 2025 (post-remand), dated 25 March 2026: Summary of LT Tariff for FY 2026-27 (page 95 of 123), Summary of HT Tariff for FY 2026-27 (page 100) and the ToD table (Table 8, pages 76–77). Check your MSEDCL bill and the latest MSEDCL commercial circular before relying on a figure.",
          },
        ],
      },
    ],
    faq: [
      { q: "What is the MSEDCL HT industrial tariff for 2026-27?", a: "HT I(A) industry pays ₹8.44 per kVAh energy charge plus ₹0.81 wheeling at 11–33 kV (₹9.25 in total; no wheeling at 66 kV and above), plus a demand charge of ₹650 per kVA a month (MERC order of 25 March 2026)." },
      { q: "What is the MSEDCL HT commercial tariff for 2026-27?", a: "HT II commercial pays ₹13.72 per kVAh energy charge plus ₹0.81 wheeling at 11–33 kV (₹14.53 in total), plus ₹650 per kVA a month." },
      { q: "Does Maharashtra still give a night rebate?", a: "No. MERC removed the 00:00–06:00 night rebate. The rebate now applies in solar hours, 09:00–17:00: 15% from April to September and 25% from October to March in FY 2026-27." },
      { q: "Which MERC order sets the 2026-27 rates?", a: "MERC's final order in Case No. 75 of 2025, dated 25 March 2026, issued after the Bombay High Court set aside the June 2025 review order. Its FY 2026-27 rates match the June 2025 figures." },
    ],
    sources: [
      { label: "MERC order, Case No. 75 of 2025 (post-remand), 25 March 2026: FY 2026-27 tariff summaries, pp. 95 and 100; ToD Table 8, pp. 76–77", url: "https://www.mahadiscom.in/wp-content/uploads/2026/07/Tariff-Order_Case-No.-75-of-2025-dated-25th-March-2026.pdf" },
      { label: "MERC order, Case No. 75 of 2025, 25 June 2025 (set aside by the Bombay High Court, 3 November 2025)", url: "https://www.mahadiscom.in/consumer/wp-content/uploads/2025/06/Order_Case-No.75-of-2025.pdf" },
    ],
  },
  {
    slug: "uppcl-tariff-2026-27",
    image: "transmission",
    title: "UPPCL tariff rate list 2026-27: HV-1, HV-2 and LMV business electricity rates in Uttar Pradesh",
    metaTitle: "UPPCL tariff 2026-27: HV-2 industrial & HV-1 commercial rates (Uttar Pradesh)",
    metaDescription:
      "Uttar Pradesh FY 2026-27 electricity tariff: HV-2 industry ₹7.10/kVAh + ₹300/kVA at 11 kV, HV-1 commercial ₹8.32/kVAh + ₹430/kVA, LMV-2 and LMV-6 rates and the HV-2 ToD slots, from UPERC's tariff order.",
    summary:
      "The rates Uttar Pradesh's DISCOMs charge businesses in FY 2026-27, from UPERC's tariff order. Industry above 75 kW (HV-2) pays ₹7.10 per kVAh at 11 kV plus ₹300 per kVA a month; commercial loads (HV-1) pay ₹8.32 plus ₹430.",
    topic: "Tariff",
    checked: "2026-12-11",
    sections: [
      {
        heading: "The short answer",
        blocks: [
          {
            kind: "p",
            text: "UPERC sets one tariff for all of Uttar Pradesh's state DISCOMs. Above 75 kW at 11 kV, industry (HV-2) pays ₹7.10 per kVAh and commercial loads (HV-1) pay ₹8.32: ₹1.22 more per unit, plus ₹130 more per kVA of demand every month. IT and ITeS units go on the industrial HV-2 rate only if a GoUP policy notification covers them.",
          },
        ],
      },
      {
        heading: "HV-2: industry with 75 kW (100 BHP) and above",
        blocks: [
          {
            kind: "table",
            head: ["Supply voltage (urban schedule)", "Demand charge", "Energy charge (base rate)"],
            rows: [
              ["Up to 11 kV", "₹300/kVA a month", "₹7.10/kVAh"],
              ["Above 11 kV, up to 66 kV", "₹290/kVA a month", "₹6.80/kVAh"],
              ["Above 66 kV, up to 132 kV", "₹270/kVA a month", "₹6.40/kVAh"],
              ["Above 132 kV", "₹270/kVA a month", "₹6.10/kVAh"],
            ],
          },
          {
            kind: "p",
            text: "Consumers on the rural schedule (supply up to 11 kV) get a 7.5% rebate on the 11 kV base rate instead, and no time-of-day rates apply to them.",
          },
        ],
      },
      {
        heading: "HV-2 time-of-day rates",
        blocks: [
          {
            kind: "table",
            head: ["Season", "Hours", "Charge or rebate on the energy charge"],
            rows: [
              ["Summer (April–September)", "05:00–10:00", "−15%"],
              ["Summer", "10:00–19:00", "0%"],
              ["Summer", "19:00–03:00", "+15%"],
              ["Summer", "03:00–05:00", "0%"],
              ["Winter (October–March)", "05:00–11:00", "0%"],
              ["Winter", "11:00–17:00", "0%"],
              ["Winter", "17:00–23:00", "+15%"],
              ["Winter", "23:00–05:00", "−15%"],
            ],
          },
          {
            kind: "p",
            text: "At 11 kV in winter, that makes a unit used between 11 pm and 5 am about ₹6.04 per kVAh and a unit used between 5 pm and 11 pm about ₹8.17 (₹7.10 less or plus 15%). LMV-6 small and medium industry has the same slots.",
          },
        ],
      },
      {
        heading: "HV-1: commercial and other non-industrial loads of 75 kW and above",
        blocks: [
          {
            kind: "table",
            head: ["Who", "Supply voltage", "Fixed charge", "Energy charge"],
            rows: [
              ["Commercial loads, private institutions, non-domestic bulk consumers", "11 kV", "₹430/kVA a month", "₹8.32/kVAh"],
              ["Same", "Above 11 kV", "₹400/kVA a month", "₹8.12/kVAh"],
              ["Public institutions, registered societies, residential colonies and multi-storey buildings", "11 kV", "₹380/kVA a month", "₹7.70/kVAh"],
              ["Same", "Above 11 kV", "₹360/kVA a month", "₹7.50/kVAh"],
            ],
          },
          {
            kind: "p",
            text: "HV-1 also covers IT and ITeS units of 75 kW and above at 11 kV and above that are not covered by a GoUP policy notification. Units that a GoUP notification covers move to HV-2 industrial, from the date of the notification or of the tariff schedule, whichever is later.",
          },
        ],
      },
      {
        heading: "Smaller connections: LMV-2 non-domestic and LMV-6 industry",
        blocks: [
          {
            kind: "table",
            head: ["Category (urban)", "Fixed charge", "Energy charge"],
            rows: [
              ["LMV-2 non-domestic, up to 4 kW", "₹330/kW a month", "₹7.50/kWh up to 300 kWh a month; ₹8.40 above"],
              ["LMV-2 non-domestic, above 4 kW", "₹450/kW a month", "₹7.50/kWh up to 1,000 kWh a month; ₹8.75 above"],
              ["LMV-6 small and medium industry, below 75 kW", "₹290/kW a month", "₹7.30/kWh, with the HV-2 ToD slots"],
            ],
          },
          {
            kind: "p",
            text: "LMV-2 also covers companies registered under the Companies Act with loads below 75 kW. Its minimum charge is ₹600 per kW a month from April to September and ₹475 from October to March.",
          },
        ],
      },
      {
        heading: "Hospitals, schools and institutions; EV charging",
        blocks: [
          {
            kind: "table",
            head: ["Category (below 75 kW unless stated)", "Fixed charge", "Energy charge"],
            rows: [
              ["LMV-4(A) Public institutions: government hospitals, offices and educational institutions; registered charitable trusts", "₹300/kW a month", "₹8.25/kWh"],
              ["LMV-4(B) Private institutions: private hospitals, nursing homes, clinics, research institutes, schools and colleges", "₹350/kW a month", "₹9.00/kWh"],
              ["LMV-11 Public EV charging, battery swapping and BaaS, LT", "None printed in the schedule", "₹7.70/kWh"],
              ["LMV-11 Public EV charging, battery swapping and BaaS, HT", "None printed in the schedule", "₹7.30/kWh"],
              ["LMV-11 EV charging for common use in multi-storey buildings, LT", "None printed in the schedule", "₹6.20/kWh"],
              ["LMV-11 EV charging for common use in multi-storey buildings, HT", "None printed in the schedule", "₹5.90/kWh"],
            ],
          },
          {
            kind: "p",
            text: "Institutions of 75 kW and above at 11 kV and above move to HV-1: private institutions on the commercial HV-1(a) rate, public institutions on HV-1(b). Other consumers charge EVs on their existing connection and category.",
          },
        ],
      },
      {
        heading: "What else lands on the bill",
        blocks: [
          {
            kind: "list",
            items: [
              "Electricity duty, regulatory surcharge and fuel surcharge are billed on top of these rates, as the order's general provisions say.",
              "Exceeding contracted demand is charged under the rate schedule's general provisions.",
            ],
          },
          {
            kind: "note",
            text: "Rates are from UPERC's tariff order for FY 2026-27 (Annexure, rate schedules LMV-2, LMV-6, HV-1 and HV-2, pages 423–446 of 501). The PDF is a scan, which we read by OCR, so check your DISCOM bill before relying on a figure.",
          },
        ],
      },
    ],
    faq: [
      { q: "What is the HV-2 industrial tariff in UP for 2026-27?", a: "At up to 11 kV: ₹7.10 per kVAh plus ₹300 per kVA a month. Above 11 kV up to 66 kV: ₹6.80 plus ₹290. Above 66 kV up to 132 kV: ₹6.40 plus ₹270. Above 132 kV: ₹6.10 plus ₹270 (UPERC tariff order FY 2026-27)." },
      { q: "What is the commercial (HV-1) tariff in UP for 2026-27?", a: "Commercial loads of 75 kW and above pay ₹8.32 per kVAh plus ₹430 per kVA a month at 11 kV, or ₹8.12 plus ₹400 above 11 kV." },
      { q: "Do IT and ITeS units in UP pay the industrial tariff?", a: "Only if a GoUP policy notification covers them. Otherwise IT and ITeS units of 75 kW and above at 11 kV and above are billed on HV-1 (non-industrial)." },
      { q: "What are UP's time-of-day hours for industry?", a: "For HV-2 and LMV-6: in winter (October–March), +15% from 17:00 to 23:00 and −15% from 23:00 to 05:00; in summer (April–September), −15% from 05:00 to 10:00 and +15% from 19:00 to 03:00." },
    ],
    sources: [
      { label: "UPERC tariff order FY 2026-27 for the UP state DISCOMs: rate schedules LMV-2, LMV-6, HV-1, HV-2 (pp. 423–446)", url: "https://uppcl.org/site/writereaddata/siteContent/202607041714155157Tariff%20ORDER%202026-27.pdf" },
    ],
  },
  {
    "slug": "31-december-2026-solar-deadline",
    "image": "transmission",
    "metaTitle": "31 December 2026: the solar cell deadline for open access and rooftop, and 5.1 GW due on the grid",
    "metaDescription": "Open-access and net-metered solar commissioned after 31 Dec 2026 must use Indian-made cells (MNRE OM, 18 Jul 2026). The same day, CTUIL expects 5,137 MW of grid connections to go live. What it means for a business buying solar.",
    "title": "31 December 2026: the last day for cheaper solar cells, and 5.1 GW due on the grid",
    "summary": "Open-access and rooftop solar plants commissioned after 31 December must use Indian-made cells. The same day, CTUIL expects 16 grid connections worth 5,137 MW to go live. What the two dates mean for a business signing a solar deal now.",
    "topic": "Buying power",
    "checked": "2026-12-14",
    "sections": [
      {
        "heading": "Two dates that land on the same day",
        "blocks": [
          {
            "kind": "p",
            "text": "MNRE's office memorandum of 18 July 2026 (No. 283/53/2026-GRID SOLAR) gave net-metering projects and open-access renewable projects a last window: if they are commissioned by 31 December 2026, they can use modules made with imported solar cells. Projects of these kinds commissioned after 31 December 2026 must use cells from ALMM List-II, the government's approved list of Indian cell makers. The modules themselves must already come from ALMM List-I. The earlier window had closed on 31 May 2026, and the memorandum says plainly that there will be no blanket extension. We found no later order changing the date as of 14 December 2026."
          },
          {
            "kind": "p",
            "text": "The same day appears 16 times in CTUIL's list of renewable plants waiting for their inter-state grid connection. Those 16 connections add up to 5,137 MW: 3,200 MW solar, 1,180 MW hybrid and 757 MW wind, across six states. Another 8,277 MW is listed for March 2027."
          },
          {
            "kind": "table",
            "head": [
              "State",
              "Developer (as CTUIL lists it)",
              "Technology",
              "MW",
              "Grid substation"
            ],
            "rows": [
              [
                "Andhra Pradesh",
                "Amplus Cenedus Solar",
                "Wind",
                "350",
                "Anantapur PS"
              ],
              [
                "Andhra Pradesh",
                "Amplus Everest Solar",
                "Hybrid",
                "130",
                "Kurnool-III PS"
              ],
              [
                "Andhra Pradesh",
                "Amplus IIFA Solar",
                "Hybrid",
                "130",
                "Kurnool-III PS"
              ],
              [
                "Andhra Pradesh",
                "Hero Solar Energy",
                "Hybrid",
                "270",
                "Kurnool-III PS"
              ],
              [
                "Andhra Pradesh",
                "Indosol Solar (two connections)",
                "Solar",
                "1,700",
                "Kurnool-III PS"
              ],
              [
                "Karnataka",
                "Hero Solar Energy",
                "Hybrid",
                "300",
                "Bidar PS"
              ],
              [
                "Madhya Pradesh",
                "Sprng Akshaya Urja",
                "Wind",
                "67.2",
                "Rajgarh SS"
              ],
              [
                "Maharashtra",
                "Avaada Energy (five connections)",
                "Wind, hybrid",
                "390",
                "Dhule PS, Solapur PS"
              ],
              [
                "Maharashtra",
                "Ganeko Two Energy",
                "Hybrid",
                "300",
                "Solapur PS"
              ],
              [
                "Rajasthan",
                "Juniper Green Stellar",
                "Solar",
                "300",
                "Fatehgarh-IV"
              ],
              [
                "Uttar Pradesh",
                "Bundelkhand Saur Urja",
                "Solar",
                "1,200",
                "Orai"
              ]
            ]
          },
          {
            "kind": "note",
            "text": "Read the two dates separately. CTUIL's date is when a plant's grid connection is expected to become effective, not proof that it will start generating that day, and CTUIL does not say who buys the power. The cell deadline applies only to net-metering and open-access projects; plants that sell to DISCOMs under central auctions follow their own bid terms. We are not saying these 16 plants are racing the cell deadline."
          }
        ]
      },
      {
        "heading": "What changes for a business on 1 January",
        "blocks": [
          {
            "kind": "list",
            "items": [
              "Rooftop solar on net metering, and solar bought through open access (captive, group captive or a third-party PPA), must use Indian-made cells if the plant is commissioned on or after 1 January 2027.",
              "Trade price trackers through 2026 have shown modules with Indian-made cells costing more per watt than modules with imported cells. A quote prepared before the deadline may not hold for a plant that commissions after it.",
              "The deciding date is commissioning, not signing. A project signed in November that commissions in January is on the new rule."
            ]
          }
        ]
      },
      {
        "heading": "Haryana: what the public data shows, and what it doesn't",
        "blocks": [
          {
            "kind": "p",
            "text": "No Haryana plant appears in CTUIL's inter-state list. Haryana had about 268 MW of ground-mounted solar and no wind as on 31 October 2026 (MNRE), so a Haryana business buying green power at scale usually buys from a plant in another state, or from rooftop and smaller open-access plants inside Haryana. Plants connected to the state grid are not in CTUIL's list, and we found no public list of Haryana open-access plants due to commission this month, so we don't guess at a number."
          },
          {
            "kind": "p",
            "text": "Open access did get easier this year: HERC's order of 15 October 2026 lets consumers of 100 kW and above on a shared feeder take green energy open access if they accept the DISCOM's supply restrictions. Applications that were stuck on feeder grounds can be pursued under that order."
          }
        ]
      },
      {
        "heading": "What to do in the next two weeks",
        "blocks": [
          {
            "kind": "list",
            "items": [
              "Signing a rooftop or open-access solar deal? Ask the developer for the expected commissioning date and which cells the modules use, and get the price in writing for both cases: commissioned by 31 December, and after.",
              "Check the contract for who carries the extra cost if commissioning slips into January.",
              "Already have a plant close to commissioning? The date on the commissioning certificate is what counts. Make sure the DISCOM inspection and paperwork are not the reason it slips.",
              "Buying from a plant in another state? Our data page shows every developer waiting for an ISTS connection, state by state, with CTUIL's expected date."
            ]
          }
        ]
      }
    ],
    "sources": [
      {
        "label": "MNRE office memorandum No. 283/53/2026-GRID SOLAR, 18 July 2026 (ALMM List-II window to 31 Dec 2026)",
        "url": "https://cdnbbsr.s3waas.gov.in/s3716e1b8c6cd17b771da77391355749f3/uploads/2026/07/202607181895863474.pdf"
      },
      {
        "label": "CTUIL: status of effectiveness of connectivity granted to RE generators (read in full 14 Dec 2026)",
        "url": "https://ctuil.in/connectivity-effective-list"
      },
      {
        "label": "MNRE state-wise installed renewable capacity as on 31 Oct 2026",
        "url": "https://mnre.gov.in/static/uploads/2026/11/4519bf2a3faca1ef18d71b8a267812a6.pdf"
      },
      {
        "label": "HERC order in Petition 53 of 2026, 15 Oct 2026",
        "url": "http://www.herc.org.in/WriteReadData/Orders/O20261015.pdf"
      }
    ],
    "faq": [
      {
        "q": "Does the 31 December 2026 deadline apply to my rooftop solar?",
        "a": "If it is on net metering and is commissioned after 31 December 2026, yes: it must use modules made with cells from ALMM List-II (MNRE OM of 18 July 2026). Plants commissioned on or before 31 December can use imported cells."
      },
      {
        "q": "Is it the signing date or the commissioning date that matters?",
        "a": "The commissioning date. The MNRE memorandum refers to projects commissioned after 31 December 2026."
      },
      {
        "q": "Are the 16 plants in CTUIL's list going live on 31 December?",
        "a": "CTUIL expects their grid connections to become effective on 31 December 2026. That is a connection date, not a confirmed start of generation, and CTUIL does not say who buys their power."
      }
    ]
  },
  {
    slug: "tnpdcl-tariff-2026-27",
    image: "capacitors",
    title: "TNPDCL tariff rate list 2026-27: HT and LT industrial and commercial electricity rates in Tamil Nadu",
    metaTitle: "TNPDCL tariff 2026-27: HT industrial ₹7.50/kWh, commercial ₹9.40 + ₹608/kVA (Tamil Nadu)",
    metaDescription:
      "Tamil Nadu's FY 2026-27 TNPDCL tariff: HT I industry and IT ₹7.50/kWh, HT III commercial ₹9.40/kWh, both plus ₹608/kVA a month; LT III-B and LT V rates, 90% billed demand, 25% peak charge and the PF penalty, from TNERC Order No. 7 of 2026.",
    summary:
      "The rates TNPDCL (formerly TANGEDCO) charges businesses in FY 2026-27, from TNERC's order of 7 December 2026. They are unchanged from July 2025: HT industry and IT services pay ₹7.50 per kWh and HT commercial ₹9.40, each plus ₹608 per kVA a month.",
    topic: "Tariff",
    checked: "2026-12-26",
    sections: [
      {
        heading: "The short answer",
        blocks: [
          {
            kind: "p",
            text: "Tamil Nadu has one tariff for all HT voltages. HT industry, including IT services, pays ₹7.50 per kWh. HT commercial users (offices, malls, hotels, private hospitals) pay ₹9.40: ₹1.90 more for every unit. Both pay a demand charge of ₹608 per kVA a month.",
          },
          {
            kind: "p",
            text: "Unlike Haryana, Maharashtra and UP, Tamil Nadu bills energy in kWh, not kVAh. A poor power factor costs you through a separate penalty instead (see below).",
          },
          {
            kind: "note",
            text: "Which order applies: TNERC's Suo-motu Order No. 7 of 2026, dated 7 December 2026 and effective from 1 July 2026. The inflation formula gave a 3.48% rise. The state government chose to absorb it for five subsidised categories and to defer it for everyone else, so TNERC kept all rates at the July 2025 level (order pp. 13–16). The rates stay until TNERC's next order.",
          },
        ],
      },
      {
        heading: "HT supply, FY 2026-27",
        blocks: [
          {
            kind: "table",
            head: ["Category", "Who it covers", "Demand charge", "Energy charge"],
            rows: [
              ["HT I", "Industries and factories; IT services, including data centres, KPO and contact centres", "₹608/kVA a month", "₹7.50/kWh"],
              ["HT II(A)", "Government schools, colleges and hospitals; hospitals giving totally free treatment; NABH-accredited hospitals in village or town panchayat areas", "₹608/kVA a month", "₹7.75/kWh"],
              ["HT II(B)", "Private schools, colleges and their hostels; segregated private medical colleges", "₹608/kVA a month", "₹8.25/kWh"],
              ["HT III", "Commercial: offices, malls, hotels, banks, private hospitals, diagnostic centres, and anyone not in another HT category", "₹608/kVA a month", "₹9.40/kWh"],
              ["HT IV", "Construction and temporary supply", "₹608/kVA a month", "₹13.25/kWh"],
              ["HT V", "EV charging and battery swapping stations", "₹304/kVA a month", "₹6.50 to ₹9.75/kWh by time of day"],
            ],
          },
          {
            kind: "p",
            text: "The same rates apply at 11 kV, 33 kV and EHT: TNERC sets no voltage discount (order p. 21). Private hospitals are named in HT III, the commercial category, at ₹9.40 (pp. 31–32).",
          },
        ],
      },
      {
        heading: "IT and ITeS units: industrial by default",
        blocks: [
          {
            kind: "p",
            text: "Tamil Nadu has no separate IT category. IT services, as defined in the state's ICT Policy 2008, are on the industrial tariff: HT I above the LT limit and LT III-B below it (order pp. 27–28 and 52–53). The definition covers systems integration, outsourced processing such as data centres and back offices, KPO and contact centres, software development and testing, and hardware support.",
          },
          {
            kind: "p",
            text: "An IT office that TNPDCL has put on HT III instead pays ₹1.90 per kWh more. On 2 lakh kWh a month, that is ₹3.8 lakh a month. Check the category printed on your bill.",
          },
        ],
      },
      {
        heading: "LT supply, FY 2026-27",
        blocks: [
          {
            kind: "table",
            head: ["Category", "Contracted demand", "Fixed charge", "Energy charge"],
            rows: [
              ["LT III-B Industries and IT services", "0–50 kW", "₹84/kW a month", "₹8.25/kWh"],
              ["LT III-B", "Above 50 kW up to 112 kW", "₹165/kW a month", "₹8.25/kWh"],
              ["LT III-B", "Above 112 kW", "₹608/kW a month", "₹8.25/kWh"],
              ["LT V Commercial and general purpose", "0–50 kW", "₹110/kW a month", "₹10.45/kWh once use passes 50 units a month (₹6.65 below)"],
              ["LT V", "Above 50 kW up to 112 kW", "₹332/kW a month", "₹10.45/kWh"],
              ["LT V", "Above 112 kW", "₹608/kW a month", "₹10.45/kWh"],
              ["LT II-B(2) Private schools and colleges", "0–50 / 50–112 / above 112 kW", "₹110 / ₹359 / ₹608 per kW a month", "₹9.40/kWh"],
            ],
          },
          {
            kind: "p",
            text: "LT fixed charges are on contracted demand, per kW (order p. 36). An LT V shop, office or clinic pays ₹10.45 a unit, more than an HT commercial connection at ₹9.40. A large LT site should price out an HT connection.",
          },
        ],
      },
      {
        heading: "Billed demand: 90% of contract, at least",
        blocks: [
          {
            kind: "p",
            text: "On HT, the demand charge each month is on the higher of two numbers: the kVA actually recorded that month, or 90% of your contracted demand (order p. 24). Demand is measured over 15-minute intervals.",
          },
          {
            kind: "p",
            text: "Going over is costly. The kVA above your sanctioned demand is charged at double the normal rate, ₹1,216 instead of ₹608 (TN Electricity Supply Code, Regulation 5(2), p. 12). On LT, the excess demand charge is a percentage of the whole bill for every kW over: from 1% up to 3% per kW, rising to 10% for an LT service that keeps going above 150 kW until it moves to HT (Supply Code pp. 12–13).",
          },
          {
            kind: "note",
            text: "Worked example. An HT I unit has 1,000 kVA contracted and its highest demand in a year is 700 kVA. It is billed on 900 kVA (90%): 900 × ₹608 = ₹5,47,200 a month. At 800 kVA contracted it would be billed on 720 kVA: ₹4,37,760, or ₹13.13 lakh a year less. But one month at 850 kVA would cost 800 × ₹608 + 50 × ₹1,216 = ₹5,47,200, wiping out that month's saving.",
          },
        ],
      },
      {
        heading: "Peak hours cost 25% more; nights 5% less",
        blocks: [
          {
            kind: "table",
            head: ["Slot", "Hours", "Change on the energy charge"],
            rows: [
              ["Morning peak", "06:00–10:00", "+25%"],
              ["Evening peak", "18:00–22:00", "+25%"],
              ["Night", "22:00–05:00", "−5%"],
              ["Rest of the day", "05:00–06:00 and 10:00–18:00", "Normal rate"],
            ],
          },
          {
            kind: "p",
            text: "This applies to all HT consumers except lift irrigation, temporary supply and EV charging (order p. 24). It also applies to LT III-B industry, LT V commercial and LT II-B institutions (pp. 35–36). At HT I rates, a peak unit costs ₹9.375 and a night unit ₹7.125.",
          },
          {
            kind: "p",
            text: "LT consumers without a ToD meter are charged the 25% on a fifth of their total units. You can ask TNPDCL to fit a ToD meter, which it must do within 15 days, or buy one yourself (pp. 35–36).",
          },
        ],
      },
      {
        heading: "Power factor: a penalty, no reward",
        blocks: [
          {
            kind: "table",
            head: ["Average power factor (HT)", "Compensation charge"],
            rows: [
              ["0.90 and above", "Nil"],
              ["Below 0.90, down to 0.85", "1% of current consumption charges for every 0.01 below 0.90"],
              ["Below 0.85, down to 0.75", "1.5% for every 0.01 below 0.90"],
              ["Below 0.75", "2% for every 0.01 below 0.90"],
            ],
          },
          {
            kind: "p",
            text: "LT III-B and LT V three-phase services must hold 0.85: 1% for every 0.01 below that down to 0.75, and 1.5% below 0.75 (order pp. 23 and 35). Neither the tariff order nor the Supply Code pays an incentive for a high power factor. So the goal is to stay at 0.90 or above, every month.",
          },
        ],
      },
      {
        heading: "Open access: wheeling and cross-subsidy surcharge",
        blocks: [
          {
            kind: "table",
            head: ["HT category", "Cross-subsidy surcharge"],
            rows: [
              ["HT I industry", "₹1.99/kWh"],
              ["HT II(A)", "₹2.19/kWh"],
              ["HT II(B)", "₹2.46/kWh"],
              ["HT III commercial and HT V", "₹2.57/kWh"],
            ],
          },
          {
            kind: "p",
            text: "The HT wheeling charge is ₹1.04 per kWh. TNERC kept the wheeling charge and cross-subsidy surcharge at their FY 2025-26 levels for FY 2026-27 (Order No. 7 of 2026, p. 20; Order No. 6 of 2025, pp. 19–20). Other open access charges and any additional surcharge come on top.",
          },
        ],
      },
      {
        heading: "What to do, and how we help",
        blocks: [
          {
            kind: "list",
            items: [
              "Check your category. IT services belong on HT I or LT III-B, not on the commercial HT III or LT V rate.",
              "Compare 12 months of recorded demand with 90% of your contracted demand. If you are always billed on the 90% floor, you may be paying for capacity you never use.",
              "Look at the power factor on every bill. Below 0.90 on HT, you pay a penalty every month.",
              "Move flexible load out of 06:00–10:00 and 18:00–22:00. Each unit moved from peak to night saves 30% of its energy charge.",
              "Electricity tax is charged on top of these rates, at the state government's rate (order p. 25).",
            ],
          },
          {
            kind: "p",
            text: "Deft Power checks your TNPDCL bills line by line: category, billed demand, power factor and ToD. The audit is free. Send us 12 months of bills.",
          },
          {
            kind: "note",
            text: "Rates are from TNERC Suo-motu Order No. 7 of 2026 (7 December 2026): HT table p. 19, HT schedules pp. 26–33, LT schedules pp. 46–57, billing rules pp. 23–24 and 35–36. Check your latest TNPDCL bill before relying on a figure.",
          },
        ],
      },
    ],
    faq: [
      { q: "What is the HT industrial tariff in Tamil Nadu 2026-27 per unit?", a: "HT I (industries, factories and IT services) pays ₹7.50 per kWh plus a demand charge of ₹608 per kVA a month, at every HT voltage (TNERC Suo-motu Order No. 7 of 2026). Peak-hour units cost 25% more and night units 5% less." },
      { q: "What is the HT commercial tariff in Tamil Nadu for 2026-27?", a: "HT III (offices, malls, hotels, private hospitals and other commercial users) pays ₹9.40 per kWh plus ₹608 per kVA a month." },
      { q: "Did Tamil Nadu raise electricity tariffs from 1 July 2026?", a: "No. TNERC worked out a 3.48% inflation-linked rise, but the state government absorbed it for subsidised categories and deferred it for the rest, so all rates stay at the July 2025 level (Order No. 7 of 2026, pp. 13–16)." },
      { q: "Is Tamil Nadu's HT tariff billed in kWh or kVAh?", a: "In kWh. A low power factor is charged through a separate compensation charge: 1% to 2% of current consumption charges for every 0.01 below 0.90." },
      { q: "What is the minimum demand charge for HT consumers in Tamil Nadu?", a: "You are billed on the higher of your recorded maximum demand and 90% of your contracted demand. Demand above the sanctioned level is charged at double the normal rate." },
      { q: "Do IT companies in Tamil Nadu get the industrial tariff?", a: "Yes, if they are IT services as defined in the state's ICT Policy 2008: HT I at ₹7.50 per kWh, or LT III-B at ₹8.25." },
    ],
    sources: [
      { label: "TNERC Suo-motu Order No. 7 of 2026 (7 December 2026, effective 1 July 2026): tariff tables pp. 16–19, HT schedules pp. 21–33, LT schedules pp. 35–61", url: "https://www.tnerc.tn.gov.in/Orders/files/TO-Suo-motu%20O071220261822.pdf" },
      { label: "TNERC Order No. 6 of 2025 (30 June 2025): wheeling charges p. 19, cross-subsidy surcharge p. 20", url: "https://www.tnerc.tn.gov.in/Orders/files/TO-Order%20No6300620252131.pdf" },
      { label: "Tamil Nadu Electricity Supply Code, as amended up to 31 March 2024: excess demand charges, Regulation 5(2), pp. 12–13; power factor, p. 6", url: "https://www.tnerc.tn.gov.in/Regulation/files/Reg-120620240214Eng.pdf" },
    ],
  },
  {
    slug: "haryana-contract-demand",
    metaTitle: "Contract demand penalty in Haryana 2026-27: ₹290/kVA fixed charge, MDI penalty, safe sizing (DHBVN, UHBVN)",
    metaDescription:
      "Haryana HT bills charge ₹290 per kVA of contract demand every month, used or not. How to read your MDI, size contract demand safely, and why the overdrawal penalty matters.",
    title: "Contract demand penalty in Haryana: what contract demand costs you, and how to size it safely",
    summary:
      "Every HT bill on DHBVN and UHBVN charges ₹290 per kVA of contract demand a month, whether you use it or not. Here is how to check whether yours is too high, what a safe margin looks like, and why cutting it too far is expensive too.",
    topic: "State guide",
    checked: "2026-12-25",
    sections: [
      {
        heading: "What you pay for, every month",
        blocks: [
          {
            kind: "p",
            text: "On Haryana's HT Supply tariff (industrial and commercial loads above 50 kW), the fixed charge is ₹290 per kVA of contract demand per month for FY 2026-27, at every supply voltage. It is billed on the contract demand itself, not on the demand you actually reach that month.",
          },
          {
            kind: "table",
            head: ["Contract demand you never use", "Fixed charge it costs a year"],
            rows: [
              ["50 kVA", "₹1.74 lakh"],
              ["100 kVA", "₹3.48 lakh"],
              ["250 kVA", "₹8.70 lakh"],
            ],
          },
          {
            kind: "p",
            text: "Offices and other non-domestic buildings above 50 kW that were merged into HT Supply without declaring a contract demand are charged the fixed charge on their full sanctioned load instead (DHBVN Sales Circular D-06/2026, notes to the tariff schedule).",
          },
        ],
      },
      {
        heading: "Check whether yours is too high",
        blocks: [
          {
            kind: "p",
            text: "Your bill prints the maximum demand (MDI) reached in the month, in kVA. Line up the last 12 bills and find the highest MDI. If that peak sits well below your contract demand month after month, you are paying for capacity you never draw.",
          },
          {
            kind: "list",
            items: [
              "Use 12 months, not one. Seasonal peaks (summer cooling, a busy quarter) set the number you actually need.",
              "Add the load you are sure is coming: a new line, a new floor, EV chargers.",
              "Keep headroom. Our working rule is about 15% above the highest MDI, rounded up. It is a rule of thumb, not a regulation; the right margin depends on how spiky your load is.",
            ],
          },
          {
            kind: "note",
            text: "Worked example. Contract demand 1,000 kVA; the highest MDI in 12 months is 720 kVA. With 15% headroom, 830 kVA would do. The 170 kVA difference costs 170 × ₹290 × 12 = ₹5.92 lakh a year in fixed charges alone.",
          },
        ],
      },
      {
        heading: "Why cutting too far is expensive too",
        blocks: [
          {
            kind: "p",
            text: "Going over your contract demand triggers an overdrawal (MDI) penalty. In HERC's FY 2026-27 tariff proceedings, industry objectors described Haryana's penalty as 25% of the whole month's energy and demand bill, even for a single, marginal excess, and said units keep 25–30% extra contract demand just to stay clear of it. HERC called the MDI penalty a regulatory tool and did not change it in that order.",
          },
          {
            kind: "p",
            text: "The same order notes that the DISCOMs have proposed a flexible load reduction scheme and a relaxation of MDI penalties. As of 25 December 2026 we have not found an order bringing either into force, so plan on today's rules.",
          },
          {
            kind: "p",
            text: "So the target is not the lowest possible contract demand. It is the level where the fixed charge you save clearly outweighs the risk of an occasional excess.",
          },
        ],
      },
      {
        heading: "How to change it",
        blocks: [
          {
            kind: "list",
            items: [
              "Apply to your DISCOM sub-division (DHBVN or UHBVN) for a reduction in contract demand.",
              "Ask before applying how long the change takes and how soon you could raise it again. Those terms come from HERC's Supply Code and the DISCOM's sales instructions, and they decide how much margin you need.",
              "Check the first bill after the change: the fixed charge should be on the new figure.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "What is the fixed charge for HT supply in Haryana in 2026-27?", a: "₹290 per kVA of contract demand per month, at every HT voltage, for both DHBVN and UHBVN (HERC tariff order for FY 2026-27; DHBVN Sales Circular D-06/2026)." },
      { q: "How much does unused contract demand cost in Haryana?", a: "Each kVA costs ₹290 a month, or ₹3,480 a year. 100 kVA you never use costs ₹3.48 lakh a year." },
      { q: "How much headroom should contract demand have over maximum demand?", a: "There is no regulated figure. We start from about 15% above the highest maximum demand in the last 12 months, then adjust for how spiky the load is and any planned additions, because going over triggers the overdrawal penalty." },
    ],
    sources: [
      { label: "HERC tariff order for FY 2026-27 (25 March 2026): fixed charges; objections on the MDI penalty, sections 2.4 and 2.4.14", url: "https://herc.gov.in/WriteReadData/Orders/O2026250325.pdf" },
      { label: "DHBVN Sales Circular D-06/2026: schedule of tariff for FY 2026-27, with notes", url: "https://dhbvn.org.in/staticContent/saleregulation/salecircular/circular2026/SC_D_2026-06.pdf" },
    ],
  },
  {
    slug: "power-factor-kvah-billing",
    metaTitle: "kVAh billing and power factor 2026-27: what a low power factor costs in Haryana, Maharashtra and UP",
    metaDescription:
      "On a kVAh bill, every point of power factor below 1 adds billed units. Worked examples at FY 2026-27 rates for DHBVN/UHBVN, MSEDCL and UPPCL, and how to fix it.",
    title: "kVAh billing: what a low power factor adds to your bill in Haryana, Maharashtra and UP",
    summary:
      "HT bills in Haryana, Maharashtra and Uttar Pradesh charge energy per kVAh, so a power factor of 0.94 instead of 0.99 quietly adds about 5% to the units you pay for. The arithmetic, worked at this year's rates, and what fixes it.",
    topic: "Tariff",
    checked: "2026-12-25",
    sections: [
      {
        heading: "Why power factor changes the units you pay for",
        blocks: [
          {
            kind: "p",
            text: "A kWh meter counts the energy your machines actually use. A kVAh meter counts apparent energy, which is kWh divided by the power factor. At a power factor of 1 the two are equal; at 0.94 you are billed for about 6.4% more kVAh than the kWh you used, and at 0.99 about 1% more.",
          },
          {
            kind: "table",
            head: ["Who is billed in kVAh", "FY 2026-27 energy charge"],
            rows: [
              ["Haryana HT Supply, 11 kV (DHBVN, UHBVN)", "₹6.95 per kVAh"],
              ["Maharashtra HT I(A) industry (MSEDCL)", "₹8.44 per kVAh"],
              ["Maharashtra HT II commercial (MSEDCL)", "₹13.72 per kVAh"],
              ["Uttar Pradesh HV-2 industry, up to 11 kV", "₹7.10 per kVAh"],
            ],
          },
          {
            kind: "p",
            text: "Haryana also bills LT supply in kVAh where the meter supports it, and Maharashtra bills LT non-residential loads above 20 kW in kVAh. Check the unit printed next to the energy charge on your bill.",
          },
        ],
      },
      {
        heading: "What it costs: one plant, four tariffs",
        blocks: [
          {
            kind: "p",
            text: "A plant uses 2,60,000 kWh a month. At a power factor of 0.94 it is billed 2,76,596 kVAh; at 0.99, 2,62,626 kVAh. The difference is 13,969 kVAh every month.",
          },
          {
            kind: "table",
            head: ["Tariff", "Extra a month", "Extra a year"],
            rows: [
              ["Haryana HT, 11 kV (₹6.95)", "₹97,088", "₹11.65 lakh"],
              ["Uttar Pradesh HV-2, up to 11 kV (₹7.10)", "₹99,183", "₹11.90 lakh"],
              ["Maharashtra HT I(A) (₹8.44)", "₹1,17,902", "₹14.15 lakh"],
              ["Maharashtra HT II commercial (₹13.72)", "₹1,91,661", "₹23.00 lakh"],
            ],
          },
          {
            kind: "note",
            text: "Energy charge only. Electricity duty, fuel surcharge and time-of-day adjustments are charged on the billed units too, so the real figure is a little higher.",
          },
        ],
      },
      {
        heading: "How to find yours and fix it",
        blocks: [
          {
            kind: "list",
            items: [
              "Read the average power factor off the bill, or divide kWh by kVAh if both are printed. Do it for 12 months: power factor often drops in the months the plant runs light.",
              "The usual fix is capacitor banks or an automatic power factor correction (APFC) panel sized to the plant's reactive load. Over-correcting can push power factor leading, so have it sized from a load study rather than by rule of thumb.",
              "Check it after the fix. A failed capacitor stage shows up as power factor slipping back, and on a kVAh bill that is money from the first month.",
            ],
          },
        ],
      },
      {
        heading: "Tamil Nadu: kWh billing, but a penalty below 0.90",
        blocks: [
          {
            kind: "p",
            text: "Tamil Nadu (TNPDCL) bills HT energy in kWh, so power factor does not change the units billed. Instead, an HT connection whose average power factor falls below 0.90 pays a compensation charge on its current consumption charges, for every 0.01 below 0.90: 1% if the power factor is 0.85 or above, 1.5% from below 0.85 to 0.75, and 2% below 0.75 (TNERC Order No. 7 of 2026, p. 23). There is no reward for running above 0.90.",
          },
          {
            kind: "table",
            head: ["Same plant on HT I (₹7.50/kWh), 2,60,000 kWh a month", "Charge", "A year, on the energy charge alone"],
            rows: [
              ["Power factor 0.90 or above", "Nil", "Nil"],
              ["Power factor 0.88 (2 × 1%)", "2%", "₹4.68 lakh"],
              ["Power factor 0.84 (6 × 1.5%)", "9%", "₹21.06 lakh"],
            ],
          },
          {
            kind: "p",
            text: "The order does not say whether \"current consumption charges\" includes the demand charge, so these figures use the energy charge only; the real charge can be higher.",
          },
        ],
      },
    ],
    faq: [
      { q: "What is kVAh billing?", a: "Energy is charged on apparent energy (kVAh), which equals real energy (kWh) divided by the power factor. A power factor below 1 means more billed units for the same work." },
      { q: "How much does a power factor of 0.94 cost compared with 0.99?", a: "About 5% more billed units. For a plant using 2,60,000 kWh a month on Haryana's 11 kV HT tariff (₹6.95/kVAh), that is about ₹11.65 lakh a year in energy charges." },
      { q: "Which states bill HT consumers in kVAh?", a: "Among the states we cover, Haryana (DHBVN, UHBVN), Maharashtra (MSEDCL) and Uttar Pradesh (UPPCL) all charge HT energy per kVAh in their FY 2026-27 tariff schedules. Tamil Nadu (TNPDCL) bills in kWh but charges a penalty when power factor falls below 0.90." },
    ],
    sources: [
      { label: "HERC tariff order for FY 2026-27 (25 March 2026)", url: "https://herc.gov.in/WriteReadData/Orders/O2026250325.pdf" },
      { label: "DHBVN Sales Circular D-06/2026: schedule of tariff for FY 2026-27", url: "https://dhbvn.org.in/staticContent/saleregulation/salecircular/circular2026/SC_D_2026-06.pdf" },
      { label: "MERC order, Case No. 75 of 2025 (post-remand), 25 March 2026: FY 2026-27 tariffs", url: "https://www.mahadiscom.in/wp-content/uploads/2026/07/Tariff-Order_Case-No.-75-of-2025-dated-25th-March-2026.pdf" },
      { label: "UPERC tariff order FY 2026-27: rate schedules HV-1, HV-2", url: "https://uppcl.org/site/writereaddata/siteContent/202607041714155157Tariff%20ORDER%202026-27.pdf" },
      { label: "TNERC Suo-motu Order No. 7 of 2026 (7 December 2026): HT power factor compensation, p. 23", url: "https://www.tnerc.tn.gov.in/Orders/files/TO-Suo-motu%20O071220261822.pdf" },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
