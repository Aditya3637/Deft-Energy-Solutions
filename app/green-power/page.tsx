import Link from "next/link";
import { ArrowRight, Database, Download, FileSearch, Handshake, LineChart, ScrollText, Zap } from "lucide-react";

import { PublicShell } from "@/components/layout/public-shell";
import { PlatformStats } from "@/components/marketing/platform-stats";

export const metadata = {
  alternates: { canonical: "/green-power/" },
  title: "Green power: data and deals for buyers and generators",
  description: "Tools, open data and deal support for businesses buying green power and generators selling it: tariff check, supply tracker, PPA guide, CSV downloads.",
};

const TOOLS = [
  { icon: Zap, title: "Check your tariff", body: "What your DISCOM should charge, then a free bill audit.", href: "/green-power/buy/" },
  { icon: Handshake, title: "Have power to sell?", body: "Uncontracted solar, wind, hybrid or storage capacity.", href: "/green-power/sell/" },
  { icon: ScrollText, title: "How a PPA deal works", body: "Five structures, the steps, and the terms we check.", href: "/ppa/" },
  { icon: LineChart, title: "Supply tracker", body: "Installed renewable capacity in every state, from MNRE.", href: "/green-power/supply-tracker/" },
  { icon: FileSearch, title: "Power Cost Tracker", body: "Dated, sourced changes to tariffs and open access rules.", href: "/updates/" },
  { icon: Database, title: "Methodology", body: "Sources, checks, what we leave out, how we're paid.", href: "/green-power/methodology/" },
];

const DOWNLOADS = [
  { label: "Renewable capacity by state (CSV)", href: "/data/india-renewable-capacity-by-state.csv" },
  { label: "Business electricity tariffs 2026-27 (CSV)", href: "/data/business-electricity-tariffs-2026-27.csv" },
  { label: "Power Cost Tracker (CSV)", href: "/data/power-cost-tracker.csv" },
];

export default function GreenPowerHub() {
  return (
    <PublicShell>
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-sm font-medium text-primary">Green power</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-5xl">Data and deals, for both sides of the market</h1>
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
          Businesses use these tools to see what they should pay and what green power would cost at their gate. Generators use
          them to see where demand is. Every figure comes from a regulator or ministry document, with its date.
        </p>
        <div className="mt-10"><PlatformStats /></div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((t) => (
            <Link key={t.href} href={t.href} className="group rounded-xl border bg-card p-5 transition-colors hover:border-primary">
              <t.icon className="h-5 w-5 text-primary" />
              <div className="mt-3 font-semibold">{t.title}</div>
              <p className="mt-1 text-sm text-muted-foreground">{t.body}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">Open <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></span>
            </Link>
          ))}
        </div>
        <div className="mt-10 rounded-xl border bg-card p-6">
          <h2 className="font-semibold">Open data</h2>
          <p className="mt-1 text-sm text-muted-foreground">Free to use, including in articles and reports. Please credit Deft Power Solutions and keep the date.</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {DOWNLOADS.map((d) => (
              <li key={d.href}><Link href={d.href} prefetch={false} className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"><Download className="h-4 w-4" />{d.label}</Link></li>
            ))}
          </ul>
        </div>
      </section>
    </PublicShell>
  );
}
