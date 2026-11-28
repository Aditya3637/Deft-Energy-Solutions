/**
 * The public knowledge hub: plain-English guides to the rules that move a
 * business's power bill. Every factual claim carries a source, and every
 * guide a "checked" date — regulations change, so re-check before re-dating.
 * To publish a new guide, add an entry here; the hub and the page pick it up.
 */
export type GuideBlock =
  | { kind: "p"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "table"; head: string[]; rows: string[][] }
  | { kind: "note"; text: string };

export type Guide = {
  slug: string;
  title: string;
  summary: string;
  topic: "Policy" | "Tariff" | "Buying power";
  checked: string; // ISO date the facts were last verified
  sections: { heading: string; blocks: GuideBlock[] }[];
  sources: { label: string; url: string }[];
};

export const GUIDES: Guide[] = [
  {
    slug: "which-clean-power-deal-fits",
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
    title: "IT and ITeS offices: you may be paying commercial tariff when industrial applies",
    summary:
      "Several states let certified IT and ITeS units pay the industrial rate instead of the higher commercial one. Which states, and how to claim it.",
    topic: "Tariff",
    checked: "2026-11-28",
    sections: [
      {
        heading: "Why it matters",
        blocks: [
          {
            kind: "p",
            text: "Offices are usually billed on a commercial tariff, which is among the most expensive categories because it cross-subsidises other consumers. Where a state's IT policy and tariff order put certified IT and ITeS units on the industrial schedule, the difference on a large office or campus can be substantial every month.",
          },
        ],
      },
      {
        heading: "Where it applies",
        blocks: [
          {
            kind: "table",
            head: ["State", "What the rules say"],
            rows: [
              ["Karnataka", "KERC's tariff order applies the HT2A industrial schedule to IT and ITeS entities certified by the state IT & BT department or the Government of India. Government guidance has withdrawn the concession on the main meter for units in IT parks or rented premises, so check how your premises is metered."],
              ["Maharashtra", "The HT I industrial category covers IT and ITeS units as defined in the state IT/ITeS policy."],
              ["Telangana", "Units under the state ITeS policy have been placed in the industrial category, according to filings before the state commission. Confirm against the current tariff order."],
            ],
          },
          {
            kind: "note",
            text: "Other states have their own rules, and some DISCOMs have tried to back-bill IT consumers at commercial rates (Karnataka's High Court quashed such demands in several cases). Get the classification right in writing.",
          },
        ],
      },
      {
        heading: "How to claim it",
        blocks: [
          {
            kind: "list",
            items: [
              "Get the IT/ITeS registration or certificate your state's tariff order asks for (state IT department, or STPI where accepted).",
              "Apply to your DISCOM to change the tariff category on the connection, citing the tariff order clause.",
              "Check the next bill is on the industrial schedule, and keep the approval on file in case of a later audit.",
            ],
          },
        ],
      },
    ],
    sources: [
      { label: "JSA: Threat of back-billing charges on IT companies (Karnataka)", url: "https://www.jsalaw.com/newsletters-and-updates/jsa-prism-real-estate-august-2023/" },
      { label: "Mondaq: Karnataka High Court on software industries' HT2A tariff", url: "https://www.mondaq.com/india/oil-gas--electricity/661612/karnataka-high-court-rules-on-entitlement-of-software-industries-to-concessional-rate-of-power-tariff-under-ht2a-category" },
      { label: "BEST tariff booklet (Maharashtra HT I industrial category)", url: "https://customercare.bestundertaking.com/pdf/Tariff%20Booklet%20English.pdf" },
      { label: "Telangana: filing before TGERC on ITeS category", url: "https://tgerc.telangana.gov.in/file_upload/uploads/Objections%20Received/ARR%20Objection%2022-23/Both%20SP%20&%20NP/COAI.pdf" },
    ],
  },
  {
    slug: "group-captive-2026-rules",
    title: "Group captive after the 2026 rule change",
    summary:
      "Owning 26% of a solar or wind plant and using 51% of its output can remove the cross-subsidy surcharge. The March 2026 amendment changed how that is checked.",
    topic: "Policy",
    checked: "2026-11-28",
    sections: [
      {
        heading: "What group captive is",
        blocks: [
          {
            kind: "p",
            text: "In a group captive structure, several businesses together own at least 26% of a generating company and consume at least 51% of its output. Captive users are exempt from the cross-subsidy surcharge and additional surcharge, which is often the largest charge in an open access deal.",
          },
        ],
      },
      {
        heading: "What the Electricity (Amendment) Rules, 2026 changed",
        blocks: [
          {
            kind: "list",
            items: [
              "The 26% ownership and 51% consumption tests stay, checked over the financial year.",
              "Compliance is now verified on the aggregate consumption of all captive users together.",
              "Each user's captive benefit is capped at its proportionate entitlement; a user holding 26% or more on its own is exempt from that cap.",
              "The proportionality provisions apply from 1 April 2026.",
            ],
          },
          {
            kind: "note",
            text: "Summarised from law-firm commentary on the notified rules. Structure any group captive investment with the gazette text and legal advice.",
          },
        ],
      },
    ],
    sources: [
      { label: "pv magazine India: Key changes under the Electricity (Amendment) Rules, 2026", url: "https://www.pv-magazine-india.com/2026/03/31/reforming-captive-power-in-india-key-changes-under-the-electricity-amendment-rules-2026" },
      { label: "Khaitan & Co: Electricity Amendment Rules 2026", url: "https://www.khaitanco.com/sites/default/files/2026-03/ERGO_Electricity%20Amendment%20Rules%202026_20%20March%202026.pdf" },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
