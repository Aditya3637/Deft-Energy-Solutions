import * as React from "react";
import { Briefcase, Gauge, Leaf, Wind } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Site design kit (Dec 2026 redesign). Every public section says who it is
 * for, opens the same way, and sits in a band whose tone separates it from
 * its neighbours.
 */

export type Who = "owners" | "managers" | "sustainability" | "developers";

export const AUDIENCES: Record<Who, { label: string; short: string; icon: typeof Briefcase; dot: string; href: string; lead: string }> = {
  owners: {
    label: "For owners and CFOs",
    short: "Owners and CFOs",
    icon: Briefcase,
    dot: "bg-[hsl(158_55%_38%)]",
    href: "/solutions/",
    lead: "You want the bill lower and a fee you only pay from results.",
  },
  managers: {
    label: "For energy and plant managers",
    short: "Energy managers",
    icon: Gauge,
    dot: "bg-meter",
    href: "/analyze/?sample=haryana",
    lead: "You want the line-by-line reading, the tariff clause and the data we need.",
  },
  sustainability: {
    label: "For sustainability and ESG heads",
    short: "Sustainability heads",
    icon: Leaf,
    dot: "bg-[hsl(84_55%_42%)]",
    href: "/net-zero/",
    lead: "You need Scope 2 emissions down, with renewable power you can prove to an auditor.",
  },
  developers: {
    label: "For developers and generators",
    short: "Developers",
    icon: Wind,
    dot: "bg-[hsl(199_65%_48%)]",
    href: "/green-power/sell/",
    lead: "You have solar, wind or storage capacity and want business buyers.",
  },
};

/** "For owners and CFOs" tag. Encodes the audience; shown on every section. */
export function Audience({ who, dark, className }: { who: Who | Who[]; dark?: boolean; className?: string }) {
  const list = Array.isArray(who) ? who : [who];
  return (
    <p className={cn("flex flex-wrap gap-2", className)}>
      {list.map((w) => {
        const a = AUDIENCES[w];
        return (
          <span
            key={w}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
              dark ? "border-white/20 bg-white/[0.06] text-white/85" : "border-ink/15 bg-white text-ink/80",
            )}
          >
            <span aria-hidden className={cn("h-2 w-2 rounded-full", a.dot)} />
            {list.length > 1 ? a.short : a.label}
          </span>
        );
      })}
    </p>
  );
}

type Tone = "paper" | "white" | "navy";

const TONE: Record<Tone, string> = {
  paper: "bg-background",
  white: "bg-white border-y border-ink/10",
  navy: "blueprint bg-ink text-white",
};

/** A full-bleed section band. */
export function Band({
  id,
  tone = "paper",
  className,
  inner,
  children,
}: {
  id?: string;
  tone?: Tone;
  className?: string;
  inner?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("scroll-mt-16", TONE[tone], className)}>
      <div className={cn("mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24", inner)}>{children}</div>
    </section>
  );
}

/** Section opening: who it is for, the heading, one line of why it matters. */
export function BandHead({
  who,
  title,
  intro,
  dark,
  className,
  as: H = "h2",
}: {
  who?: Who | Who[];
  title: React.ReactNode;
  intro?: React.ReactNode;
  dark?: boolean;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {who && <Audience who={who} dark={dark} className="mb-5" />}
      <H className={cn("font-medium", H === "h1" ? "text-[2.5rem] leading-[1.05] sm:text-6xl" : "text-4xl sm:text-5xl")}>{title}</H>
      {intro && <p className={cn("mt-5 text-lg leading-relaxed", dark ? "text-white/70" : "text-muted-foreground")}>{intro}</p>}
    </div>
  );
}

/** Page opening band: navy with the blueprint grid, a heading, actions and an optional visual. */
export function PageHero({
  who,
  title,
  intro,
  actions,
  visual,
  tone = "navy",
  children,
}: {
  who?: Who | Who[];
  title: React.ReactNode;
  intro?: React.ReactNode;
  actions?: React.ReactNode;
  visual?: React.ReactNode;
  tone?: "navy" | "paper";
  children?: React.ReactNode;
}) {
  const dark = tone === "navy";
  return (
    <section className={cn("relative overflow-hidden border-b border-ink/10", dark ? "blueprint bg-ink text-white" : "bg-background")}>
      {!dark && <div aria-hidden className="hero-grid absolute inset-0" />}
      <div
        className={cn(
          "relative mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-12 px-4 py-16 sm:px-6 sm:py-24",
          visual && "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]",
        )}
      >
        <div>
          <BandHead who={who} title={title} intro={intro} dark={dark} as="h1" />
          {actions && <div className="mt-9 flex flex-wrap items-center gap-3">{actions}</div>}
          {children}
        </div>
        {visual && <div className="min-w-0">{visual}</div>}
      </div>
    </section>
  );
}

/** Button-styled link classes, for server components that link without the Button component. */
export const btn = {
  primary: "inline-flex h-12 items-center gap-2 rounded-md bg-primary px-6 text-base font-medium text-primary-foreground hover:bg-primary/90",
  light: "inline-flex h-12 items-center gap-2 rounded-md bg-white px-6 text-base font-medium text-ink hover:bg-white/90",
  outline: "inline-flex h-12 items-center gap-2 rounded-md border border-ink/20 bg-white px-6 text-base font-medium text-ink hover:bg-muted",
  ghostDark: "inline-flex h-12 items-center gap-2 rounded-md border border-white/25 px-6 text-base font-medium text-white hover:bg-white/10",
};
