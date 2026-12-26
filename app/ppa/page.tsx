import { DealStructureSection, PowerDealsSection } from "@/components/marketing/home-sections";
import Link from "next/link";

import { istsTotals } from "@/lib/ists-summary";
import { Check, Factory, Wind } from "lucide-react";

import { PublicShell } from "@/components/layout/public-shell";
import { Audience, Band, BandHead, PageHero, btn, type Who } from "@/components/site/kit";
import { ClosingCta } from "@/components/site/closing-cta";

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
    cost: "No cross-subsidy surcharge or additional surcharge. In Haryana at HT that is ₹1.45 + ₹1.09 a unit you don't pay.",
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
  ["We match buyers", "Businesses that come through our bill audit, where your power lands cheaper than their DISCOM tariff."],
  ["A case per buyer", "Landed cost at the buyer's gate, built on the regulator's own charges."],
  ["Term sheet to approvals", "We carry the buyer through structure, terms and open access paperwork."],
];

function DealDiagram() {
  const t = istsTotals();
  return (
    <figure aria-label="How a PPA connects a generator to your plant" className="rounded-md border border-white/15 bg-white/[0.05] p-6">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-center">
        <div className="rounded-md bg-white/10 p-4">
          <Wind className="mx-auto h-7 w-7 text-[hsl(199_65%_60%)]" aria-hidden />
          <p className="mt-2 text-sm font-medium">The generator</p>
          <p className="text-xs text-white/55">solar, wind, storage</p>
        </div>
        <div className="flex flex-col items-center gap-1 text-[11px] text-white/60">
          <span>power price</span>
          <svg width="70" height="14" aria-hidden><line x1="0" x2="62" y1="7" y2="7" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" /><path d="M62 2 L70 7 L62 12 Z" fill="currentColor" /></svg>
          <span>+ grid charges</span>
        </div>
        <div className="rounded-md bg-white/10 p-4">
          <Factory className="mx-auto h-7 w-7 text-[hsl(152_45%_62%)]" aria-hidden />
          <p className="mt-2 text-sm font-medium">Your plant</p>
          <p className="text-xs text-white/55">landed cost at your gate</p>
        </div>
      </div>
      <div className="mx-auto mt-4 h-6 w-px bg-white/25" />
      <div className="rounded-md bg-primary px-4 py-3 text-center text-sm">
        We model every structure for both sides, run the terms and the approvals, and sell no power ourselves.
      </div>
      <p className="mt-5 text-sm text-white/70">
        <span className="font-display text-2xl text-white">{Math.round(t.mw / 1000)} GW</span> of plants from {t.developers} developers are
        waiting for an inter-state connection. <Link href="/data/" className="text-[hsl(152_45%_62%)] underline underline-offset-4">See who, by state</Link>
      </p>
    </figure>
  );
}

function Track({ who, title, steps }: { who: Who; title: string; steps: string[][] }) {
  return (
    <div>
      <Audience who={who} className="mb-4" />
      <h3 className="text-3xl font-medium">{title}</h3>
      <ol className="relative mt-8 space-y-7 border-l-2 border-ink/15 pl-8">
        {steps.map(([t, b], i) => (
          <li key={t} className="relative">
            <span className={"absolute -left-[2.85rem] flex h-9 w-9 items-center justify-center rounded-full text-sm font-medium " + (who === "developers" ? "bg-[hsl(199_65%_42%)] text-white" : "bg-ink text-white")}>{i + 1}</span>
            <p className="font-display text-lg font-medium">{t}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{b}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function PpaPage() {
  return (
    <PublicShell>
      <PageHero
        who={["owners", "developers"]}
        title="From your bill to a signed power purchase agreement."
        intro="In India the structure of a green power deal decides the saving more than the power price does. We model every structure at your gate, find plants that can reach you, and carry the deal through terms and approvals."
        actions={<>
          <Link href="/green-power/buy/?src=ppa" className={btn.light}>I buy power</Link>
          <Link href="/green-power/sell/?src=ppa" className={btn.ghostDark}>I have power to sell</Link>
        </>}
        visual={<DealDiagram />}
      />

      <Band id="structures" tone="white">
        <BandHead who="owners" title="Five ways to buy green power." intro="Each one costs differently at your gate. The cheapest power price is often not the cheapest deal." />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-md border border-ink/15 bg-ink/15 md:grid-cols-2 lg:grid-cols-3">
          {STRUCTURES.map((st, i) => (
            <li key={st.name} className="flex flex-col bg-white p-6">
              <span className="font-display text-sm text-muted-foreground">{String.fromCharCode(65 + i)}</span>
              <h3 className="mt-1 text-2xl font-medium">{st.name}</h3>
              <p className="mt-3 text-sm leading-relaxed">{st.what}</p>
              <dl className="mt-4 flex-1 space-y-3 text-sm">
                <div><dt className="text-xs font-medium text-[hsl(38_70%_30%)]">Charges</dt><dd className="mt-0.5 text-muted-foreground">{st.cost}</dd></div>
                <div><dt className="text-xs font-medium text-primary">Fits</dt><dd className="mt-0.5 text-muted-foreground">{st.fits}</dd></div>
              </dl>
              <Link href={`/guides/${st.guide}/`} className="mt-5 text-sm font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">Read the guide</Link>
            </li>
          ))}
          <li className="flex flex-col justify-center bg-ink p-6 text-white">
            <p className="font-display text-2xl font-medium">Not sure which fits?</p>
            <p className="mt-2 text-sm text-white/70">Send one bill and we&rsquo;ll price each structure for your plant.</p>
            <Link href="/contact/" className="mt-5 inline-flex w-fit rounded-md bg-white px-4 py-2 text-sm font-medium text-ink">Get the comparison</Link>
          </li>
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">Rules and charges differ by state and change with each tariff order. Each structure links to a sourced guide.</p>
      </Band>

      <Band id="steps">
        <BandHead title="Two sides of the same deal." intro="Find your side. Buyers and generators go through different steps, and we run both." />
        <div className="mt-14 grid gap-16 lg:grid-cols-2">
          <Track who="owners" title="If you buy power: six steps" steps={BUYER_STEPS} />
          <Track who="developers" title="If you sell power: four steps" steps={GENERATOR_STEPS} />
        </div>
      </Band>

      <DealStructureSection />
      <PowerDealsSection />

      <Band id="terms" tone="white">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div>
            <BandHead who={["owners", "managers"]} title="The terms we check before anyone signs." />
            <ul className="mt-10 grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2">
              {TERMS.map((t) => <li key={t} className="flex gap-3 border-t border-ink/10 pt-4"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />{t}</li>)}
            </ul>
          </div>
          <div className="space-y-6 self-start rounded-md bg-background p-6 sm:p-8">
            <div>
              <h3 className="text-xl font-medium">How we are paid</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                We are independent: we don&rsquo;t own plants or sell units. Traders and developers sign directly with you.
                Any fee they pay us is shown in your proposal. For bill fixes, you pay only from verified savings.
              </p>
              <Link href="/pricing/" className="mt-3 inline-block text-sm font-medium text-primary hover:underline">How we charge</Link>
            </div>
            <div className="border-t border-ink/10 pt-6">
              <h3 className="text-xl font-medium">Where we work</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Business buyers across India. We already track every tariff row for Haryana, Tamil Nadu, Maharashtra and Uttar Pradesh, and read
                the order for any other state when your bill arrives. Generators anywhere that can deliver to them.{" "}
                <Link href="/green-power/supply-tracker/" className="text-primary hover:underline">See capacity by state</Link>.
              </p>
            </div>
          </div>
        </div>
      </Band>

      <ClosingCta who={["owners", "developers"]} />
    </PublicShell>
  );
}
