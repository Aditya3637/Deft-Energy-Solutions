import Link from "next/link";
import { Check } from "lucide-react";

import { Figure } from "@/components/marketing/figure";
import type { ImageKey } from "@/lib/images";
import { PILLARS, type Pillar } from "@/lib/offers";

const PHOTOS: Record<Pillar["id"], ImageKey> = {
  "fix-the-bill": "meters",
  "cheaper-power": "wind",
  "use-less": "hvac",
};

/**
 * The three ways we cut cost. Ruled rows, not cards: photo, the promise, then the
 * checks behind it. These follow the order we work in (bill, supply, usage).
 */
export function Pillars() {
  return (
    <div className="border-b border-ink/15">
      {PILLARS.map((p) => (
        <article
          key={p.id}
          id={p.id}
          className="grid scroll-mt-20 gap-8 border-t border-ink/15 py-10 lg:grid-cols-[15rem_minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-10"
        >
          <Figure name={PHOTOS[p.id]} className="h-40 rounded-sm lg:h-36" sizes="(min-width: 1024px) 15rem, 100vw" />
          <div>
            <p className="text-sm text-muted-foreground">{p.step}</p>
            <h3 className="mt-1 text-3xl font-semibold">{p.name}</h3>
            <p className="mt-2 text-muted-foreground">{p.tagline}</p>
            <p className="mt-4 text-sm">
              <span className="font-display text-xl font-semibold tabular-nums">{p.checks}</span>{" "}
              <span className="text-muted-foreground">checks in our audit</span>
            </p>
          </div>
          <div>
            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {p.highlights.map((h) => (
                <li key={h.title} className="flex gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <div className="font-medium">{h.title}</div>
                    <p className="mt-0.5 text-sm text-muted-foreground">{h.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted-foreground">
              {p.outcome}{" "}
              <Link href={`/solutions#${p.id}`} className="font-medium text-foreground underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
                How it works
              </Link>
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
