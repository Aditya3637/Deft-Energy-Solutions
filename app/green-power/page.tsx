import Link from "next/link";
import { Database, FileSearch, Handshake, LineChart, ScrollText, Zap } from "lucide-react";

import { PublicShell } from "@/components/layout/public-shell";
import { PlatformStats } from "@/components/marketing/platform-stats";
import { Audience, Band, BandHead, PageHero, btn, type Who } from "@/components/site/kit";
import { ClosingCta } from "@/components/site/closing-cta";

export const metadata = {
  alternates: { canonical: "/green-power/" },
  title: "Green power: data and deals for buyers and generators",
  description: "Tools, open data and deal support for businesses buying green power and generators selling it: tariff check, supply tracker, PPA guide, developer pipeline and Excel downloads.",
};

const TOOLS: { icon: typeof Zap; title: string; body: string; href: string; who: Who }[] = [
  { icon: Zap, title: "Check your tariff", body: "What your DISCOM should charge, then a free bill audit.", href: "/green-power/buy/", who: "owners" },
  { icon: ScrollText, title: "How a PPA deal works", body: "Five structures, the steps, and the terms we check.", href: "/ppa/", who: "owners" },
  { icon: FileSearch, title: "Power Cost Tracker", body: "Dated, sourced changes to tariffs and open access rules.", href: "/updates/", who: "managers" },
  { icon: Handshake, title: "Have power to sell?", body: "Uncontracted solar, wind, hybrid or storage capacity.", href: "/green-power/sell/", who: "developers" },
  { icon: LineChart, title: "Developer pipeline", body: "Who is building renewable plants in each state, and how much (CTUIL).", href: "/data/", who: "developers" },
  { icon: LineChart, title: "Supply tracker", body: "Installed renewable capacity in every state, from MNRE.", href: "/green-power/supply-tracker/", who: "developers" },
];

const COLUMNS: { who: Who; title: string }[] = [
  { who: "owners", title: "If you buy power" },
  { who: "managers", title: "If you run the numbers" },
  { who: "developers", title: "If you sell power" },
];

export default function GreenPowerHub() {
  return (
    <PublicShell>
      <PageHero
        who={["owners", "developers"]}
        title="Data and deals, for both sides of the market."
        intro="Businesses use these tools to see what they should pay and what green power would cost at their gate. Generators use them to see where demand is. Every figure comes from a regulator or ministry document, with its date."
      >
        <div className="mt-12 border-t border-white/15 pt-8"><PlatformStats tone="dark" /></div>
      </PageHero>

      <Band tone="white">
        <BandHead title="Start with your side." intro="Each column is for one kind of visitor." />
        <div className="mt-12 grid gap-10 lg:grid-cols-3">
          {COLUMNS.map((c) => (
            <div key={c.who}>
              <Audience who={c.who} className="mb-4" />
              <h2 className="text-2xl font-medium">{c.title}</h2>
              <ul className="mt-5 space-y-3">
                {TOOLS.filter((t) => t.who === c.who).map((t) => (
                  <li key={t.href}>
                    <Link href={t.href} className="group flex gap-4 rounded-md border border-ink/15 bg-background p-5 transition-colors hover:border-ink/40 hover:bg-white">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-white"><t.icon className="h-5 w-5" aria-hidden /></span>
                      <span>
                        <span className="block font-display text-lg font-medium group-hover:text-primary">{t.title}</span>
                        <span className="mt-1 block text-sm text-muted-foreground">{t.body}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Band>

      <Band>
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-md bg-ink p-8 text-white">
          <div className="max-w-2xl">
            <Database className="h-7 w-7 text-[hsl(152_45%_62%)]" aria-hidden />
            <p className="mt-3 font-display text-2xl font-medium">Every dataset downloads as Excel.</p>
            <p className="mt-2 text-sm text-white/70">Developer pipeline, state-grid plants, tariffs, capacity by state and the Power Cost Tracker. <Link href="/green-power/methodology/" className="underline underline-offset-4">How we build them</Link>.</p>
          </div>
          <Link href="/data/#downloads" className={btn.light}>Go to the data</Link>
        </div>
      </Band>
      <ClosingCta who={["owners", "developers"]} />
    </PublicShell>
  );
}
