/**
 * The public offer: three services, each paid from savings. Home and Pricing
 * both read from here so the terms can never drift apart. Fee numbers are the
 * founder's to set — change them here only.
 */
export type Offer = {
  id: "bill-fix" | "smart-supply" | "savings-watch";
  name: string;
  tagline: string;
  forWhom: string;
  whatWeDo: string[];
  fee: string;
  feeNote: string;
};

export const OFFERS: Offer[] = [
  {
    id: "bill-fix",
    name: "Bill Fix",
    tagline: "Stop overpaying on the bill you already get.",
    forWhom: "Every HT or LT business connection",
    whatWeDo: [
      "Free line-by-line audit of your bill (58 checks)",
      "Fix power factor penalties, wrong contract demand and tariff category",
      "Claim billing errors and excess charges back from the DISCOM",
      "We file and follow up; you just sign",
    ],
    fee: "25% of the savings",
    feeNote: "on the first 12 months of savings only. Nothing if we save nothing.",
  },
  {
    id: "smart-supply",
    name: "Smart Supply",
    tagline: "Buy power cheaper than your DISCOM tariff.",
    forWhom: "Plants with 100 kW or more of connected load",
    whatWeDo: [
      "Compare solar, wind, hybrid, solar + battery, round-the-clock, group captive and the exchange (IEX)",
      "Landed cost per unit with every charge and surcharge counted",
      "Quotes from several suppliers; we don't sell power ourselves",
      "Approvals, paperwork and switching handled for you",
    ],
    fee: "20% of the savings",
    feeNote: "for 3 years, measured against your own DISCOM baseline.",
  },
  {
    id: "savings-watch",
    name: "Savings Watch",
    tagline: "Keep the savings from slipping back.",
    forWhom: "Multi-site businesses and anyone after Bill Fix",
    whatWeDo: [
      "Every bill checked every month",
      "Alerts before a penalty or a demand overshoot lands",
      "One rupee view of savings across all your sites",
      "Quarterly review with an engineer",
    ],
    fee: "₹4,999 per site per month",
    feeNote: "free for the first 3 months after a Bill Fix. Cancel any time.",
  },
];

export const FAQ: { q: string; a: string }[] = [
  {
    q: "What does the free audit cost me?",
    a: "Nothing. Send one recent bill. An engineer goes through it and tells you, in rupees, what you are overpaying and how to fix it. There is no obligation to go further.",
  },
  {
    q: "How do you measure the savings you take a fee on?",
    a: "Before we start, we agree a baseline with you: your last 12 months of bills, adjusted for production. After the fix, savings are what you pay below that baseline, read from your DISCOM bills. You see the working every month.",
  },
  {
    q: "Are you a power trader or a solar developer?",
    a: "No. We are independent. We don't own plants or sell units, so we have no reason to push one option. We compare open access, the exchange, solar PPAs and storage, and recommend whatever saves you the most.",
  },
  {
    q: "Is my plant big enough for open access?",
    a: "Green energy open access is allowed from 100 kW of connected load, and conventional open access usually needs 1 MW or more. Below that, Bill Fix and rooftop solar are usually the bigger levers. Use the quick check on this page.",
  },
  {
    q: "Which states do you work in?",
    a: "We audit bills from any Indian DISCOM. For open access and solar deals we currently focus on North India: Haryana, Delhi NCR, Uttar Pradesh, Rajasthan and Punjab.",
  },
  {
    q: "What happens to my bill and data?",
    a: "Your bill is used only to prepare your audit. We never share it or sell it, and we delete it on request.",
  },
];
