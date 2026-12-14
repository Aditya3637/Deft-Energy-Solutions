import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { PublicShell } from "@/components/layout/public-shell";
import { Newsletter } from "@/components/marketing/newsletter";
import { UpdateCard } from "@/components/marketing/update-card";
import { Button } from "@/components/ui/button";
import { MONTHS, UPDATES, monthKey, monthLabel } from "@/lib/updates";

export function generateStaticParams() {
  return MONTHS.map((month) => ({ month }));
}

export async function generateMetadata({ params }: { params: Promise<{ month: string }> }) {
  const { month } = await params;
  if (!MONTHS.includes(month)) return {};
  const title = `Power Cost Tracker: ${monthLabel(month)}`;
  return { title, description: `Tariff, open access and policy changes for Indian businesses, ${monthLabel(month)}.`, alternates: { canonical: `/updates/${month}/` } };
}

export default async function MonthPage({ params }: { params: Promise<{ month: string }> }) {
  const { month } = await params;
  if (!MONTHS.includes(month)) notFound();
  const items = UPDATES.filter((u) => monthKey(u.date) === month);

  return (
    <PublicShell>
      <section className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
        <Link href="/updates/" className="flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> All updates
        </Link>
        <h1 className="mt-6 text-3xl font-semibold tracking-tight">Power Cost Tracker: {monthLabel(month)}</h1>
        <div className="mt-8 space-y-4">
          {items.map((u) => (
            <UpdateCard key={u.id} u={u} />
          ))}
        </div>
        <div className="mt-10 rounded-md border border-ink/15 border-primary/30 bg-primary/5 p-6">
          <h2 className="font-semibold">Which of these affect your bill?</h2>
          <Button className="mt-4" asChild>
            <Link href={`/contact/?src=updates-${month}`}>
              Get a free bill audit <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="mt-10">
          <Newsletter source={`Tracker ${month}`} />
        </div>
      </section>
    </PublicShell>
  );
}
