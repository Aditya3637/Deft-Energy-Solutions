import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PublicShell } from "@/components/layout/public-shell";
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
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Power Cost Tracker</h1>
          <p className="mt-3 text-muted-foreground">
            Every change that moves a business power bill: tariff orders, open access rules, new policies and
            incentives. Each entry says who it affects, what to do, and links the source.
          </p>
        </div>
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div className="space-y-10">
            {MONTHS.map((m) => (
              <section key={m}>
                <h2 className="text-lg font-semibold">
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
