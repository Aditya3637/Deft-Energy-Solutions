import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import { QuickCheck } from "@/components/home/quick-check";
import { WHATSAPP_BILL_TEXT, whatsappLink } from "@/lib/contact";

/**
 * The lead route inside a guide, placed part-way through the article so a reader
 * from search meets it while still reading. Guides about a state we have tariff
 * rows for get the 30-second check, opened on that state; the rest get a short
 * send-your-bill card. Both carry the guide's slug as the lead source.
 */
export function GuideMidCheck({ slug, state }: { slug: string; state?: string }) {
  if (state) {
    return (
      <aside aria-labelledby="mid-check-h" className="not-prose rounded-md border border-ink/15 bg-[hsl(40_30%_97%)] p-5 sm:p-7">
        <h2 id="mid-check-h" className="font-display text-2xl font-medium">Check your own bill against these rates</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Four numbers from one {state} bill. We size two of the commonest leaks, contract demand and power factor, with the
          regulator&rsquo;s own FY 2026-27 rates. Nothing is sent until you choose to.
        </p>
        <div className="mt-6">
          <QuickCheck state={state} stacked />
        </div>
      </aside>
    );
  }
  return (
    <aside className="not-prose flex flex-col gap-4 rounded-md border border-ink/15 bg-[hsl(40_30%_97%)] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <div>
        <p className="font-display text-xl font-medium">What does this mean for your bill?</p>
        <p className="mt-1 text-sm text-muted-foreground">Send one bill. We tell you, in rupees, which of these rules you can use. Free.</p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-2">
        <a
          href={whatsappLink(WHATSAPP_BILL_TEXT)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-2 rounded-md bg-[#25D366] px-4 text-sm font-medium text-ink hover:bg-[#25D366]/90"
        >
          <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp your bill
        </a>
        <Link
          href={`/contact/?src=guide-${slug}`}
          className="inline-flex h-10 items-center gap-1 rounded-md border border-ink/20 px-4 text-sm font-medium hover:border-ink"
        >
          Leave your number <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </aside>
  );
}
