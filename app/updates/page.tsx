import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PublicShell } from "@/components/layout/public-shell";
import { PageHero } from "@/components/site/kit";
import { Newsletter } from "@/components/marketing/newsletter";
import { UpdateCard } from "@/components/marketing/update-card";
import { DataDownloads, datasetJsonLd } from "@/components/marketing/data-downloads";
import { Button } from "@/components/ui/button";
import { MONTHS, UPDATES, monthKey, monthLabel } from "@/lib/updates";

export const metadata = {
  title: "Power Cost Tracker",
  description:
    "Tariff orders, open access rules, policies and incentives that change what Indian businesses pay for power, with sources, updated monthly.",
  alternates: { canonical: "/updates/" },
};

export default function UpdatesPage() {
  return (
    <PublicShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([datasetJsonLd("tracker"), datasetJsonLd("tariffs")]) }}
      />
      <PageHero
        who={["managers", "owners"]}
        title="Power Cost Tracker."
        intro="Every change that moves a business power bill: tariff orders, open access rules, new policies and incentives. Each entry says who it affects, what to do, and links the source."
      >
        <div className="mt-10 rounded-md border border-white/15 bg-white/[0.06] p-6">
          <p className="text-xs text-white/60">Latest, {new Date(UPDATES[0].date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}, {UPDATES[0].state}</p>
          <a href={`#${UPDATES[0].id}`} className="mt-2 block font-display text-2xl font-medium hover:text-[hsl(152_45%_62%)]">{UPDATES[0].title}</a>
          <p className="mt-2 text-sm text-white/70">{UPDATES[0].whatToDo}</p>
        </div>
      </PageHero>
      <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div className="space-y-10">
            {MONTHS.map((m) => (
              <section key={m}>
                <h2 className="border-b-2 border-ink pb-2 text-3xl font-medium">
                  <Link href={`/updates/${m}/`} className="hover:text-primary">{monthLabel(m)}</Link>
                </h2>
                <div className="mt-4 space-y-4">
                  {UPDATES.filter((u) => monthKey(u.date) === m).map((u) => (
                    <UpdateCard key={u.id} u={u} />
                  ))}
                </div>
              </section>
            ))}
          </div>
          <div className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <DataDownloads />
            <Newsletter source="Power Cost Tracker" />
            <div className="rounded-md border border-ink/15 border-primary/30 bg-primary/5 p-6">
              <h2 className="font-semibold">Which of these affect your bill?</h2>
              <p className="mt-1 text-sm text-muted-foreground">Send one bill and we&rsquo;ll tell you, in rupees.</p>
              <Button className="mt-4" asChild>
                <Link href="/contact/?src=updates">
                  Get a free bill audit <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
