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
import { SampleAuditStrip } from "@/components/marketing/sample-audit-strip";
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

export default function HomePage() {
  return (
    <PublicShell>
      {/* Hero: the bill, read the way we read it */}
      <section className="relative overflow-hidden border-b border-ink/10">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-14 px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <h1 className="text-[2.75rem] font-semibold sm:text-6xl lg:text-[3.9rem]">
              Pay less for business electricity, in any state.
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted-foreground">
              We read your bill line by line against your state&rsquo;s tariff order, fix what you&rsquo;re overpaying,
              then get you cheaper power, all the way to a signed PPA. We don&rsquo;t sell power, so our only
              interest is your saving.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" asChild>
                <a href="#audit">Cut my bill: free audit</a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/analyze/?sample=haryana">See a sample audit</Link>
              </Button>
              <Button size="lg" variant="ghost" asChild>
                <Link href="/green-power/sell/">I have power to sell <ArrowRight className="h-4 w-4" /></Link>
              </Button>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              You pay only from what we save. Prefer WhatsApp?{" "}
              <a href={whatsappLink(WHATSAPP_BILL_TEXT)} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
                Send your bill there
              </a>
              .
            </p>
          </div>
          <AnnotatedBill />
        </div>
      </section>

      <SampleAuditStrip />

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

      {/* Who you'll deal with */}
      <section id="who" className="scroll-mt-16 border-b border-ink/10">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Who you&rsquo;ll deal with</h2>
            <p className="mt-3 text-muted-foreground">
              A small advisory led by its founder. No call centre, no sales team working a quota.
            </p>
            <Link href="/about/" className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
              About Deft Power Solutions <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <dl className="grid gap-6 sm:grid-cols-3">
            {[
              ["Aditya Singh, founder", "11 years running operations and costs for large businesses. Every audit report is checked and sent by Aditya, and your WhatsApp and email reach Aditya directly."],
              ["Any state, any DISCOM", "We read the tariff order for your state and DISCOM. Haryana, Maharashtra and UP tables are already on this site; for other states we read the order when your bill arrives."],
              ["Licensed partners where the law needs them", "Power is sold by licensed traders and developers who sign with you directly. We advise and run the process; we never hold your money."],
            ].map(([t, b]) => (
              <div key={t} className="border-t-2 border-ink pt-4">
                <dt className="font-semibold">{t}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{b}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Our promises: the things we commit to, in writing */}
      <section id="promises" className="scroll-mt-16 border-b border-ink/10">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-end justify-between gap-3 px-4 pt-14 sm:px-6">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">How we charge, in four promises</h2>
          <Link href="/pricing/" className="text-sm font-medium text-primary hover:underline">Fees in detail</Link>
        </div>
        <dl className="mx-auto mt-4 grid w-full max-w-6xl px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {PROMISES.map((p, i) => (
            <div key={p.title} className={"border-ink/10 py-7 sm:px-6 " + (i ? "border-t sm:border-t-0 sm:border-l" : "sm:pl-0")}>
              <dt className="font-display text-lg font-semibold">{p.title}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <MarketSnapshot />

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
            <div id="what-to-send" className="mt-10 border-t border-background/20 pt-6 text-sm">
              <p className="font-semibold">What to send</p>
              <p className="mt-1 text-background/70">For the free audit, one recent bill is enough. For the full plan, we ask for:</p>
              <ul className="mt-3 space-y-1.5">
                {[
                  "12 months of bills",
                  "15-minute meter data (your DISCOM or meter vendor can export it)",
                  "Your contract demand sanction letter",
                  "The single-line diagram of your electrical network",
                ].map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(152_45%_62%)]" />{t}</li>)}
              </ul>
              <p className="mt-3 text-background/70">
                Used only for your audit, never shared or sold, deleted on request. Need an NDA first? Send yours and we&rsquo;ll sign it before you share anything.
              </p>
            </div>
          </div>
          <div className="rounded-md bg-background p-6 text-foreground sm:p-8">
            <p className="text-lg font-semibold">Or leave your number</p>
            <p className="mt-1 text-sm text-muted-foreground">We call within one working day.</p>
            <div className="mt-5"><LeadForm source="Home page" variant="short" /></div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
