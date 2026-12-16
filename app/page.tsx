import Link from "next/link";
import { ArrowRight, Check, MessageCircle } from "lucide-react";

import { PublicShell } from "@/components/layout/public-shell";
import { LeadForm } from "@/components/lead/lead-form";
import { AnnotatedBill } from "@/components/marketing/annotated-bill";
import { LeakExplorer } from "@/components/home/leak-explorer";
import { SampleReport, type ReportData } from "@/components/home/sample-report";
import { ForDevelopers, HowAndFees } from "@/components/home/chapters";
import { QuickCheck } from "@/components/home/quick-check";
import { SAMPLES, type SampleKey } from "@/lib/mock/bill";
import { fullDiagnose } from "@/lib/diagnosis";
import { FAQ } from "@/lib/offers";
import { WHATSAPP_BILL_TEXT, whatsappLink } from "@/lib/contact";
import { billfetch } from "@/lib/api/billfetch";
import { AUDIENCES, Audience, btn, type Who } from "@/components/site/kit";

export const metadata = { alternates: { canonical: "/" } };

/**
 * Home, redesigned from zero (Dec 2026). Each band is a chapter with its own
 * picture: the bill (hero), where it leaks (interactive), the report you get,
 * the steps, why we are independent (photo), the fees, the data desk, the
 * generator side (photo), questions, and the ask.
 */
async function sampleReports(): Promise<ReportData[]> {
  return (["haryana", "maharashtra"] as SampleKey[]).map((k) => {
    const s = SAMPLES[k];
    const d = fullDiagnose(s.fields);
    const get = (key: string) => s.fields.find((f) => f.key === key)?.value ?? "";
    return {
      key: k,
      state: s.label,
      discom: get("discom"),
      company: get("consumerName"),
      monthlyBill: Number(get("totalAmountDue")) || 0,
      recoverable: d.recoverableINR,
      opportunity: d.opportunityINR,
      findings: d.recoverable.slice(0, 4).map((r) => ({ name: r.check.name, inr: r.annualINR ?? 0 })),
    };
  });
}

export default async function HomePage() {
  const reports = await sampleReports();
  const { billers } = await billfetch.billers();
  const discoms = billers.length;
  const states = new Set(billers.map((b) => b.state)).size;

  return (
    <PublicShell>
      {/* 1. Hero: the bill, read the way we read it */}
      <section className="blueprint relative overflow-hidden border-b border-ink/10 bg-ink text-white">
        <div className="relative mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-14 px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div>
            <Audience who={["owners", "managers"]} dark className="mb-6" />
            <h1 className="text-[2.6rem] font-medium leading-[1.05] sm:text-6xl lg:text-[4.1rem]">
              See where your electricity bill leaks money, in rupees.
            </h1>
            <p className="mt-6 max-w-[33rem] text-lg leading-relaxed text-white/75">
              An independent advisory for Indian businesses. We read your bill against your state&rsquo;s tariff order, fix
              what you overpay, and buy you cheaper renewable power for your net-zero goals when it pays. You pay only from what we save.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#check" className={btn.light}>Check my bill in 30 seconds</a>
              <a href="#audit" className={btn.ghostDark}>Get the free full audit</a>
            </div>
            <p className="mt-6 text-sm text-white/65">
              Generate solar or wind power?{" "}
              <Link href="/green-power/sell/" className="font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
                We find business buyers for it
              </Link>
            </p>
          </div>
          <div className="hidden text-foreground sm:block [&_figcaption]:text-white/60"><AnnotatedBill /></div>
        </div>
        <div className="relative border-t border-white/15 bg-white/[0.04]">
          <dl className="mx-auto grid w-full max-w-6xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4">
            {[
              [`${discoms} DISCOMs`, `across ${states} states, from your bill`],
              ["58 checks", "on every bill, each with a rupee figure"],
              ["Regulator's own orders", "behind every rate we quote"],
              ["₹0", "unless we save you money"],
            ].map(([a, b], i) => (
              <div key={a} className={"py-6 pr-4 " + (i % 2 ? "pl-4 border-l border-white/15 lg:pl-6" : i ? "lg:border-l lg:border-white/15 lg:pl-6" : "")}>
                <dt className="font-display text-xl font-medium sm:text-2xl">{a}</dt>
                <dd className="mt-1 text-sm text-white/60">{b}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 30-second check: their own numbers before we ask for the bill */}
      <section id="check" aria-labelledby="check-h" className="scroll-mt-16 border-b border-ink/10 bg-background">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <Audience who={["owners", "managers"]} className="mb-5" />
          <h2 id="check-h" className="max-w-3xl text-4xl font-medium sm:text-5xl">Check your own bill in 30 seconds.</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Four numbers from one bill. We size two of the commonest leaks with your state regulator&rsquo;s own rates.
          </p>
          <div className="mt-10"><QuickCheck /></div>
        </div>
      </section>

      {/* Path picker: which sections are for you */}
      <section aria-labelledby="paths" className="border-b border-ink/10 bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
          <h2 id="paths" className="text-2xl font-medium sm:text-3xl">Which of these are you?</h2>
          <p className="mt-2 text-muted-foreground">Every section on this site is tagged with who it is for. Start with yours.</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {([
              ["owners", "#sample", "See what an audit is worth", ["The money, in rupees", "How fees work", "Why we are independent"]],
              ["managers", "#leaks", "See how we read the bill", ["Where bills leak, with the tariff clause", "A full sample audit", "What data we need"]],
              ["sustainability", "/net-zero/", "See the Scope 2 plan", ["A Scope 2 baseline from your bills", "Five renewable routes, priced", "Evidence for BRSR and your auditors"]],
              ["developers", "#generators", "Find business buyers", ["Who is building what, by state", "Send your plant details", "Check our plant lists"]],
            ] as [Who, string, string, string[]][]).map(([w, href, cta, pts]) => {
              const a = AUDIENCES[w];
              return (
                <li key={w}>
                  <a href={href} className="group flex h-full flex-col rounded-md border border-ink/15 bg-background p-5 sm:p-6 transition-colors hover:border-ink/40 hover:bg-white">
                    <span className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white"><a.icon className="h-5 w-5" aria-hidden /></span>
                      <span className="font-display text-xl font-medium">{a.short}</span>
                    </span>
                    <span className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground sm:flex-none">{a.lead}</span>
                    <ul className="mt-4 hidden flex-1 space-y-1.5 text-sm sm:block">
                      {pts.map((t) => <li key={t} className="flex gap-2"><span aria-hidden className={"mt-1.5 h-2 w-2 shrink-0 rounded-full " + a.dot} />{t}</li>)}
                    </ul>
                    <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary">{cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 2. Where bills leak: interactive, navy */}
      <section id="leaks" className="blueprint scroll-mt-16 bg-ink text-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="max-w-2xl">
            <Audience who="managers" dark className="mb-5" />
            <h2 className="text-4xl font-medium sm:text-5xl">Four places a business power bill leaks money.</h2>
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              None of them shows up as a line called &ldquo;overcharge&rdquo;. Pick one to see how it works, with the real rates behind it.
            </p>
          </div>
          <div className="mt-12">
            <LeakExplorer />
          </div>
        </div>
      </section>

      {/* 3. The report you get */}
      <section id="sample" className="scroll-mt-16 bg-background">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <SampleReport reports={reports} />
        </div>
      </section>

      {/* 4. Steps, independence and fees in one band */}
      <HowAndFees />

      {/* 5. Developers: the data desk and the sell side together */}
      <ForDevelopers />

      {/* 9. Questions */}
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
      <section id="faq" className="scroll-mt-16 bg-background">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
          <div>
            <Audience who={["owners", "managers", "developers"]} className="mb-5" />
            <h2 className="text-4xl font-medium sm:text-5xl">Questions we get asked.</h2>
            <p className="mt-5 max-w-xs text-muted-foreground">
              Anything else, ask on{" "}
              <a href={whatsappLink("Hi Deft Power Solutions, I have a question.")} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline decoration-primary/30 underline-offset-4">WhatsApp</a>.
            </p>
          </div>
          <div className="border-t-2 border-ink">
            {FAQ.map((f) => (
              <details key={f.q} className="group border-b border-ink/15">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lg font-medium marker:hidden">
                  {f.q}
                  <span aria-hidden className="text-2xl font-light text-primary transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="-mt-1 max-w-2xl pb-6 leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 10. The ask */}
      <section id="audit" className="scroll-mt-20 bg-ink text-white">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div>
            <Audience who={["owners", "managers"]} dark className="mb-5" />
            <h2 className="text-4xl font-medium sm:text-5xl">Send us one bill. We&rsquo;ll show you the money.</h2>
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              The audit is free and the report comes back on WhatsApp within one working day. You pay nothing unless we save you money.
            </p>
            <a
              href={whatsappLink(WHATSAPP_BILL_TEXT)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#25D366] px-6 py-3.5 font-medium text-ink hover:bg-[#25D366]/90"
            >
              <MessageCircle className="h-5 w-5" /> WhatsApp your bill
            </a>
            <p className="mt-4 text-sm text-white/70">Need an NDA first? Send yours and we&rsquo;ll sign it before you share anything.</p>
            <details id="what-to-send" className="group mt-12 border-t border-white/20 pt-6 text-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between font-medium marker:hidden">
                What to send, and how we keep it
                <span aria-hidden className="text-xl font-light transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-1 text-white/65">One recent bill is enough for the free audit. For the full plan, we ask for:</p>
              <ul className="mt-3 space-y-1.5">
                {[
                  "12 months of bills",
                  "15-minute meter data (your DISCOM or meter vendor can export it)",
                  "Your contract demand sanction letter",
                  "The single-line diagram of your electrical network",
                ].map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(152_45%_62%)]" />{t}</li>)}
              </ul>
              <p className="mt-3 text-white/65">
                Used only for your audit, never shared or sold, deleted on request.
              </p>
            </details>
          </div>
          <div className="self-start rounded-md bg-white p-6 text-foreground sm:p-8">
            <p className="font-display text-2xl font-medium">Or leave your number</p>
            <p className="mt-1 text-sm text-muted-foreground">We call within one working day.</p>
            <div className="mt-6"><LeadForm source="Home page" variant="short" /></div>
            <Link href="/about/" className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
              About us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
