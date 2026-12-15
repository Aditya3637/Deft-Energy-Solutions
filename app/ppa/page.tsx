import { DealStructureSection, PowerDealsSection } from "@/components/marketing/home-sections";
import Link from "next/link";

import { istsTotals } from "@/lib/ists-summary";
import { Check } from "lucide-react";

import { PublicShell } from "@/components/layout/public-shell";
import { Button } from "@/components/ui/button";

export const metadata = {
  alternates: { canonical: "/ppa/" },
  title: "PPA deals: how a business signs a green power deal in India",
  description:
    "Captive and group captive, third-party open access, virtual PPAs, rooftop and the exchange: what each costs at your gate, the steps from bill to signed PPA, and the terms we check for buyers and generators.",
};

// Every rule here must match the sourced guides it links to.
const STRUCTURES = [
  {
    name: "Group captive",
    what: "You and other buyers own at least 26% of a plant and use at least 51% of its output each year.",
    cost: "No cross-subsidy surcharge or additional surcharge. In Haryana at HT that is ₹1.45 + ₹1.37 a unit you don't pay.",
    fits: "Steady loads that can commit for the long term and put in equity.",
    guide: "group-captive-2026-rules",
  },
  {
    name: "Third-party open access PPA",
    what: "You buy from a generator's plant under a long-term contract and pay the grid charges to bring it to your gate.",
    cost: "Wheeling, transmission, cross-subsidy surcharge and, unless exempt, additional surcharge on top of the power price.",
    fits: "Buyers that want no equity. The price has to beat your tariff after every charge.",
    guide: "green-energy-open-access-who-qualifies",
  },
  {
    name: "Virtual PPA",
    what: "A financial contract under CERC's guidelines: you keep buying from your DISCOM and settle the price difference with the generator.",
    cost: "No change to your supply or grid charges; the green attributes come with the contract.",
    fits: "Sites that can't take open access but need renewable claims.",
    guide: "which-clean-power-deal-fits",
  },
  {
    name: "Rooftop or on-site solar",
    what: "A plant on your own roof or land, bought outright or paid for per unit.",
    cost: "No open access charges; limited by your roof or land.",
    fits: "Daytime loads with space.",
    guide: "which-clean-power-deal-fits",
  },
  {
    name: "Power exchange",
    what: "Day-ahead, real-time and green markets, bought through a licensed trader.",
    cost: "Price changes every 15 minutes; open access charges still apply.",
    fits: "Flexible loads and short-term top-ups.",
    guide: "which-clean-power-deal-fits",
  },
];

const BUYER_STEPS = [
  ["Your bill and load", "One bill to start; 12 months of bills and the 15-minute load profile for a deal."],
  ["Landed cost of every structure", "Power price plus every charge in your state, at your voltage, against what the DISCOM charges you."],
  ["A shortlist of plants", "Plants that can reach you, by grid connection, start date and the capacity still free."],
  ["Term sheet", "We negotiate the terms below with the generator, and you see every fee."],
  ["Approvals", "Open access or captive application with the state nodal agency and your DISCOM; contract demand adjusted."],
  ["After the switch", "We check every bill against the PPA and the tariff order, so the promised saving shows up."],
];

const TERMS = [
  "Tenure, lock-in and early exit payments",
  "Tariff, escalation and how it compares with your tariff over time",
  "Change in law: who pays if charges such as the ISTS waiver or surcharges change",
  "Curtailment, deemed generation and minimum offtake",
  "Banking rules in your state and what happens to surplus units",
  "Payment security: letter of credit or other security",
  "For group captive: the SPV, the 26% equity and how the 51% use is verified each year",
];

const GENERATOR_STEPS = [
  ["Tell us the plant", "Technology, MW free, state, grid connection and start date. Nothing is published."],
  ["We match buyers", "Businesses whose bills, load and tariff we have already read, where your power lands cheaper."],
  ["A case per buyer", "Landed cost at the buyer's gate, built on the regulator's own charges."],
  ["Term sheet to approvals", "We carry the buyer through structure, terms and open access paperwork."],
];

export default function PpaPage() {
  return (
    <PublicShell>
      <section className="border-b bg-muted/30">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
          <h1 className="mt-2 max-w-4xl text-3xl font-semibold tracking-tight sm:text-5xl">From your bill to a signed power purchase agreement</h1>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
            In India the structure of a green power deal decides the saving more than the power price does. We model every
            structure at your gate, find plants that can reach you, and carry the deal through terms and approvals. We work
            with buyers and generators, and we sell no power ourselves.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" asChild><Link href="/green-power/buy/?src=ppa">I buy power</Link></Button>
            <Button size="lg" variant="outline" asChild><Link href="/green-power/sell/?src=ppa">I have power to sell</Link></Button>
          </div>
        </div>
      </section>

      <section className="bg-ink text-background">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-6 px-4 py-8 sm:px-6">
          <p className="max-w-2xl">
            <span className="font-display text-2xl font-semibold tabular-nums">{Math.round(istsTotals().mw / 1000)} GW</span>{" "}
            <span className="text-background/75">of renewable and storage plants are waiting for an inter-state grid connection, from {istsTotals().developers} developers. We track every one.</span>
          </p>
          <Link href="/data/" className="rounded-md bg-background px-4 py-2 text-sm font-medium text-ink hover:bg-background/90">See who is building, by state</Link>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Five ways to buy green power</h2>
        <div className="mt-6 overflow-x-auto rounded-md border border-ink/15">
          <table className="w-full min-w-[760px] text-sm">
            <thead className="bg-muted/50 text-left">
              <tr>{["Structure", "What it is", "Charges", "Fits"].map((h) => <th key={h} className="px-4 py-2 font-medium">{h}</th>)}</tr>
            </thead>
            <tbody>
              {STRUCTURES.map((s) => (
                <tr key={s.name} className="border-t align-top">
                  <td className="px-4 py-3 font-medium"><Link href={`/guides/${s.guide}/`} className="hover:text-primary">{s.name}</Link></td>
                  <td className="px-4 py-3 text-muted-foreground">{s.what}</td>
                  <td className="px-4 py-3 text-muted-foreground">{s.cost}</td>
                  <td className="px-4 py-3 text-muted-foreground">{s.fits}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">Rules and charges differ by state and change with each tariff order. Each structure links to a sourced guide.</p>
      </section>

      <section className="border-y bg-muted/30">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">For buyers: six steps</h2>
            <ol className="mt-6 space-y-4">
              {BUYER_STEPS.map(([t, b], i) => (
                <li key={t} className="flex gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">{i + 1}</span>
                  <div><div className="font-medium">{t}</div><p className="text-sm text-muted-foreground">{b}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">For generators: four steps</h2>
            <ol className="mt-6 space-y-4">
              {GENERATOR_STEPS.map(([t, b], i) => (
                <li key={t} className="flex gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary text-xs font-semibold text-primary">{i + 1}</span>
                  <div><div className="font-medium">{t}</div><p className="text-sm text-muted-foreground">{b}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <DealStructureSection />
      <PowerDealsSection />

      <section className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">The terms we check before anyone signs</h2>
          <ul className="mt-6 space-y-2 text-sm">
            {TERMS.map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{t}</li>)}
          </ul>
        </div>
        <div className="rounded-md border border-ink/15 bg-white p-6">
          <h2 className="font-semibold">How we are paid</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            We are independent: we don&rsquo;t own plants or sell units. Traders and developers sign directly with you.
            Any fee they pay us is shown in your proposal. For bill fixes, you pay only from verified savings.
          </p>
          <Link href="/pricing" className="mt-3 inline-block text-sm font-medium text-primary hover:underline">How we charge</Link>
          <h2 className="mt-6 font-semibold">Where we work</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Business buyers across India. We already track every tariff row for Haryana, Maharashtra and Uttar Pradesh, and read
            the order for any other state when your bill arrives. Generators anywhere that can deliver to them. <Link href="/green-power/supply-tracker/" className="text-primary hover:underline">See capacity by state</Link>.
          </p>
        </div>
      </section>
    </PublicShell>
  );
}
