import Link from "next/link";
import { ArrowLeftRight, ArrowRight, Check, Cpu, FileSearch } from "lucide-react";

import { Figure } from "@/components/marketing/figure";
import { Reveal } from "@/components/marketing/reveal";
import type { ImageKey } from "@/lib/images";
import { PILLARS, type Pillar } from "@/lib/offers";

const PHOTOS: Record<Pillar["id"], ImageKey> = {
  "fix-the-bill": "meters",
  "cheaper-power": "wind",
  "use-less": "hvac",
};

const ICONS: Record<Pillar["id"], typeof Cpu> = {
  "fix-the-bill": FileSearch,
  "cheaper-power": ArrowLeftRight,
  "use-less": Cpu,
};

/** The three ways we cut cost, each with the checks behind it. */
export function Pillars() {
  return (
    <div className="space-y-6">
      {PILLARS.map((p, i) => {
        const Icon = ICONS[p.id];
        return (
          <Reveal key={p.id} delay={i * 80}>
            <article id={p.id} className="scroll-mt-20 overflow-hidden rounded-2xl border bg-card">
              <div className="grid gap-0 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)]">
                <div className="flex flex-col border-b bg-gradient-to-br from-primary/10 via-primary/5 to-transparent lg:border-b-0 lg:border-r">
                  <Figure name={PHOTOS[p.id]} className="h-44 sm:h-52" sizes="(min-width: 1024px) 35vw, 100vw" />
                  <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-xs font-medium uppercase tracking-wide text-primary">
                        {String(i + 1).padStart(2, "0")} · {p.step}
                      </span>
                    </div>
                    <h3 className="mt-5 text-2xl font-semibold tracking-tight">{p.name}</h3>
                    <p className="mt-2 text-muted-foreground">{p.tagline}</p>
                  </div>
                  <div>
                    <div className="text-4xl font-semibold tracking-tight">{p.checks}</div>
                    <div className="text-sm text-muted-foreground">checks in our audit engine</div>
                  </div>
                  </div>
                </div>
                <div className="p-6 sm:p-8">
                  <ul className="grid gap-5 sm:grid-cols-2">
                    {p.highlights.map((h) => (
                      <li key={h.title} className="flex gap-3">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <div>
                          <div className="font-medium">{h.title}</div>
                          <p className="mt-0.5 text-sm text-muted-foreground">{h.body}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-col gap-3 border-t pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-muted-foreground">{p.outcome}</p>
                    <Link
                      href={`/solutions#${p.id}`}
                      className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline"
                    >
                      Details <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
