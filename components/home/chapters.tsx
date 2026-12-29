import Link from "next/link";
import { Check, BookOpenCheck, FileSearch, Handshake, MessageCircle, Scale, ShieldCheck, Receipt } from "lucide-react";

import { InView } from "@/components/home/in-view";
import { Audience } from "@/components/site/kit";
import { ISTS_SOURCE } from "@/lib/ists-pipeline";
import { istsByState, istsTotals } from "@/lib/ists-summary";
import { STATE_GRID_PLANTS } from "@/lib/state-grid-plants";
import { WHATSAPP_BILL_TEXT, whatsappLink } from "@/lib/contact";

const day = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

/* ── How it works: a real sequence, so it is numbered ─────────────────── */
const STEPS = [
  { icon: MessageCircle, when: "Today", title: "Send one bill", body: "A photo or PDF on WhatsApp. Any state, any DISCOM." },
  { icon: FileSearch, when: "Within a working day", title: "We read it against your tariff order", body: "58 checks: demand, power factor, time of day, category, surcharges." },
  { icon: Receipt, when: "Free, no obligation", title: "You get the audit in rupees", body: "Each overcharge, its figure and the clause behind it." },
  { icon: Handshake, when: "Only if you want", title: "We fix it with you", body: "A fixed-fee assessment finds every saving; we then deliver the fixes with partners, priced in the proposal." },
];

/* ── How it works + how we are paid: one band (was three) ────────────── */
export function HowAndFees() {
  return (
    <section id="how" className="scroll-mt-16 border-y border-ink/10 bg-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <Audience who={["owners", "managers"]} className="mb-5" />
        <h2 className="max-w-3xl text-4xl font-medium sm:text-5xl">How it works, and how we are paid.</h2>
        <InView as="div" className="relative mt-12">
          <svg aria-hidden className="absolute left-0 top-7 hidden h-2 w-full lg:block" preserveAspectRatio="none" viewBox="0 0 1000 8">
            <line x1="40" x2="960" y1="4" y2="4" stroke="hsl(var(--ink) / 0.25)" strokeWidth="2" strokeDasharray="6 6" className="draw-line" />
          </svg>
          <ol className="relative grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-white sm:h-14 sm:w-14">
                    <s.icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden />
                  </span>
                  <span className="font-display text-sm text-muted-foreground">Step {i + 1}</span>
                </div>
                <p className="mt-4 text-xs font-medium text-primary">{s.when}</p>
                <h3 className="mt-1 text-lg font-medium sm:text-xl">{s.title}</h3>
                <p className="mt-2 hidden text-sm leading-relaxed text-muted-foreground sm:block">{s.body}</p>
              </li>
            ))}
          </ol>
        </InView>

        <div className="mt-12 grid gap-10 sm:mt-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="rounded-md bg-ink p-6 text-white sm:p-8">
            <p className="font-display text-2xl font-medium sm:text-3xl">We own no plant and sell no units.</p>
            <p className="mt-3 text-sm leading-relaxed text-white/70">So we can tell you the cheapest option, even when it pays us least.</p>
            <dl className="mt-6 space-y-px overflow-hidden rounded-md bg-white/15">
              {EARN.map((e) => (
                <div key={e.who} className={"grid gap-1 p-4 sm:grid-cols-[9rem_1fr] sm:gap-4 " + (e.us ? "bg-primary" : "bg-ink")}>
                  <dt className="font-medium">{e.who}</dt>
                  <dd className={"text-sm " + (e.us ? "text-white" : "text-white/70")}>{e.how}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs text-white/60">If a supplier or installer ever pays us, you see it in your proposal before you sign.</p>
          </div>
          <div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-6 sm:gap-x-8 sm:gap-y-8">
              {PROMISES.filter((p) => p.title !== "Independent").map((p) => (
                <div key={p.title}>
                  <p.icon className="h-6 w-6 text-primary" strokeWidth={1.5} aria-hidden />
                  <dt className="mt-3 font-display text-lg font-medium">{p.title}</dt>
                  <dd className="mt-1.5 hidden text-sm leading-relaxed text-muted-foreground sm:block">{p.body}</dd>
                </div>
              ))}
            </dl>
            <Link href="/pricing/" className="mt-8 inline-block text-sm font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">Read how fees work</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Independence: photo band ──────────────────────────────────────────── */
const EARN = [
  { who: "A power trader", how: "earns a margin on every unit it sells you" },
  { who: "A solar developer", how: "earns on the plant it builds for you" },
  { who: "We", how: "are paid by you, at a price agreed up front, and show any partner payment", us: true },
];

/* ── Promises / fees ───────────────────────────────────────────────────── */
const PROMISES = [
  { icon: Handshake, title: "Price agreed up front", body: "The first check is free. The full assessment is a fixed fee, and savings are measured against a baseline agreed in writing." },
  { icon: Scale, title: "Independent", body: "We own no plant and sell no units. Any payment from a supplier is disclosed before you sign." },
  { icon: BookOpenCheck, title: "Every number has a source", body: "Tariffs, surcharges and rules come from the regulator's own orders, cited in the report." },
  { icon: ShieldCheck, title: "Your bills stay yours", body: "Used only for your audit, never shared or sold, deleted on request, under India's DPDP Act. We'll sign your NDA first." },
];

/* ── Data desk: navy, real numbers ─────────────────────────────────────── */
export function ForDevelopers() {
  const states = istsByState().slice(0, 6);
  const t = istsTotals();
  const max = states[0].mw;
  const sg = STATE_GRID_PLANTS.length;
  return (
    <section id="generators" className="blueprint scroll-mt-16 bg-ink text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-14 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div id="data" className="scroll-mt-16">
          <Audience who="developers" dark className="mb-5" />
          <h2 className="text-4xl font-medium sm:text-5xl">Have power to sell? We bring the business buyers.</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
            Every buyer we bring comes through our bill audit first: bills, load and tariff read, with a landed-cost case for your power.
          </p>
          <ul className="mt-6 max-w-md space-y-2.5 text-sm text-white/85">
            {[
              "Group captive structured buyer by buyer: the 26% and 51% tests",
              "Help with the buyer's open access approvals",
              "Nothing about your project is published without your consent",
            ].map((x) => <li key={x} className="flex gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(152_45%_62%)]" aria-hidden />{x}</li>)}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/green-power/sell/" className="inline-flex items-center rounded-md bg-white px-5 py-3 text-sm font-medium text-ink hover:bg-white/90">Tell us about your plant</Link>
            <Link href="/data/" className="inline-flex items-center rounded-md border border-white/30 px-5 py-3 text-sm font-medium hover:bg-white/10">Explore the plant lists</Link>
          </div>
        </div>
        <InView as="figure" className="hidden self-center rounded-md border border-white/15 bg-white/[0.05] p-6 sm:block">
          <p className="font-display text-2xl font-medium">{Math.round(t.mw / 1000)} GW waiting for a grid connection</p>
          <p className="mt-1 text-sm text-white/60">{t.developers} developers on the grid operator&rsquo;s list, plus {sg} plants on state grids from regulators&rsquo; orders.</p>
          <ul className="mt-6 space-y-3">
            {states.map((s, i) => (
              <li key={s.state} className="grid grid-cols-[8rem_1fr_3rem] items-center gap-3 text-sm">
                <span className="truncate text-white/80">{s.state}</span>
                <span className="h-3.5 bg-white/10">
                  <span className="grow-x block h-full rounded-r-[4px] bg-[hsl(152_45%_52%)]" style={{ width: `${Math.max(2, (s.mw / max) * 100)}%`, transitionDelay: `${i * 80}ms` }} />
                </span>
                <span className="text-right font-medium tabular-nums">{(s.mw / 1000).toLocaleString("en-IN", { maximumFractionDigits: 1 })}</span>
              </li>
            ))}
          </ul>
          <figcaption className="mt-4 text-xs text-white/50">GW by state. Source: CTUIL connectivity list, read in full {day(ISTS_SOURCE.read)}.</figcaption>
        </InView>
      </div>
    </section>
  );
}

export { WHATSAPP_BILL_TEXT, whatsappLink };
