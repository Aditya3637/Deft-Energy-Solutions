import Link from "next/link";
import { Check, BookOpenCheck, FileSearch, Handshake, MessageCircle, Scale, ShieldCheck, Receipt } from "lucide-react";

import { InView } from "@/components/home/in-view";
import { Audience } from "@/components/site/kit";
import { Figure } from "@/components/marketing/figure";
import { ISTS_SOURCE } from "@/lib/ists-pipeline";
import { istsByState, istsTotals } from "@/lib/ists-summary";
import { STATE_GRID_PLANTS } from "@/lib/state-grid-plants";
import { UPDATES } from "@/lib/updates";
import { WHATSAPP_BILL_TEXT, whatsappLink } from "@/lib/contact";

const day = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

/* ── How it works: a real sequence, so it is numbered ─────────────────── */
const STEPS = [
  { icon: MessageCircle, when: "Today", title: "Send one bill", body: "A photo or PDF on WhatsApp. Any state, any DISCOM." },
  { icon: FileSearch, when: "Within a working day", title: "We read it against your tariff order", body: "58 checks: demand, power factor, time of day, category, surcharges." },
  { icon: Receipt, when: "Free, no obligation", title: "You get the audit in rupees", body: "Each overcharge, its figure and the clause behind it." },
  { icon: Handshake, when: "Only if you want", title: "We fix it with you", body: "You pay a share of the verified saving. No saving, no fee." },
];

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-16 border-y border-ink/10 bg-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <Audience who={["owners", "managers"]} className="mb-5" />
        <h2 className="max-w-2xl text-4xl font-medium sm:text-5xl">From one bill to a lower bill, in four steps.</h2>
        <InView as="div" className="relative mt-14">
          <svg aria-hidden className="absolute left-0 top-7 hidden h-2 w-full lg:block" preserveAspectRatio="none" viewBox="0 0 1000 8">
            <line x1="40" x2="960" y1="4" y2="4" stroke="hsl(var(--ink) / 0.25)" strokeWidth="2" strokeDasharray="6 6" className="draw-line" />
          </svg>
          <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <div className="flex items-center gap-3">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink bg-white">
                    <s.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <span className="font-display text-sm text-muted-foreground">Step {i + 1}</span>
                </div>
                <p className="mt-5 text-xs font-medium text-primary">{s.when}</p>
                <h3 className="mt-1 text-xl font-medium">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </li>
            ))}
          </ol>
        </InView>
      </div>
    </section>
  );
}

/* ── Independence: photo band ──────────────────────────────────────────── */
const EARN = [
  { who: "A power trader", how: "earns a margin on every unit it sells you" },
  { who: "A solar developer", how: "earns on the plant it builds for you" },
  { who: "We", how: "earn a share of the saving on your actual bills, and nothing else", us: true },
];

export function Independence() {
  return (
    <section id="independent" className="relative scroll-mt-16 overflow-hidden text-white">
      <div className="absolute inset-0"><Figure name="transmission" dark className="duotone h-full w-full" imgClassName="h-full w-full object-cover" sizes="100vw" /></div>
      <div className="relative mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
        <Audience who="owners" dark className="mb-5" />
        <h2 className="max-w-3xl text-4xl font-medium leading-[1.1] sm:text-6xl">We own no plant and sell no units.</h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
          So we can tell you the cheapest option, even when it is the one that pays us least. Our team checks every report before it reaches you.
        </p>
        <dl className="mt-14 grid gap-px overflow-hidden rounded-md bg-white/15 sm:grid-cols-3">
          {EARN.map((e) => (
            <div key={e.who} className={"p-6 backdrop-blur-sm " + (e.us ? "bg-primary/85" : "bg-ink/70")}>
              <dt className="font-display text-xl font-medium">{e.who}</dt>
              <dd className={"mt-2 text-sm leading-relaxed " + (e.us ? "text-white" : "text-white/70")}>{e.how}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-white/60">If a supplier or installer ever pays us, you see it in your proposal before you sign.</p>
      </div>
    </section>
  );
}

/* ── Promises / fees ───────────────────────────────────────────────────── */
const PROMISES = [
  { icon: Handshake, title: "No saving, no fee", body: "We agree your baseline in writing before we start. Our fee is a share of savings on your actual bills." },
  { icon: Scale, title: "Independent", body: "We own no plant and sell no units. Any payment from a supplier is disclosed before you sign." },
  { icon: BookOpenCheck, title: "Every number has a source", body: "Tariffs, surcharges and rules come from the regulator's own orders, cited in the report." },
  { icon: ShieldCheck, title: "Your bills stay yours", body: "Used only for your audit, never shared or sold, deleted on request, under India's DPDP Act. We'll sign your NDA first." },
];

export function Promises() {
  return (
    <section id="promises" className="scroll-mt-16 bg-background">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <Audience who="owners" className="mb-5" />
          <h2 className="text-4xl font-medium sm:text-5xl">How we charge, in four promises.</h2>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-muted-foreground">Agreed in writing before any work starts, so none of it is a matter of opinion later.</p>
          <Link href="/pricing/" className="mt-6 inline-block text-sm font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">Read how fees work</Link>
        </div>
        <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {PROMISES.map((p) => (
            <div key={p.title}>
              <p.icon className="h-7 w-7 text-primary" strokeWidth={1.5} aria-hidden />
              <dt className="mt-4 font-display text-xl font-medium">{p.title}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ── Data desk: navy, real numbers ─────────────────────────────────────── */
export function DataDesk() {
  const states = istsByState().slice(0, 7);
  const t = istsTotals();
  const max = states[0].mw;
  const sg = STATE_GRID_PLANTS.length;
  const latest = UPDATES.slice(0, 3);
  return (
    <section id="data" className="blueprint scroll-mt-16 bg-ink text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-14 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <div>
          <Audience who={["developers", "owners"]} dark className="mb-5" />
          <h2 className="text-4xl font-medium sm:text-5xl">{Math.round(t.mw / 1000)} GW of clean power is being built. We know who is building it.</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
            {t.developers} developers and {t.plants} grid connections from the grid operator&rsquo;s own list, plus {sg} plants on state grids from
            regulators&rsquo; orders. When you are ready to buy green power, we already know which plants can reach you.
          </p>
          <InView as="figure" className="mt-10">
            <figcaption className="mb-4 flex justify-between text-xs text-white/55">
              <span>Capacity waiting for an inter-state connection, by state</span><span>GW</span>
            </figcaption>
            <ul className="space-y-3">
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
            <p className="mt-4 text-xs text-white/50">Source: CTUIL connectivity list, read in full {day(ISTS_SOURCE.read)}.</p>
          </InView>
          <Link href="/data/" className="mt-8 inline-flex items-center rounded-md bg-white px-5 py-3 text-sm font-medium text-ink hover:bg-white/90">
            Explore the plant lists
          </Link>
        </div>
        <div className="lg:border-l lg:border-white/15 lg:pl-12">
          <h3 className="text-xl font-medium">What changed for business power bills</h3>
          <ul className="mt-5 border-t border-white/25">
            {latest.map((u) => (
              <li key={u.id} className="border-b border-white/15 py-5">
                <p className="text-xs tabular-nums text-white/50">{day(u.date)}, {u.state}</p>
                <Link href={`/updates/${u.date.slice(0, 7)}/#${u.id}`} className="mt-1.5 block leading-snug text-white hover:text-[hsl(152_45%_62%)]">
                  {u.title}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/updates/" className="mt-5 inline-block text-sm font-medium text-[hsl(152_45%_62%)] hover:underline">The full Power Cost Tracker</Link>
        </div>
      </div>
    </section>
  );
}

/* ── Generators: split band with the wind photo ───────────────────────── */
export function ForGenerators() {
  return (
    <section id="generators" className="scroll-mt-16 border-b border-ink/10 bg-white">
      <div className="grid lg:grid-cols-2">
        <Figure name="wind" className="duotone duotone-soft h-72 lg:h-full lg:min-h-[30rem]" imgClassName="h-full w-full object-cover" sizes="(min-width: 1024px) 50vw, 100vw" dark />
        <div className="px-4 py-16 sm:px-10 lg:px-16 lg:py-24">
          <Audience who="developers" className="mb-5" />
          <h2 className="max-w-md text-4xl font-medium sm:text-5xl">Have power to sell?</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
            We bring solar, wind, hybrid and storage developers business buyers whose bills, load and tariff we have already read,
            with a landed-cost case for each one.
          </p>
          <ul className="mt-6 max-w-md space-y-2.5 text-sm">
            {[
              "Group captive structured buyer by buyer: the 26% and 51% tests",
              "Help with the buyer's open access approvals",
              "Nothing about your project is published without your consent",
            ].map((t) => <li key={t} className="flex gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />{t}</li>)}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/green-power/sell/" className="inline-flex items-center rounded-md bg-ink px-5 py-3 text-sm font-medium text-white hover:bg-ink/90">Tell us about your plant</Link>
            <Link href="/data/" className="inline-flex items-center rounded-md border border-ink/20 px-5 py-3 text-sm font-medium hover:bg-muted">Is it already in our lists?</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export { WHATSAPP_BILL_TEXT, whatsappLink };
