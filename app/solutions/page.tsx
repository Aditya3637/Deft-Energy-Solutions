import { ServicesSection, AuditChecksSection, QualifierSection, GccSection, WhyIndependentSection, GuidesSection } from "@/components/marketing/home-sections";
import Link from "next/link";
import {
  ArrowRight,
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
import { Button } from "@/components/ui/button";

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

export default function SolutionsPage() {
  return (
    <PublicShell>
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Every way to cut your power cost</h1>
          <p className="mt-3 text-muted-foreground">
            We don&rsquo;t sell any one of these. We start from your bills and meter data and recommend the
            mix that gives the lowest landed cost for the hours you actually run.
          </p>
        </div>

        <div className="mt-12 space-y-14">
          {GROUPS.map((g, gi) => (
            <div key={g.title} id={g.id} className="scroll-mt-20">
              <div className="font-display text-sm font-semibold text-primary">Step {gi + 1}</div>
              <h2 className="mt-1 text-3xl font-semibold sm:text-4xl">{g.title}</h2>
              <p className="mt-1 text-muted-foreground">{g.intro}</p>
              {GROUP_PHOTOS[g.id] && <Figure name={GROUP_PHOTOS[g.id]} className="mt-6 aspect-[3/1] rounded-sm sm:aspect-[5/1]" sizes="(min-width: 1152px) 1152px, 100vw" />}
              <div className="mt-8 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {g.items.map((s) => {
                  const Icon = s.icon;
                  return (
                    <div key={s.name} className="flex flex-col border-t-2 border-ink pt-4">
                      <h3 className="flex items-center gap-2 text-xl font-semibold"><Icon className="h-5 w-5 text-primary" />{s.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{s.what}</p>
                      <dl className="mt-4 space-y-2 border-t pt-4 text-sm">
                        <div>
                          <dt className="text-xs font-medium text-muted-foreground">Fits</dt>
                          <dd>{s.fits}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-medium text-muted-foreground">Watch out for</dt>
                          <dd>{s.watch}</dd>
                        </div>
                      </dl>
                    </div>
                  );
                })}
              </div>
              {g.id === "cheaper-power" && (
                <div className="mt-6 rounded-md border border-ink/15 bg-muted/40 p-6">
                  <h3 className="font-semibold">How we buy power for clients</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    When open access beats your DISCOM tariff, we run a competitive quote. We invite several licensed
                    traders and developers to quote on the same terms, compare them on landed cost for your site, and
                    show you every quote. We check each supplier&rsquo;s licences and references before its quote reaches
                    you. You sign directly with the supplier you choose. If a supplier pays us, the same fee applies
                    whoever wins, and it&rsquo;s written in your proposal.
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start gap-4 rounded-md border border-ink/15 border-primary/30 bg-primary/5 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold">Not sure which mix fits?</h2>
            <p className="text-sm text-muted-foreground">
              Read the comparison, or send a bill and we&rsquo;ll price the options for your plant.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" asChild>
              <Link href="/guides/which-clean-power-deal-fits">Compare the options</Link>
            </Button>
            <Button asChild>
              <Link href="/contact">
                Get my free bill audit <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <ServicesSection />
      <AuditChecksSection />
      <QualifierSection />
      <GccSection />
      <WhyIndependentSection />
      <GuidesSection />
    </PublicShell>
  );
}
