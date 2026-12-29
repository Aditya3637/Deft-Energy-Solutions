/**
 * How we cut a client's power cost: three pillars, each backed by checks in
 * the 58-point engine (lib/loss-taxonomy.ts). Check counts per pillar are
 * computed from the taxonomy so they can't drift. Every engagement is scoped
 * per site, so the site shows how we charge, not a price list.
 */
import { LOSS_CHECKS } from "@/lib/loss-taxonomy";

const count = (cats: number[]) => LOSS_CHECKS.filter((c) => cats.includes(c.category)).length;

export type Pillar = {
  id: "fix-the-bill" | "cheaper-power" | "use-less";
  step: string;
  name: string;
  tagline: string;
  checks: number;
  highlights: { title: string; body: string }[];
  outcome: string;
};

export const PILLARS: Pillar[] = [
  {
    id: "fix-the-bill",
    step: "Inside your bill",
    name: "Fix the bill",
    tagline: "Stop paying for things you never used.",
    checks: count([1, 2, 3, 4, 5, 6, 9]),
    highlights: [
      { title: "Contract demand", body: "Right-size the kVA you pay a fixed charge on every month, and stop excess-demand penalties." },
      { title: "Power factor and kVAh billing", body: "Where you're billed in kVAh, poor power factor inflates every unit. APFC and monitoring fix it." },
      { title: "Harmonics and power quality", body: "Harmonics inflate kVAh, overheat cables and kill capacitors. We find them and size the filter." },
      { title: "Tariff category and state benefits", body: "Industrial instead of commercial tariff for IT/ITeS, GCC power subsidies and duty exemptions, plus time-of-day, meter and billing errors." },
    ],
    outcome: "No capex for most fixes. We file the corrections with the DISCOM and recover what's been overbilled.",
  },
  {
    id: "cheaper-power",
    step: "Outside your plant",
    name: "Buy cheaper power",
    tagline: "Replace DISCOM units with cheaper ones, priced on landed cost.",
    checks: count([7]),
    highlights: [
      { title: "Open access solar and wind", body: "From 100 kW of load: power from a plant elsewhere, with every surcharge counted before you sign." },
      { title: "Hybrid, battery and round-the-clock", body: "Solar + wind, solar + storage, or firm RTC supply for plants that run all night." },
      { title: "Group captive", body: "Own 26% of a plant with other buyers and drop the cross-subsidy surcharge, structured within the 2026 rules." },
      { title: "Power exchange", body: "Day-ahead, real-time and green markets on IEX, through licensed traders, for load you can shift." },
    ],
    outcome: "We compare quotes from several suppliers. We don't sell power, so the cheapest structure wins.",
  },
  {
    id: "use-less",
    step: "Across your operations",
    name: "Use less",
    tagline: "Cut the units themselves, with automation that pays for itself.",
    checks: count([8, 10]),
    highlights: [
      { title: "IoT sub-metering", body: "See where every unit goes, by line, floor or machine, every 15 minutes." },
      { title: "HVAC automation", body: "Set-points, schedules and chiller sequencing that stop over-cooling, usually the biggest load in a building." },
      { title: "Lighting automation", body: "Occupancy and daylight controls so lights run only where and when they're needed." },
      { title: "Scheduling and load shifting", body: "Move flexible loads out of peak hours and switch off night, weekend and holiday waste." },
    ],
    outcome: "Measured against your own metered baseline, so the saving is proven, not estimated.",
  },
];

/** How an engagement is priced. Every deal is scoped to the site; no price list. */
export const ENGAGEMENT: { title: string; body: string }[] = [
  {
    title: "Free bill check first",
    body: "One bill gets you a written check with the overpayment in rupees. No obligation, no card.",
  },
  {
    title: "A fixed-fee assessment",
    body: "For one fixed fee, quoted up front, we find every saving that fits your load, state and DISCOM, in order of payback, and agree a baseline with you in writing.",
  },
  {
    title: "Fixes with partners",
    body: "We deliver the fixes with vetted installers, developers and licensed traders, each priced in the proposal as a fixed price or a share of verified savings, whichever you prefer.",
  },
  {
    title: "Nothing hidden",
    body: "If a supplier or installer pays us anything, you see it in the proposal before you sign.",
  },
];

export const FAQ: { q: string; a: string }[] = [
  {
    q: "What does the free bill check cost me?",
    a: "Nothing. Send one recent bill. We go through it and tell you, in rupees, what you are overpaying and how to fix it. There is no obligation to go further.",
  },
  {
    q: "How do you measure the savings?",
    a: "Before we start, we agree a baseline with you: your last 12 months of bills, adjusted for production. After the fix, savings are what you pay below that baseline, read from your DISCOM bills. You see the working every month.",
  },
  {
    q: "Are you a power trader or a solar developer?",
    a: "No. We are independent. We don't own plants or sell units, so we have no reason to push one option. We compare open access, the exchange, solar PPAs and storage, and recommend whatever saves you the most. Licensed traders and developers sign directly with you, and any fee they pay us is shown in your proposal.",
  },
  {
    q: "Is my plant big enough for open access?",
    a: "Green energy open access is allowed from 100 kW of connected load, and conventional open access usually needs 1 MW or more. Below that, fixing the bill, rooftop solar and automation are usually the bigger levers. Use the quick check on this page.",
  },
  {
    q: "Can you help us reach net zero for Scope 2?",
    a: "Yes. We baseline your Scope 2 emissions from your electricity bills, plan the route to your target with each option priced in rupees (rooftop solar, green open access, group captive, a DISCOM green tariff, and certificates for the remainder), buy the renewable power through a competitive quote, and keep the evidence your BRSR report and assurance provider ask for. We don't certify emissions ourselves.",
  },
  {
    q: "Which states do you work in?",
    a: "We work across India: bill audits for any DISCOM, and open access and solar deals in any state. We already track every tariff row for Haryana, Tamil Nadu, Maharashtra and Uttar Pradesh, and read the tariff order for any other state when your bill arrives.",
  },
  {
    q: "What happens to my bill and data?",
    a: "Your bill is used only to prepare your audit. We never share it or sell it, and we delete it on request.",
  },
];
