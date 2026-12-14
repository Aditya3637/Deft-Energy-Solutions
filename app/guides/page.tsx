import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PublicShell } from "@/components/layout/public-shell";
import { Figure } from "@/components/marketing/figure";
import { Newsletter } from "@/components/marketing/newsletter";
import { Badge } from "@/components/ui/badge";
import { GUIDES } from "@/lib/guides";

export const metadata = {
  alternates: { canonical: "/guides/" },
  title: "Guides",
  description:
    "Plain-English guides to open access, ISTS charges, group captive, tariff categories and state power policies for Indian businesses.",
};

export default function GuidesPage() {
  return (
    <PublicShell>
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Guides</h1>
          <p className="mt-3 text-muted-foreground">
            The rules that decide what your business pays for power, explained without jargon. Each guide
            lists its sources and the date we last checked them.
          </p>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <ul className="border-b border-ink/15">
            {GUIDES.map((g) => (
              <li key={g.slug}>
                <Link href={`/guides/${g.slug}`} className="group flex gap-5 border-t border-ink/15 py-6">
                  {g.image && <Figure name={g.image} className="hidden h-24 w-36 shrink-0 rounded-sm sm:block" sizes="128px" hideCredit />}
                  <div className="min-w-0">
                  <Badge variant="secondary">{g.topic}</Badge>
                  <h2 className="mt-2 text-xl font-semibold decoration-primary/50 underline-offset-4 group-hover:underline">{g.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{g.summary}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Read <ArrowRight className="h-4 w-4" />
                  </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <div className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <Newsletter source="Guides index" />
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
