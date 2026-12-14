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
  Landmark,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PublicShell } from "@/components/layout/public-shell";
import { LeadForm } from "@/components/lead/lead-form";
import { Pillars } from "@/components/marketing/pillars";
import { LOSS_CHECKS } from "@/lib/loss-taxonomy";
import { Qualifier } from "@/components/marketing/qualifier";
import { AuditPreview } from "@/components/marketing/audit-preview";
import { IndependenceDiagram } from "@/components/marketing/independence-diagram";
import { LandedCostChart } from "@/components/marketing/landed-cost-chart";
import { Reveal } from "@/components/marketing/reveal";
import { Figure } from "@/components/marketing/figure";
import { ENGAGEMENT, FAQ } from "@/lib/offers";
import { GUIDES } from "@/lib/guides";
import { UPDATES } from "@/lib/updates";
import { Newsletter } from "@/components/marketing/newsletter";
import { AnnotatedBill } from "@/components/marketing/annotated-bill";
import { PlatformStats } from "@/components/marketing/platform-stats";
import { MarketSnapshot } from "@/components/marketing/market-snapshot";
import { WHATSAPP_BILL_TEXT, whatsappLink } from "@/lib/contact";


export const metadata = { alternates: { canonical: "/" } };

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

// IT/ITeS and GCC electricity benefits. Each row must match the sourced guide
// (lib/guides.ts, slug it-ites-industrial-tariff).
const GCC_BENEFITS = [
  { state: "Haryana · GCC Policy 2026", title: "50–65% of electricity charges reimbursed", body: "OPEX support reimburses eligible costs, including electricity, for 5–9 years by location, within annual caps, for GCCs starting from 2026." },
  { state: "Maharashtra · GCC Policy 2025", title: "₹1–2 per unit subsidy, 10 years duty-free", body: "For eligible GCCs: a power tariff subsidy for 5 years (capped at ₹20 lakh a year) plus a 10-year electricity duty exemption, as summarised by advisory firms." },
  { state: "Karnataka · GCC Policy 2024-29", title: "Electricity duty reimbursed", body: "100% reimbursement of electricity duty for eligible GCCs (location conditions apply), and industrial HT2A tariff for certified IT/ITeS units." },
  { state: "Karnataka and others", title: "Industrial tariff for IT/ITeS", body: "In some states, certified IT/ITeS units can be billed on the industrial category instead of commercial. Conditions vary; we confirm with your DISCOM first." },
];

// Where we sit versus the usual ways a business buys power advice.
const compare: { row: string; us: boolean | string; trader: boolean | string; developer: boolean | string }[] = [
  { row: "Audits your current bill first", us: true, trader: false, developer: false },
  { row: "Compares open access, IEX, solar and storage", us: true, trader: "Only what they trade", developer: "Only their plant" },
  { row: "No minimum size for advice", us: true, trader: "Usually 0.5–1 MW+", developer: "Usually 1 MW+" },
  { row: "Fee only from verified savings", us: true, trader: "Margin in the unit rate", developer: "Margin in the PPA" },
  { row: "Watches every bill after the switch", us: true, trader: false, developer: false },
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
      {/* Hero: the bill, read the way we read it */}
      <section className="relative overflow-hidden border-b border-ink/10">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-14 px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <h1 className="text-[2.75rem] font-semibold sm:text-6xl lg:text-[3.9rem]">
              Your independent electricity manager.
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted-foreground">
              We read your electricity bill line by line, fix what you&rsquo;re overpaying, then get you cheaper power,
              all the way to a signed PPA. We don&rsquo;t sell power, so our only interest is your saving.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" asChild>
                <a href="#audit">Get a free bill audit</a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href={whatsappLink(WHATSAPP_BILL_TEXT)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" /> WhatsApp your bill
                </a>
              </Button>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              You pay only from what we save. Generating solar or wind power?{" "}
              <Link href="/green-power/sell/" className="font-medium text-foreground underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
                We find business buyers for it.
              </Link>
            </p>
          </div>
          <AnnotatedBill />
        </div>
      </section>

      {/* Our promises: the things we commit to, in writing */}
      <section id="promises" className="scroll-mt-16 border-b border-ink/10">
        <dl className="mx-auto grid w-full max-w-6xl px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {PROMISES.map((p, i) => (
            <div key={p.title} className={"border-ink/10 py-7 sm:px-6 " + (i ? "border-t sm:border-t-0 sm:border-l" : "sm:pl-0")}>
              <dt className="font-display text-lg font-semibold">{p.title}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <MarketSnapshot />

      {/* Capability: the three ways we cut cost */}
      <section id="services" className="scroll-mt-16 mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-3xl">
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Three ways we cut your power cost</h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Inside your bill, outside your plant, and across your operations. Our audit engine runs{" "}
            {LOSS_CHECKS.length} checks across all three, then we put a rupee figure on each one and act on
            the ones that pay.
          </p>
        </div>
        <div className="mt-10">
          <Pillars />
        </div>
      </section>

      {/* IT/ITeS and GCC: state benefits on electricity */}
      <section id="gcc" className="scroll-mt-16 mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6">
        <div className="overflow-hidden rounded-md border border-ink/15 bg-foreground text-background">
          <Figure name="gurugramNight" dark className="h-40 sm:h-56" imgClassName="opacity-80" sizes="(min-width: 1152px) 1152px, 100vw" />
          <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-primary">
                <Landmark className="h-4 w-4" /> IT/ITeS offices and GCCs
              </div>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Your state may pay part of your power bill. Are you claiming it?
              </h2>
              <p className="mt-3 text-background/70">
                IT/ITeS units and Global Capability Centres can qualify for industrial tariff, electricity duty
                exemptions and power-bill reimbursement. None of it is applied automatically.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild>
                  <Link href="/contact">
                    Check what your centre can claim <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" className="border-background/30 bg-transparent text-background hover:bg-background/10 hover:text-background" asChild>
                  <Link href="/guides/it-ites-industrial-tariff">State-by-state guide</Link>
                </Button>
              </div>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {GCC_BENEFITS.map((b) => (
                <li key={b.title} className="rounded-md border border-ink/15 border-background/15 bg-background/5 p-4">
                  <div className="text-xs font-medium text-background/60">{b.state}</div>
                  <div className="mt-1 font-semibold">{b.title}</div>
                  <p className="mt-1 text-sm text-background/70">{b.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How an engagement works: curated per site */}
      <section id="how" className="scroll-mt-16 border-y border-ink/10 bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-semibold sm:text-4xl">Every engagement is built for your site</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            No two plants have the same load, tariff or DISCOM, so there&rsquo;s no package to pick. We
            start from your bill and scope the plan around it.
          </p>
          <dl className="mt-10 grid gap-x-10 gap-y-8 border-t border-ink/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENT.map((step) => (
              <div key={step.title}>
                <dt className="font-display text-xl font-semibold">{step.title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</dd>
              </div>
            ))}
          </dl>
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

      {/* Both sides of a power deal */}
      <section id="deals" className="scroll-mt-16 bg-ink text-background">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">When cheaper power means a new contract, we run the deal</h2>
          <p className="mt-3 max-w-3xl text-lg text-background/70">
            A power purchase agreement only works if the buyer saves money and the generator gets a buyer it can bank on.
            We prepare both sides, so the deal closes faster and the numbers hold after the switch.
          </p>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="border-t border-background/20 pt-6">
              <h3 className="font-semibold">For businesses buying power</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {[
                  "Landed cost of every option at your gate: open access, group captive, third-party PPA, rooftop, exchange",
                  "Shortlist of plants that can actually reach you, with their grid connection and start date",
                  "Term sheet review: tenure, tariff and escalation, change in law, curtailment, payment security, exit",
                  "Open access and captive paperwork with your DISCOM and the state nodal agency",
                  "Every bill checked after the switch, so the saving you were promised is the saving you get",
                ].map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(152_45%_62%)]" />{t}</li>)}
              </ul>
              <Link href="/green-power/buy/" className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-[hsl(152_45%_62%)] hover:underline">Check your tariff and send your bill</Link>
            </div>
            <div className="border-t border-background/20 pt-6">
              <h3 className="font-semibold">For developers and plant owners</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {[
                  "Business buyers whose bills, load and tariff we have already read",
                  "A landed-cost case for each buyer, built on the regulator's own charges",
                  "Group captive structuring: the 26% ownership and 51% consumption tests, buyer by buyer",
                  "Help with the buyer's open access application and approvals",
                  "Your project details stay private: nothing is published without your consent",
                ].map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(152_45%_62%)]" />{t}</li>)}
              </ul>
              <Link href="/green-power/sell/" className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-[hsl(152_45%_62%)] hover:underline">Tell us about your plant</Link>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Link href="/ppa/" className="font-medium text-[hsl(152_45%_62%)] hover:underline">How a PPA deal works, step by step</Link>
            <Link href="/data/" className="font-medium text-[hsl(152_45%_62%)] hover:underline">Developer pipeline by state</Link>
          </div>
          <div className="mt-14 border-t border-background/20 pt-8"><PlatformStats tone="dark" /></div>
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
            <div key={r.row} className="rounded-md border border-ink/15 p-4">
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
        <div className="mt-8 hidden overflow-x-auto rounded-md border border-ink/15 sm:block">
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
        <p className="mt-3 text-sm text-muted-foreground">
          If a supplier or installer pays us anything, you see it in your proposal before you sign.
        </p>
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
          <ul className="mt-8 grid border-t-2 border-ink sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((c) => (
              <li key={c} className="border-b border-ink/10 py-3 pr-4 text-sm font-medium">{c}</li>
            ))}
          </ul>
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
            <h3 className="mt-10 text-sm font-semibold text-muted-foreground">Latest from the Power Cost Tracker</h3>
            <ul className="mt-3 space-y-3">
              {UPDATES.slice(0, 3).map((u) => (
                <li key={u.id} className="text-sm">
                  <span className="text-muted-foreground">{new Date(u.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} · {u.state}</span>
                  <Link href={`/updates/#${u.id}`} className="ml-2 font-medium hover:text-primary">{u.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="self-start"><Newsletter source="Home page" /></div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }),
        }}
      />
      {/* FAQ */}
      <section id="faq" className="scroll-mt-16 mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight">Questions</h2>
        <div className="mt-6 divide-y rounded-md border border-ink/15">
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
      <section id="audit" className="scroll-mt-20 bg-ink text-background">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.25fr]">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Send us one bill. We&rsquo;ll show you the money.</h2>
            <p className="mt-4 text-lg text-background/75">
              The audit is free. You get every overcharge with its rupee figure and the line of the tariff order behind it.
              You pay nothing unless we save you money.
            </p>
            <ol className="mt-8 space-y-0 border-t border-background/20">
              {[
                ["WhatsApp a photo or PDF of your latest bill", "the fastest way; a person replies, not a bot"],
                ["We read it against your state's tariff order", "58 checks, each with a rupee figure"],
                ["The report comes back on WhatsApp within one working day", "keep it, act on it yourself, or have us fix it"],
              ].map(([a, b], i) => (
                <li key={a} className="flex gap-4 border-b border-background/15 py-4">
                  <span className="font-display text-2xl font-semibold text-meter tabular-nums">{i + 1}</span>
                  <span><span className="block font-medium">{a}</span><span className="text-sm text-background/65">{b}</span></span>
                </li>
              ))}
            </ol>
            <a
              href={whatsappLink(WHATSAPP_BILL_TEXT)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#25D366] px-5 py-3 font-medium text-ink hover:bg-[#25D366]/90"
            >
              <MessageCircle className="h-5 w-5" /> WhatsApp your bill now
            </a>
          </div>
          <div className="rounded-md bg-background p-6 text-foreground sm:p-8">
            <p className="text-lg font-semibold">Or leave your number</p>
            <p className="mt-1 text-sm text-muted-foreground">We call within one working day.</p>
            <div className="mt-5"><LeadForm source="Home page" /></div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
