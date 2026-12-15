import Link from "next/link";

import { PublicShell } from "@/components/layout/public-shell";
import { PageHero } from "@/components/site/kit";
import { CAPACITY_AS_ON, CAPACITY_SOURCE } from "@/lib/re-capacity";

export const metadata = {
  alternates: { canonical: "/green-power/methodology/" },
  title: "How we build the green power pages",
  description: "Sources, checks, what we leave out, how we are paid and how to report a correction.",
};

export default function MethodologyPage() {
  return (
    <PublicShell>
      <PageHero
        who={["managers", "developers"]}
        title="How we build these pages."
        intro="Where every number comes from, how we check it, what we leave out, and how we are paid."
      />
      <article className="mx-auto w-full max-w-3xl px-4 py-20 sm:px-6">
        <div className="space-y-12 text-[16px] leading-relaxed [&_h2]:border-b-2 [&_h2]:border-ink [&_h2]:pb-2 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-medium">
          <section>
            <h2>Sources</h2>
            <p className="mt-2">Only government and regulator documents: MNRE, CEA, CTUIL, the central and state electricity regulatory commissions, and DISCOM tariff circulars. Every figure shows its source and the date the source gives (&ldquo;as on&rdquo;). News reports are used to find documents, never as the figure itself.</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
              <li>State capacity: <a href={CAPACITY_SOURCE.url} className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">{CAPACITY_SOURCE.label}</a>.</li>
              <li>Developer pipeline: CTUIL&rsquo;s list of RE connectivity still to be made effective (<a href="https://ctuil.in/connectivity-effective-list" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">ctuil.in</a>), read in full on 14 December 2026; exact duplicate rows removed, nothing else changed.</li>
              <li>Tariffs: each state regulator&rsquo;s FY 2026-27 tariff order, page by page (<Link href="/data/#downloads" className="text-primary hover:underline">Excel</Link>).</li>
            </ul>
          </section>
          <section>
            <h2>Checks</h2>
            <p className="mt-2">When we copy a table, we check that each row adds up to its own total and that each column adds up to the source&rsquo;s national total (for the {CAPACITY_AS_ON} capacity table, all of them do). If a figure can&rsquo;t be read clearly from the source, we leave it out rather than estimate it.</p>
          </section>
          <section>
            <h2>What we leave out</h2>
            <p className="mt-2">The developer pipeline names companies exactly as CTUIL publishes them, with capacity, technology, grid substation and CTUIL&rsquo;s expected connection date. CTUIL does not say whether a plant has a buyer, so neither do we: we never label a named project as for sale or distressed unless its owner tells us so in writing. CEA&rsquo;s under-construction and battery reports are not included yet; we add them once we can read the figures from the government&rsquo;s own files.</p>
          </section>
          <section>
            <h2>How we are paid</h2>
            <p className="mt-2">We are independent: we don&rsquo;t own plants or sell units. Traders and developers sign directly with you. Any fee they pay us is shown in your proposal. No one pays to appear on these pages.</p>
          </section>
          <section>
            <h2>Your details</h2>
            <p className="mt-2">The Excel downloads ask for your name, email (which you confirm), mobile, company and designation, so that we can follow up if we can help; we never sell or share these. What you send through a form is used only to reply to you and prepare your audit or proposal, as set out in our <Link href="/privacy" className="text-primary hover:underline">privacy notice</Link>. We don&rsquo;t share a buyer&rsquo;s or a seller&rsquo;s details with anyone without their consent.</p>
          </section>
          <section>
            <h2>Corrections</h2>
            <p className="mt-2">Found an error? Tell us through the <Link href="/contact" className="text-primary hover:underline">contact page</Link> with the source. We fix confirmed errors and note the change on the page.</p>
          </section>
        </div>
      </article>
    </PublicShell>
  );
}
