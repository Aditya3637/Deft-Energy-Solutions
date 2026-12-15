import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PublicShell } from "@/components/layout/public-shell";
import { Audience, Band, PageHero, type Who } from "@/components/site/kit";
import { ClosingCta } from "@/components/site/closing-cta";
import { Figure } from "@/components/marketing/figure";
import { Newsletter } from "@/components/marketing/newsletter";
import { GUIDES } from "@/lib/guides";

export const metadata = {
  alternates: { canonical: "/guides/" },
  title: "Guides",
  description:
    "Plain-English guides to open access, ISTS charges, group captive, tariff categories and state power policies for Indian businesses.",
};

const TOPIC_WHO: Record<string, Who> = { Tariff: "managers", "State guide": "managers", Policy: "owners", "Buying power": "owners" };

export default function GuidesPage() {
  const [lead, ...rest] = GUIDES;
  return (
    <PublicShell>
      <PageHero
        who={["managers", "owners"]}
        title="Know the rules before you sign."
        intro="The rules that decide what your business pays for power, explained without jargon. Each guide lists its sources and the date we last checked them."
      />
      <Band>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div>
            <Link href={`/guides/${lead.slug}`} className="group block overflow-hidden rounded-md border border-ink/15 bg-white">
              {lead.image && <Figure name={lead.image} dark className="duotone duotone-soft aspect-[2/1]" sizes="(min-width: 1024px) 60vw, 100vw" hideCredit />}
              <div className="p-6 sm:p-8">
                <Audience who={TOPIC_WHO[lead.topic] ?? "owners"} className="mb-3" />
                <p className="text-sm text-muted-foreground">{lead.topic}</p>
                <h2 className="mt-1 text-3xl font-medium decoration-primary/40 underline-offset-4 group-hover:underline">{lead.title}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{lead.summary}</p>
              </div>
            </Link>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2">
              {rest.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`} className="group flex h-full flex-col rounded-md border border-ink/15 bg-white p-6 transition-colors hover:border-ink/40">
                    <Audience who={TOPIC_WHO[g.topic] ?? "owners"} className="mb-3" />
                    <p className="text-xs text-muted-foreground">{g.topic}</p>
                    <h2 className="mt-1 text-xl font-medium decoration-primary/40 underline-offset-4 group-hover:underline">{g.title}</h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{g.summary}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">Read <ArrowRight className="h-4 w-4" /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <Newsletter source="Guides index" />
          </div>
        </div>
      </Band>
      <ClosingCta />
    </PublicShell>
  );
}
