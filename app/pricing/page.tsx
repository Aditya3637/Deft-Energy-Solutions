import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PublicShell } from "@/components/layout/public-shell";
import { ENGAGEMENT, PILLARS } from "@/lib/offers";
import { Button } from "@/components/ui/button";

export const metadata = {
  alternates: { canonical: "/pricing/" },
  title: "How we charge",
  description: "The audit is free. Every engagement is scoped to your site and paid from the savings on your actual bills.",
};

// How "savings" is defined, so the fee is never a matter of opinion.
const TERMS = [
  {
    title: "The audit is always free",
    body: "Send one bill and get a written audit with the overpayment in rupees. There's no obligation and no card needed.",
  },
  {
    title: "A baseline you sign off on",
    body: "Before any work, we agree your baseline with you: the last 12 months of bills, adjusted for production or occupancy. The baseline is written into the agreement.",
  },
  {
    title: "Savings come from your bills, not our model",
    body: "Each month, savings are what your DISCOM or supplier bills show you paid below the baseline, plus any refunds the DISCOM credits back. You get the working every month.",
  },
  {
    title: "No saving, no fee",
    body: "If a fix doesn't reduce your bill, you owe nothing for it. You can stop at any time. Fees apply only to savings already realised.",
  },
];

export default function PricingPage() {
  return (
    <PublicShell>
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">You pay only from savings</h1>
          <p className="mt-3 text-muted-foreground">
            There is no price list, because no two sites are alike. The audit is free, and every engagement
            after it is scoped to your load, tariff and DISCOM, with fees tied to what you actually save.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ENGAGEMENT.map((e, i) => (
            <div key={e.title} className="rounded-xl border bg-card p-5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                {i + 1}
              </div>
              <h2 className="mt-4 font-semibold">{e.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{e.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {PILLARS.map((p) => (
            <div key={p.id} className="rounded-xl border p-5">
              <h2 className="font-semibold">{p.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
              <p className="mt-3 text-sm">{p.outcome}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t bg-muted/30">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-2xl font-semibold tracking-tight">How savings are measured</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {TERMS.map((t) => (
              <div key={t.title} className="rounded-xl border bg-card p-5">
                <h3 className="font-semibold">{t.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link href="/contact">
                Get my free bill audit <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/analyze">See a sample report</Link>
            </Button>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
