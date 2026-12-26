import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { PublicShell } from "@/components/layout/public-shell";
import { Audience, type Who } from "@/components/site/kit";
import { ClosingCta } from "@/components/site/closing-cta";

const TOPIC_WHO: Record<string, Who> = { Tariff: "managers", "State guide": "managers", Policy: "owners", "Buying power": "owners" };
import { Figure } from "@/components/marketing/figure";
import { Newsletter } from "@/components/marketing/newsletter";
import { DataDownloads } from "@/components/marketing/data-downloads";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GUIDES, getGuide, type GuideBlock } from "@/lib/guides";
import { GuideMidCheck } from "@/components/guides/mid-check";

/** Guides about a state the 30-second check covers; they get it mid-article. */
const CHECK_STATE: Record<string, string> = {
  "haryana-night-concession": "Haryana",
  haryana: "Haryana",
  "haryana-contract-demand": "Haryana",
  "uhbvn-dhbvn-tariff-2026-27": "Haryana",
  "msedcl-tariff-2026-27": "Maharashtra",
  "uppcl-tariff-2026-27": "Uttar Pradesh",
  "tnpdcl-tariff-2026-27": "Tamil Nadu",
};

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const g = getGuide((await params).slug);
  return g
    ? {
        title: g.metaTitle ? { absolute: g.metaTitle } : g.title,
        description: g.metaDescription ?? g.summary,
        alternates: { canonical: `/guides/${g.slug}/` },
        openGraph: {
          title: g.title,
          description: g.summary,
          type: "article",
          url: `/guides/${g.slug}/`,
          images: [{ url: `/guides/${g.slug}/og.png`, width: 1200, height: 630, alt: g.title }],
        },
        twitter: { card: "summary_large_image", images: [`/guides/${g.slug}/og.png`] },
      }
    : {};
}

function formatChecked(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

function Block({ b }: { b: GuideBlock }) {
  switch (b.kind) {
    case "p":
      return <p className="text-muted-foreground">{b.text}</p>;
    case "list":
      return (
        <ul className="list-disc space-y-1.5 pl-5 text-muted-foreground">
          {b.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      );
    case "note":
      return <p className="rounded-lg border-l-4 border-primary/40 bg-muted/40 p-4 text-sm text-muted-foreground">{b.text}</p>;
    case "table":
      return (
        <div className="overflow-x-auto rounded-md border border-ink/15">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left">
              <tr>
                {b.head.map((h) => (
                  <th key={h} className="p-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i} className="border-t align-top">
                  {r.map((c, j) => (
                    <td key={j} className={j === 0 ? "p-3 font-medium" : "p-3 text-muted-foreground"}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const others = GUIDES.filter((o) => o.slug !== g.slug)
    .sort((a, b) => Number(b.topic === g.topic) - Number(a.topic === g.topic))
    .slice(0, 3);
  // Lead box before the middle section (never before the first).
  const midAt = Math.max(1, Math.floor(g.sections.length / 2));

  return (
    <PublicShell>
      <script
        type="application/ld+json"
        // Article structured data so search engines can show the guide's date and publisher.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: g.title,
            description: g.summary,
            dateModified: g.checked,
            mainEntityOfPage: `https://deftpowersolutions.com/guides/${g.slug}/`,
            publisher: { "@type": "Organization", name: "Deft Power Solutions", url: "https://deftpowersolutions.com" },
            citation: g.sources.map((src) => src.url),
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://deftpowersolutions.com/" },
              { "@type": "ListItem", position: 2, name: "Guides", item: "https://deftpowersolutions.com/guides/" },
              { "@type": "ListItem", position: 3, name: g.title, item: `https://deftpowersolutions.com/guides/${g.slug}/` },
            ],
          }),
        }}
      />
      <section className="blueprint bg-ink text-white">
        <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
          <Link href="/guides" className="flex w-fit items-center gap-1 text-sm text-white/60 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> All guides
          </Link>
          <Audience who={TOPIC_WHO[g.topic] ?? "owners"} dark className="mt-8" />
          <p className="mt-4 text-sm text-white/60">{g.topic}</p>
          <h1 className="mt-2 text-4xl font-medium leading-[1.1] sm:text-5xl">{g.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-white/75">{g.summary}</p>
          <p className="mt-4 text-xs text-white/55">Facts last checked {formatChecked(g.checked)}</p>
        </div>
      </section>
      <article className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6">
        {g.image && <Figure name={g.image} priority dark className="duotone duotone-soft aspect-[21/9] rounded-md" sizes="(min-width: 768px) 768px, 100vw" />}

        <div className="mt-12 space-y-12">
          {g.sections.map((s, i) => (
            <Fragment key={s.heading}>
            {i === midAt && <GuideMidCheck slug={g.slug} state={CHECK_STATE[g.slug]} />}
            <section className="space-y-4">
              <h2 className="border-b-2 border-ink pb-2 text-2xl font-medium sm:text-3xl">{s.heading}</h2>
              {s.blocks.map((b, i) => (
                <Block key={i} b={b} />
              ))}
            </section>
            </Fragment>
          ))}
        </div>

        {g.faq?.length ? (
          <section className="mt-10 space-y-4">
            <h2 className="border-b-2 border-ink pb-2 text-2xl font-medium sm:text-3xl">Quick answers</h2>
            <dl className="space-y-4">
              {g.faq.map((f) => (
                <div key={f.q} className="rounded-md border border-ink/15 p-4">
                  <dt className="font-medium">{f.q}</dt>
                  <dd className="mt-1 text-muted-foreground">{f.a}</dd>
                </div>
              ))}
            </dl>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: g.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
                }),
              }}
            />
          </section>
        ) : null}

        <div className="mt-12 rounded-md border border-ink/15 border-primary/30 bg-primary/5 p-6">
          <h2 className="text-lg font-semibold">What does this mean for your bill?</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Send us one bill. We work out, in rupees, which of these rules you can use.
          </p>
          <Button className="mt-4" asChild>
            <Link href={`/contact/?src=guide-${g.slug}`}>
              Get my free bill audit <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <section className="mt-12">
          <h2 className="text-sm font-semibold text-muted-foreground">Sources</h2>
          <ul className="mt-3 space-y-1.5 text-sm">
            {g.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{s.label}</a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">
            Cite this guide: &ldquo;{g.title}&rdquo;, Deft Power Solutions, https://deftpowersolutions.com/guides/{g.slug}/ (facts checked {formatChecked(g.checked)}).
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            General information, not legal advice. Rules and charges change with each tariff order.
          </p>
        </section>

        {g.topic === "Tariff" && (
          <div className="mt-12">
            <DataDownloads only="tariffs" />
          </div>
        )}

        <div className="mt-12">
          <Newsletter source={`Guide: ${g.slug}`} />
        </div>

        {others.length > 0 && (
          <section className="mt-12">
            <h2 className="text-lg font-semibold">More guides</h2>
            <ul className="mt-4 space-y-3">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/guides/${o.slug}`} className="text-primary hover:underline">{o.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
      <ClosingCta />
    </PublicShell>
  );
}
