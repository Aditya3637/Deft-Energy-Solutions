import { AuditChecksSection, QualifierSection, GccSection, WhyIndependentSection, GuidesSection } from "@/components/marketing/home-sections";
import Link from "next/link";
import {
  BatteryCharging,
  Building2,
  Clock,
  Factory,
  FileText,
  LineChart,
  Sun,
  Users,
  Wind,
  Zap,
  Gauge,
  Thermometer,
  Lightbulb,
  CalendarClock,
  Landmark,
} from "lucide-react";

import { PublicShell } from "@/components/layout/public-shell";
import { Figure } from "@/components/marketing/figure";
import type { ImageKey } from "@/lib/images";
import { Audience, PageHero, btn, type Who } from "@/components/site/kit";
import { ClosingCta } from "@/components/site/closing-cta";

export const metadata = {
  alternates: { canonical: "/solutions/" },
  title: "Solutions",
  description:
    "Bill fixes, tariff category, rooftop and open access solar, wind, hybrid, solar + battery, round-the-clock renewables, group captive and the power exchange — matched to your load.",
};

type Solution = {
  icon: typeof Sun;
  name: string;
  what: string;
  fits: string;
  watch: string;
};

// Ordered by payback: no-capex fixes first, then cheaper supply, then firming.
const GROUP_PHOTOS: Record<string, ImageKey> = {
  "fix-the-bill": "capacitors",
  "cheaper-power": "wind",
  "use-less": "hvac",
  "firm-it-up": "transmission",
};

const GROUPS: { id: string; title: string; intro: string; items: Solution[] }[] = [
  {
    id: "fix-the-bill",
    title: "Fix the bill you already have",
    intro: "No capex, no new contracts. Usually the fastest money.",
    items: [
      {
        icon: FileText,
        name: "Penalties and contract demand",
        what: "Correct power factor, right-size contract demand, move load out of peak (ToD) hours, recover billing errors.",
        fits: "Every HT and LT connection",
        watch: "Contract demand changes take a DISCOM application and a billing cycle to show",
      },
      {
        icon: Building2,
        name: "Tariff category",
        what: "Get the right category on the connection: for example certified IT/ITeS units on industrial tariff where the state allows it.",
        fits: "Offices, IT/ITeS, campuses, mixed-use buildings",
        watch: "Needs the state's certificate; some DISCOMs have tried back-billing",
      },
      {
        icon: Landmark,
        name: "IT/ITeS and GCC benefits",
        what: "Electricity duty exemptions, per-unit power subsidies and power-bill reimbursement under state IT and GCC policies, claimed with the right paperwork.",
        fits: "IT/ITeS units, GCCs, SEZ units, data centres",
        watch: "Each benefit has eligibility dates, zones and caps",
      },
    ],
  },
  {
    id: "cheaper-power",
    title: "Buy cheaper power",
    intro: "Replace part of your DISCOM supply with a cheaper source, priced on landed cost.",
    items: [
      {
        icon: Sun,
        name: "Rooftop or on-site solar",
        what: "Solar on your roof or land, owned by you (capex) or a developer (pay per unit, no capex).",
        fits: "Day-shift load, available roof or land, any size",
        watch: "Net/gross metering limits differ by state",
      },
      {
        icon: Zap,
        name: "Solar through open access",
        what: "Units from a solar farm elsewhere in your state or across states, delivered through the grid.",
        fits: "100 kW+ for green open access; day-heavy load",
        watch: "Cross-subsidy surcharge, banking rules, ISTS phase-out",
      },
      {
        icon: Wind,
        name: "Wind",
        what: "Wind generates at night and peaks in the monsoon, so it covers hours solar can't.",
        fits: "Two- or three-shift plants; states with good wind (Gujarat, Tamil Nadu, Karnataka, Maharashtra, Rajasthan, MP)",
        watch: "Seasonal output; usually needs banking",
      },
      {
        icon: Factory,
        name: "Solar + wind hybrid",
        what: "Both from one contract, for a flatter supply across the day and the year.",
        fits: "Plants that want more than half their units from renewables",
        watch: "Price sits between solar and RTC",
      },
      {
        icon: Users,
        name: "Group captive",
        what: "Own 26% of a renewable plant with other buyers and use 51% of its output, which removes the cross-subsidy surcharge.",
        fits: "Buyers ready to take equity for the lowest landed cost",
        watch: "Equity and annual consumption compliance, tightened by the 2026 rules",
      },
    ],
  },
  {
    id: "use-less",
    title: "Use less",
    intro: "Cut the units themselves. Automation is measured against your own metered baseline.",
    items: [
      {
        icon: Gauge,
        name: "IoT sub-metering",
        what: "Meters on lines, floors or machines that show where every unit goes, every 15 minutes.",
        fits: "Any site where nobody can say what the big loads are",
        watch: "Needs a few weeks of data before the savings case is solid",
      },
      {
        icon: Thermometer,
        name: "HVAC automation",
        what: "Set-points, schedules, chiller and AHU sequencing, and controls that stop over-cooling.",
        fits: "Offices, GCC and IT campuses, hospitals, hotels, malls",
        watch: "Comfort limits are agreed with you first",
      },
      {
        icon: Lightbulb,
        name: "Lighting automation",
        what: "Occupancy and daylight sensors, and schedules so lights run only where and when needed.",
        fits: "Warehouses, offices, car parks, campuses",
        watch: "Safety and emergency lighting stay on their own circuits",
      },
      {
        icon: CalendarClock,
        name: "Scheduling and load shifting",
        what: "Move flexible loads out of peak hours and switch off night, weekend and holiday base load.",
        fits: "Plants with pumps, compressors, chillers or batch processes",
        watch: "Production schedules come first",
      },
    ],
  },
  {
    id: "firm-it-up",
    title: "Firm it up",
    intro: "For plants that run around the clock or pay heavily in peak hours.",
    items: [
      {
        icon: BatteryCharging,
        name: "Solar + battery",
        what: "Store daytime solar for the evening peak, or a battery on site to shave peak demand and ToD charges.",
        fits: "Evening peaks, high demand charges, DG backup to replace",
        watch: "Costs more per unit; pays back through peak savings",
      },
      {
        icon: Clock,
        name: "Round-the-clock (RTC) renewable",
        what: "Solar, wind and storage blended to deliver a firm share in every time block.",
        fits: "24×7 process industry: steel, chemicals, cement, textiles, data centres",
        watch: "Long contracts, larger minimum sizes",
      },
      {
        icon: LineChart,
        name: "Power exchange (IEX)",
        what: "Buy on the day-ahead, real-time or green markets, every 15 minutes, through a licensed trader.",
        fits: "Large buyers (typically 1 MW+) with load they can shift to cheap hours",
        watch: "Prices move daily; needs scheduling discipline",
      },
    ],
  },
];

const GROUP_WHO: Record<string, Who | Who[]> = {
  "fix-the-bill": ["managers", "owners"],
  "cheaper-power": "owners",
  "use-less": "managers",
  "firm-it-up": "owners",
};
const LADDER = [
  { id: "fix-the-bill", label: "Fix the bill", sub: "No capex. Weeks." },
  { id: "cheaper-power", label: "Buy cheaper power", sub: "New contract. Months." },
  { id: "use-less", label: "Use less", sub: "Small capex, metered." },
  { id: "firm-it-up", label: "Firm it up", sub: "Storage or RTC." },
];

function PaybackLadder() {
  return (
    <figure aria-label="The four ways, cheapest money first">
      <ol className="flex h-64 items-end gap-2 sm:gap-3">
        {LADDER.map((l, i) => (
          <li key={l.id} className="flex-1">
            <a
              href={`#${l.id}`}
              className="group flex flex-col justify-end rounded-t-md border border-white/15 bg-white/[0.07] p-3 transition-colors hover:bg-white/[0.14]"
              style={{ height: `${40 + i * 20}%`, minHeight: "6.5rem" }}
            >
              <span className="font-display text-2xl text-meter">{i + 1}</span>
              <span className="mt-1 text-sm font-medium leading-tight">{l.label}</span>
              <span className="mt-1 text-xs text-white/55">{l.sub}</span>
            </a>
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-xs text-white/55">Ordered by payback: the cheapest money comes first. Pick a step to jump to it.</figcaption>
    </figure>
  );
}

export default function SolutionsPage() {
  return (
    <PublicShell>
      <PageHero
        who={["owners", "managers"]}
        title="Every way to cut your power cost, in the order that pays."
        intro="We don't sell any one of these. We start from your bills and meter data and recommend the mix with the lowest landed cost for the hours you actually run."
        actions={<>
          <Link href="/contact/" className={btn.light}>Get a free bill audit</Link>
          <Link href="/guides/which-clean-power-deal-fits" className={btn.ghostDark}>Compare the options</Link>
        </>}
        visual={<PaybackLadder />}
      />

      {GROUPS.map((g, gi) => (
        <section key={g.id} id={g.id} className={"scroll-mt-16 " + (gi % 2 ? "border-y border-ink/10 bg-white" : "bg-background")}>
          <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <Audience who={GROUP_WHO[g.id]} className="mb-5" />
              <p className="font-display text-sm text-muted-foreground">Step {gi + 1} of {GROUPS.length}</p>
              <h2 className="mt-1 text-4xl font-medium sm:text-5xl">{g.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{g.intro}</p>
              {GROUP_PHOTOS[g.id] && (
                <Figure name={GROUP_PHOTOS[g.id]} dark className="duotone duotone-soft mt-8 aspect-[4/3] rounded-md" sizes="(min-width: 1024px) 40vw, 100vw" />
              )}
            </div>
            <div>
              <ul className="divide-y divide-ink/10 border-y-2 border-y-ink">
                {g.items.map((it) => {
                  const Icon = it.icon;
                  return (
                    <li key={it.name} className="grid gap-4 py-7 sm:grid-cols-[3rem_1fr]">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white"><Icon className="h-5 w-5" aria-hidden /></span>
                      <div>
                        <h3 className="text-2xl font-medium">{it.name}</h3>
                        <p className="mt-2 leading-relaxed text-muted-foreground">{it.what}</p>
                        <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                          <div className="rounded-md bg-[hsl(158_40%_94%)] p-3">
                            <dt className="text-xs font-medium text-primary">Fits</dt>
                            <dd className="mt-1">{it.fits}</dd>
                          </div>
                          <div className="rounded-md bg-[hsl(38_80%_94%)] p-3">
                            <dt className="text-xs font-medium text-[hsl(38_70%_30%)]">Watch out for</dt>
                            <dd className="mt-1">{it.watch}</dd>
                          </div>
                        </dl>
                      </div>
                    </li>
                  );
                })}
              </ul>
              {g.id === "cheaper-power" && (
                <div className="mt-8 rounded-md bg-ink p-6 text-white sm:p-8">
                  <h3 className="text-xl font-medium">How we buy power for clients</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">
                    When open access beats your DISCOM tariff, we run a competitive quote. We invite several licensed
                    traders and developers to quote on the same terms, compare them on landed cost for your site, and
                    show you every quote. We check each supplier&rsquo;s licences and references before its quote reaches
                    you. You sign directly with the supplier you choose. If a supplier pays us, the same fee applies
                    whoever wins, and it&rsquo;s written in your proposal.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      ))}

      <section className="blueprint bg-ink text-white">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-8 px-4 py-14 sm:px-6">
          <div className="max-w-2xl">
            <Audience who={["sustainability", "owners"]} dark className="mb-4" />
            <h2 className="text-3xl font-medium sm:text-4xl">Buying renewable power for a net-zero target?</h2>
            <p className="mt-3 leading-relaxed text-white/70">
              Steps 2 and 4 also cut your Scope 2 emissions. We plan the route to your target, buy the power and keep the evidence for your BRSR report.
            </p>
          </div>
          <Link href="/net-zero/" className={btn.light}>See the Scope 2 plan</Link>
        </div>
      </section>

      <AuditChecksSection />
      <QualifierSection />
      <GccSection />
      <WhyIndependentSection />
      <GuidesSection />
      <ClosingCta who={["owners", "managers"]} />
    </PublicShell>
  );
}
