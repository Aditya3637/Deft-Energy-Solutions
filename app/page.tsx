import Link from "next/link";
import {
  ArrowRight,
  BadgeIndianRupee,
  Check,
  FileText,
  MessageCircle,
  Minus,
  ScanSearch,
  Scissors,
  ArrowLeftRight,
  BatteryCharging,
  Coins,
  TrendingDown,
  Wrench,
  Handshake,
  Scale,
  BookOpenCheck,
  ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PublicShell } from "@/components/layout/public-shell";
import { LeadForm } from "@/components/lead/lead-form";
import { OfferCards } from "@/components/marketing/offer-cards";
import { Qualifier } from "@/components/marketing/qualifier";
import { AuditPreview } from "@/components/marketing/audit-preview";
import { IndependenceDiagram } from "@/components/marketing/independence-diagram";
import { LandedCostChart } from "@/components/marketing/landed-cost-chart";
import { Reveal } from "@/components/marketing/reveal";
import { FAQ } from "@/lib/offers";
import { GUIDES } from "@/lib/guides";
import { Newsletter } from "@/components/marketing/newsletter";
import { WHATSAPP_BILL_TEXT, whatsappLink } from "@/lib/contact";

// Commitments we make to every client. Each must stay literally true.
const PROMISES = [
  {
    icon: Handshake,
    title: "No saving, no fee",
    body: "We agree your baseline in writing before we start. Our fee is a share of savings on your actual bills.",
  },
  {
    icon: Scale,
    title: "Independent",
    body: "We own no plant and sell no units. If a supplier ever pays us, we tell you before you sign.",
  },
  {
    icon: BookOpenCheck,
    title: "Every number has a source",
    body: "Tariffs, surcharges and rules come from the regulator's own orders, cited in our reports and guides.",
  },
  {
    icon: ShieldCheck,
    title: "Your bills stay yours",
    body: "Used only for your audit, never shared or sold, deleted on request, in line with India's DPDP Act.",
  },
];

// How an engagement runs: bill in, audit out, fix paid from savings.
const loop = [
  {
    icon: FileText,
    step: "Send one bill",
    body: "WhatsApp a photo or upload the PDF. Any DISCOM, HT or LT.",
  },
  {
    icon: ScanSearch,
    step: "Free audit in 48 hours",
    body: "An engineer runs 58 checks and gives you the overpayment in rupees, and the cheapest way to buy power for your load.",
  },
  {
    icon: Wrench,
    step: "We fix it",
    body: "We file the corrections, run the supplier comparison and handle approvals. You sign off on each step.",
  },
  {
    icon: BadgeIndianRupee,
    step: "Pay from savings",
    body: "Our fee is a share of the savings on your actual bills, against a baseline you agree up front.",
  },
];

// Where we sit versus the usual ways a business buys power advice.
const compare: { row: string; us: boolean | string; trader: boolean | string; developer: boolean | string }[] = [
  { row: "Audits your current bill first", us: true, trader: false, developer: false },
  { row: "Compares open access, IEX, solar and storage", us: true, trader: "Only what they trade", developer: "Only their plant" },
  { row: "No minimum size for advice", us: true, trader: "Usually 0.5–1 MW+", developer: "Usually 1 MW+" },
  { row: "Fee only from verified savings", us: true, trader: "Margin in the unit rate", developer: "Margin in the PPA" },
  { row: "Watches every bill after the switch", us: true, trader: false, developer: false },
];

// The savings ladder — mirrors the in-app Savings Stack (lib/savings-stack.ts).
// Five distinct mechanisms by which Deft moves money off an electricity bill.
const ladder = [
  {
    icon: TrendingDown,
    verb: "Recover",
    title: "Bill leakages & hidden costs",
    body: "Power factor penalties, wrong contract demand, tariff misfit, billing errors, late fees — caught by 58 checks. No capex, immediate.",
  },
  {
    icon: Scissors,
    verb: "Reduce",
    title: "Cut the consumption itself",
    body: "Efficiency retrofits sized to your load — LED, HVAC, VFDs, compressed air. The cheapest unit is the one you never use.",
  },
  {
    icon: ArrowLeftRight,
    verb: "Reprice",
    title: "Buy power cheaper",
    body: "Open access and the power exchange (IEX/PXIL) — landed cost vs your DISCOM tariff, every charge accounted for.",
  },
  {
    icon: BatteryCharging,
    verb: "Generate",
    title: "Produce & store your own",
    body: "Solar, battery (peak-shaving + arbitrage), microgrid and VPP — sized from your real demand profile, not a generic calculator.",
  },
  {
    icon: Coins,
    verb: "Earn",
    title: "Money back",
    body: "Carbon credits (CCTS), demand-response revenue and bill-payment cashback — turn savings into income.",
  },
];

// The 10 leakage categories behind the 58-point diagnosis (the "Recover" rung).
const categories = [
  "Contract demand",
  "Power factor",
  "Time-of-day",
  "Power quality & harmonics",
  "Tariff & classification",
  "Metering & billing errors",
  "Procurement (solar / open access)",
  "Infrastructure losses",
  "Surcharge, tax & regulatory",
  "Operational waste",
];

export default function HomePage() {
  return (
    <PublicShell>
      {/* Hero */}
      <section className="relative overflow-hidden border-b">
        <div aria-hidden className="hero-grid absolute inset-0" />
        <div aria-hidden className="absolute -top-40 right-0 h-[28rem] w-[28rem] rounded-full bg-primary/10 blur-3xl" />
        <div className="relative mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div>
            <Badge variant="secondary" className="mb-5">
              For factories, hospitals, hotels and offices · 100 kW to 5 MW
            </Badge>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Your independent electricity manager.
            </h1>
            <p className="mt-5 text-lg text-muted-foreground sm:text-xl">
              We cut what your business pays for power: first by fixing your bill, then by
              finding you cheaper supply. We sell no power, so our only interest is your
              saving. You pay us only from what we save.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <a href="#audit">
                  Get a free bill audit <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href={whatsappLink(WHATSAPP_BILL_TEXT)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" /> WhatsApp your bill
                </a>
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {["We don't sell power", "No saving, no fee", "Any DISCOM, HT or LT"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <Reveal>
            <AuditPreview />
            <p className="mt-4 text-center text-sm text-muted-foreground">
              This is what you receive.{" "}
              <Link href="/analyze" className="font-medium text-primary hover:underline">
                Open the full sample report
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Our promises: the things we commit to, in writing */}
      <section id="promises" className="scroll-mt-16 border-b bg-muted/30">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {PROMISES.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.title} delay={i * 80}>
                <div className="flex gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold">{p.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{p.body}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Offer menu */}
      <section id="services" className="scroll-mt-16 border-t bg-muted/30">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-2xl font-semibold tracking-tight">Three services, all paid from savings</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Start with Bill Fix. Most businesses are overpaying on the bill they already
            get, before cheaper power even comes into it.
          </p>
          <div className="mt-8">
            <OfferCards />
          </div>
          <div className="mt-6">
            <Button variant="outline" asChild>
              <Link href="/pricing">
                How fees and savings are measured <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="scroll-mt-16 mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight">How it works</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {loop.map((step, i) => {
            const Icon = step.icon;
            return (
              <Card key={step.step}>
                <CardContent className="pt-6">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="mb-1 text-xs font-medium text-muted-foreground">Step {i + 1}</div>
                  <h3 className="text-lg font-semibold">{step.step}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{step.body}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Quick qualifier */}
      <section id="check" className="scroll-mt-16 border-t bg-muted/30">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-2xl font-semibold tracking-tight">Which services fit your plant?</h2>
          <p className="mt-2 text-muted-foreground">A 10-second check. The free audit gives you the exact figure.</p>
          <div className="mt-8">
            <Qualifier />
          </div>
        </div>
      </section>

      {/* Why us vs traders / developers */}
      <section id="why" className="scroll-mt-16 mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Why an independent electricity manager</h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Traders earn on the units they sell and developers earn on the plants they build.
          We earn only when your bill goes down, so we recommend whatever saves you the most.
        </p>
        <Reveal className="mt-8">
          <IndependenceDiagram />
        </Reveal>
        {/* Phone: one card per row, all three answers visible */}
        <div className="mt-8 space-y-3 sm:hidden">
          {compare.map((r) => (
            <div key={r.row} className="rounded-xl border p-4">
              <div className="font-medium">{r.row}</div>
              <dl className="mt-2 space-y-1 text-sm">
                {[
                  ["Deft Power Solutions", r.us],
                  ["Power trader / broker", r.trader],
                  ["Solar developer", r.developer],
                ].map(([who, v], i) => (
                  <div key={i} className="flex items-center justify-between gap-3">
                    <dt className={i === 0 ? "font-semibold text-primary" : "text-muted-foreground"}>{who as string}</dt>
                    <dd className="text-right text-muted-foreground">
                      {v === true ? (
                        <Check className="ml-auto h-4 w-4 text-primary" aria-label="Yes" />
                      ) : v === false ? (
                        "No"
                      ) : (
                        (v as string)
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <div className="mt-8 hidden overflow-x-auto rounded-xl border sm:block">
          <table className="w-full min-w-[560px] text-sm">
            <thead className="bg-muted/50 text-left">
              <tr>
                <th className="p-3 font-medium"></th>
                <th className="p-3 font-semibold text-primary">Deft Power Solutions</th>
                <th className="p-3 font-medium text-muted-foreground">Power trader / broker</th>
                <th className="p-3 font-medium text-muted-foreground">Solar developer</th>
              </tr>
            </thead>
            <tbody>
              {compare.map((r) => (
                <tr key={r.row} className="border-t">
                  <td className="p-3">{r.row}</td>
                  {[r.us, r.trader, r.developer].map((v, i) => (
                    <td key={i} className="p-3 text-muted-foreground">
                      {v === true ? (
                        <Check className="h-4 w-4 text-primary" aria-label="Yes" />
                      ) : v === false ? (
                        <Minus className="h-4 w-4" aria-label="No" />
                      ) : (
                        v
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* The savings ladder — every lever, mirroring the in-app Savings Stack */}
      <section id="ladder" className="scroll-mt-16 mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight">
          Five ways we take money off your bill
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          The audit is where we start. From there we work every lever, in order of
          payback, each one priced from your own bills.
        </p>
        <p className="mt-2">
          <Link href="/solutions" className="text-sm font-medium text-primary hover:underline">
            See every solution, from tariff fixes to round-the-clock renewables
          </Link>
        </p>
        <div className="mt-8 space-y-3">
          {ladder.map((rung, i) => {
            const Icon = rung.icon;
            return (
              <Card key={rung.verb}>
                <CardContent className="flex items-start gap-4 pt-6">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="flex-1">
                    <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      {`0${i + 1}`} · {rung.verb}
                    </div>
                    <h3 className="mt-0.5 font-semibold">{rung.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{rung.body}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Depth of the Recover rung — the 10 diagnosis categories */}
      <section id="diagnosis" className="scroll-mt-16 border-t bg-muted/30">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-2xl font-semibold tracking-tight">
            What the free audit checks
          </h2>
          <p className="mt-2 text-muted-foreground">
            58 checks across 10 categories, on 42 fields read from your bill.
          </p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {categories.map((c) => (
              <Badge key={c} variant="secondary" className="px-3 py-1.5 text-sm">
                {c}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Proof from real tariff data */}
      <section id="proof" className="scroll-mt-16 mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">The deal structure matters more than the price</h2>
          <p className="mt-3 text-muted-foreground">
            A supplier quotes you a per-unit price. What you actually pay depends on wheeling,
            surcharges and how the deal is set up. Here is the same solar power, landed in
            Haryana four different ways, from the regulator&rsquo;s own 2026-27 charges.
          </p>
          <p className="mt-3 text-muted-foreground">
            This is the work we do for every client, in every state we cover.
          </p>
        </div>
        <Reveal>
          <LandedCostChart />
        </Reveal>
      </section>

      {/* Guides + newsletter: the inbound engine */}
      <section id="guides" className="scroll-mt-16 border-t bg-muted/30">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Know the rules before you sign</h2>
            <p className="mt-2 text-muted-foreground">
              Open access charges, the ISTS phase-out, group captive and tariff categories differ by
              state. Our guides explain them in plain English, with sources.
            </p>
            <ul className="mt-6 space-y-3">
              {GUIDES.slice(0, 4).map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`} className="font-medium text-primary hover:underline">
                    {g.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Button variant="outline" className="mt-6" asChild>
              <Link href="/guides">
                All guides <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <Newsletter source="Home page" />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-16 mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight">Questions</h2>
        <div className="mt-6 divide-y rounded-xl border">
          {FAQ.map((f) => (
            <details key={f.q} className="group p-4">
              <summary className="cursor-pointer list-none font-medium marker:hidden">
                {f.q}
              </summary>
              <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Closing lead form */}
      <section id="audit" className="scroll-mt-20 border-t bg-primary/5">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Get your free bill audit</h2>
            <p className="mt-3 text-muted-foreground">
              Leave your number and we&rsquo;ll call within one working day. Send the bill on
              WhatsApp and the audit starts today.
            </p>
          </div>
          <div className="rounded-xl border bg-card p-6">
            <LeadForm source="Home page" />
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
