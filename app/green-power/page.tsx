import Link from "next/link";
import { Database, FileSearch, Handshake, LineChart, ScrollText, Zap } from "lucide-react";

import { PublicShell } from "@/components/layout/public-shell";
import { PlatformStats } from "@/components/marketing/platform-stats";

export const metadata = {
  alternates: { canonical: "/green-power/" },
  title: "Green power: data and deals for buyers and generators",
  description: "Tools, open data and deal support for businesses buying green power and generators selling it: tariff check, supply tracker, PPA guide, developer pipeline and Excel downloads.",
};

const TOOLS = [
  { icon: Zap, title: "Check your tariff", body: "What your DISCOM should charge, then a free bill audit.", href: "/green-power/buy/" },
  { icon: Handshake, title: "Have power to sell?", body: "Uncontracted solar, wind, hybrid or storage capacity.", href: "/green-power/sell/" },
  { icon: ScrollText, title: "How a PPA deal works", body: "Five structures, the steps, and the terms we check.", href: "/ppa/" },
  { icon: LineChart, title: "Developer pipeline", body: "Who is building renewable plants in each state, and how much (CTUIL).", href: "/data/" },
  { icon: LineChart, title: "Supply tracker", body: "Installed renewable capacity in every state, from MNRE.", href: "/green-power/supply-tracker/" },
  { icon: FileSearch, title: "Power Cost Tracker", body: "Dated, sourced changes to tariffs and open access rules.", href: "/updates/" },
  { icon: Database, title: "Methodology", body: "Sources, checks, what we leave out, how we're paid.", href: "/green-power/methodology/" },
];

export default function GreenPowerHub() {
  return (
    <PublicShell>
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-5xl">Data and deals, for both sides of the market</h1>
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
          Businesses use these tools to see what they should pay and what green power would cost at their gate. Generators use
          them to see where demand is. Every figure comes from a regulator or ministry document, with its date.
        </p>
        <div className="mt-10"><PlatformStats /></div>
        <ul className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((t) => (
            <li key={t.href} className="border-t-2 border-ink">
              <Link href={t.href} className="group block py-5">
                <span className="flex items-center gap-2 font-display text-xl font-semibold decoration-primary/50 underline-offset-4 group-hover:underline">
                  <t.icon className="h-5 w-5 text-primary" /> {t.title}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">{t.body}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t-2 border-ink pt-6">
          <p className="max-w-2xl text-sm text-muted-foreground">All four datasets (developer pipeline, tariffs, capacity by state, Power Cost Tracker) download as Excel from the data page.</p>
          <Link href="/data/#downloads" className="inline-flex items-center rounded-md bg-ink px-4 py-2 text-sm font-medium text-background hover:bg-ink/90">Go to the data</Link>
        </div>
      </section>
    </PublicShell>
  );
}
