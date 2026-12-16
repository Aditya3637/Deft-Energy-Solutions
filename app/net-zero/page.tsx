import Link from "next/link";
import { BadgeCheck, ClipboardList, Factory, FileSearch, Handshake, PlugZap, ShoppingCart, Sun } from "lucide-react";

import { PublicShell } from "@/components/layout/public-shell";
import { InView } from "@/components/home/in-view";
import { Audience, Band, BandHead, PageHero, btn } from "@/components/site/kit";
import { ClosingCta } from "@/components/site/closing-cta";

export const metadata = {
  alternates: { canonical: "/net-zero/" },
  title: "Renewable power and a net-zero plan for Scope 2 emissions",
  description:
    "Independent help for Indian businesses to cut Scope 2 emissions: a baseline from your bills, a year-by-year plan priced in rupees, renewable power bought through open access, group captive, rooftop solar, green tariffs or certificates, and the evidence your BRSR and assurance teams ask for.",
};

/*
 * Facts used on this page, checked 16 Dec 2026:
 * - Scope 2 = indirect emissions from purchased electricity; location-based and
 *   market-based methods (GHG Protocol Scope 2 Guidance, 2015). A revision with
 *   hourly matching and deliverability was consulted on Oct 2025 – Jan 2026 and is
 *   not final (ghgprotocol.org, Oct 2026 update).
 * - Grid emission factor: CEA CO2 Baseline Database (Version 22.0, Aug 2026).
 * - Green Energy Open Access Rules 2022: 100 kW threshold; DISCOM consumers can ask
 *   for green power at a green tariff set by the state commission; May 2023
 *   amendment allows pooling of connections in the same area.
 * - CERC REC Regulations 2022; RECs traded on the power exchanges.
 * - SEBI BRSR Core (circular 12 Jul 2023): Scope 1 and 2 disclosed, reasonable
 *   assurance phased in for the largest listed companies. Years left out on purpose:
 *   secondary sources disagree.
 */

const GLIDE = [
  { year: "Today", grid: 100, eff: 0, onsite: 0, oa: 0, cert: 0 },
  { year: "Year 1", grid: 82, eff: 8, onsite: 10, oa: 0, cert: 0 },
  { year: "Year 2", grid: 37, eff: 8, onsite: 10, oa: 45, cert: 0 },
  { year: "Year 3", grid: 0, eff: 10, onsite: 12, oa: 63, cert: 15 },
];
const PARTS = [
  { k: "grid", label: "Grid power, counted at the grid factor", cls: "bg-white/25" },
  { k: "eff", label: "Used less", cls: "bg-meter" },
  { k: "onsite", label: "Rooftop or on-site solar", cls: "bg-[hsl(84_55%_52%)]" },
  { k: "oa", label: "Open access, group captive or PPA", cls: "bg-[hsl(158_45%_52%)]" },
  { k: "cert", label: "Certificates for the remainder", cls: "bg-[hsl(199_65%_55%)]" },
] as const;

function GlidePath() {
  return (
    <InView as="figure" className="rounded-md border border-white/15 bg-white/[0.05] p-6">
      <figcaption className="mb-5 text-sm text-white/70">An illustrative Scope 2 plan: today&rsquo;s electricity use, and what removes or replaces the grid share each year</figcaption>
      <ul className="space-y-4">
        {GLIDE.map((g, i) => (
          <li key={g.year} className="grid grid-cols-[4rem_1fr] items-center gap-3 text-sm">
            <span className="text-white/75">{g.year}</span>
            <span className="flex h-6 gap-[2px] overflow-hidden rounded-[4px]">
              {PARTS.map((p) => {
                const v = g[p.k];
                return v > 0 ? (
                  <span key={p.k} className={"grow-x block h-full " + p.cls} style={{ width: `${v}%`, transitionDelay: `${i * 120}ms` }} title={`${p.label}: ${v}%`} />
                ) : null;
              })}
            </span>
          </li>
        ))}
      </ul>
      <ul className="mt-6 grid gap-2 text-xs text-white/70 sm:grid-cols-2">
        {PARTS.map((p) => (
          <li key={p.k} className="flex items-center gap-2"><span aria-hidden className={"h-2.5 w-2.5 rounded-sm " + p.cls} />{p.label}</li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-white/50">Shares are an example, not a forecast. Your plan is built from your own bills, load and state.</p>
    </InView>
  );
}

const BASICS = [
  {
    title: "Scope 2 is the electricity you buy",
    body: "Under the GHG Protocol, the emissions from purchased electricity are your Scope 2.",
  },
  {
    title: "It is reported two ways",
    body: "Location-based uses the grid average, from the Central Electricity Authority's CO2 baseline database. Market-based uses what you have contracted: open access, captive and rooftop supply, green tariffs and certificates. Only the market-based figure moves when you buy renewable power.",
  },
  {
    title: "The rules are tightening",
    body: "The GHG Protocol is revising its Scope 2 guidance and has consulted on hourly matching and deliverability for market-based claims. It is not final. We keep your records at the finest interval your meters allow, so your claims hold up if it is adopted.",
  },
];

const ROUTES = [
  {
    icon: Sun,
    name: "Rooftop or on-site solar",
    what: "Panels on your roof or land, owned or leased (RESCO).",
    counts: "Every unit generated is a unit you don't buy from the grid.",
    watch: "Limited by roof area; covers daytime only; check your state's net-metering and banking caps.",
  },
  {
    icon: PlugZap,
    name: "Green open access PPA",
    what: "Renewable power from a plant elsewhere, wheeled to you over the grid under a contract.",
    counts: "Contracted renewable units, backed by the plant's generation and settlement statements.",
    watch: "Allowed from 100 kW of contracted demand; connections in the same DISCOM area can be pooled to reach it. State charges and banking rules decide the landed cost.",
  },
  {
    icon: Factory,
    name: "Group captive",
    what: "You own at least 26% of a shared plant and take at least 51% of its output, which waives some open access surcharges.",
    counts: "As open access: contracted units from a named plant.",
    watch: "The 26% and 51% tests must hold every year, or the surcharges come back.",
  },
  {
    icon: ShoppingCart,
    name: "DISCOM green tariff",
    what: "Ask your DISCOM to supply green power on your existing connection, at a green tariff set by your state regulator.",
    counts: "Green units supplied by the DISCOM, with whatever attribute record it issues.",
    watch: "Usually a premium over the normal tariff. Ask in writing what certificate or statement you get for your reporting.",
  },
  {
    icon: BadgeCheck,
    name: "Renewable energy certificates",
    what: "RECs bought on the power exchanges, or I-RECs, each standing for 1 MWh of renewable generation.",
    counts: "A claim for the remainder you can't cover with physical supply.",
    watch: "They don't change the power you draw. Check which certificates your framework (BRSR, CDP, SBTi, RE100) accepts before you buy.",
  },
];

const STEPS = [
  { icon: FileSearch, title: "Baseline", body: "Your Scope 2 from 12 months of bills, location-based at CEA's latest grid factor and market-based from any contracts you already hold." },
  { icon: ClipboardList, title: "Plan", body: "A year-by-year path to your target. Each route priced in rupees per unit landed at your site and tonnes avoided, cheapest first." },
  { icon: Handshake, title: "Buy", body: "We run a competitive quote with licensed traders and developers, check every supplier, and you sign directly with the one you choose." },
  { icon: BadgeCheck, title: "Prove", body: "One evidence file each year: contracts, approvals, monthly generation and settlement statements, certificate redemptions and the working." },
];

export default function NetZeroPage() {
  return (
    <PublicShell>
      <PageHero
        who={["sustainability", "owners"]}
        title="Cut Scope 2 emissions with power that also cuts the bill."
        intro="We plan your route to net zero for purchased electricity, buy the renewable power, and keep the evidence your BRSR report and assurance provider will ask for. Independent: we own no plant and sell no units."
        actions={<>
          <a href="#how" className={btn.light}>How it works</a>
          <a href="#routes" className={btn.ghostDark}>Compare the routes</a>
        </>}
        visual={<GlidePath />}
      />

      <Band tone="white">
        <BandHead who={["sustainability", "managers"]} title="What counts against Scope 2." />
        <dl className="mt-12 grid gap-6 lg:grid-cols-3">
          {BASICS.map((b) => (
            <div key={b.title} className="rounded-md border border-ink/15 bg-background p-6">
              <dt className="font-display text-xl font-medium">{b.title}</dt>
              <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">{b.body}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-sm text-muted-foreground">
          Listed companies disclose Scope 1 and 2 emissions in their BRSR, and SEBI&rsquo;s BRSR Core requires reasonable assurance for the largest of them.
        </p>
      </Band>

      <Band id="routes">
        <BandHead
          who={["sustainability", "owners"]}
          title="Five ways to buy renewable power, and how each one counts."
          intro="Most plans combine two or three. We price each one at your site before you commit to any."
        />
        <ul className="mt-12 divide-y divide-ink/10 border-y-2 border-y-ink">
          {ROUTES.map((r) => (
            <li key={r.name} className="grid gap-4 py-7 lg:grid-cols-[3rem_minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white"><r.icon className="h-5 w-5" aria-hidden /></span>
              <div>
                <h3 className="text-2xl font-medium">{r.name}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{r.what}</p>
              </div>
              <dl className="grid gap-4 text-sm sm:grid-cols-2">
                <div className="rounded-md bg-[hsl(158_40%_94%)] p-3">
                  <dt className="text-xs font-medium text-primary">How it counts</dt>
                  <dd className="mt-1">{r.counts}</dd>
                </div>
                <div className="rounded-md bg-[hsl(38_80%_94%)] p-3">
                  <dt className="text-xs font-medium text-[hsl(38_70%_30%)]">Watch out for</dt>
                  <dd className="mt-1">{r.watch}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm">
          <Link href="/ppa/" className="font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">How a PPA deal works, step by step</Link>
        </p>
      </Band>

      <section id="how" className="blueprint scroll-mt-16 bg-ink text-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <Audience who={["sustainability", "owners"]} dark className="mb-5" />
          <h2 className="max-w-3xl text-4xl font-medium sm:text-5xl">From your bills to a claim you can defend, in four steps.</h2>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-md bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="bg-ink p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30"><s.icon className="h-5 w-5" aria-hidden /></span>
                  <span className="font-display text-sm text-white/55">Step {i + 1}</span>
                </div>
                <h3 className="mt-5 text-xl font-medium">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{s.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-3xl text-sm text-white/65">
            We don&rsquo;t certify emissions; your assurance provider does. We hand them the documents and the working, so nothing rests on our word.
          </p>
        </div>
      </section>

      <Band tone="white">
        <div className="grid gap-10 lg:grid-cols-2">
          <BandHead
            who={["owners", "sustainability"]}
            title="Greener and cheaper usually go together."
            intro="Where open access or captive solar lands below your grid tariff, the same contract cuts both the bill and Scope 2. The audit that finds what you overpay also works out, in rupees, whether that is true at your site and how far it takes you. Where a route costs more, the plan shows the premium before you choose."
          />
          <div className="self-end rounded-md border border-ink/15 bg-background p-6">
            <p className="font-display text-xl font-medium">Start with one bill</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              It gives us your tariff, load and connection, which is enough for a first Scope 2 baseline and a view of which routes your site qualifies for.
            </p>
            <Link href="/contact/" className={"mt-5 " + btn.primary}>Get a free bill audit</Link>
          </div>
        </div>
      </Band>

      <ClosingCta who={["owners", "sustainability"]} />
    </PublicShell>
  );
}
