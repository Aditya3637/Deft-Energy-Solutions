import Link from "next/link";
import { Check } from "lucide-react";

import { PublicShell } from "@/components/layout/public-shell";
import { LeadForm } from "@/components/lead/lead-form";

export const metadata = {
  alternates: { canonical: "/green-power/sell/" },
  title: "For generators: find business buyers for your solar, wind or storage capacity",
  description: "Developers, IPPs and plant owners with uncontracted solar, wind, hybrid or storage capacity: tell us what you have.",
};

export default function SellGreenPowerPage() {
  return (
    <PublicShell>
      <section className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="text-sm font-medium text-primary">Green power</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Have power to sell?</h1>
          <p className="mt-3 text-muted-foreground">
            We work with businesses that want cheaper, cleaner power, mostly HT industrial and commercial sites. If you
            develop or own solar, wind, hybrid or storage capacity that isn&rsquo;t fully contracted, tell us the basics.
          </p>
          <h2 className="mt-8 font-semibold">What you get</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {[
              "Business buyers whose bills, load and tariff we have already read",
              "A landed-cost case for each buyer, built on the regulator's own charges",
              "Group captive structuring: the 26% ownership and 51% consumption tests, buyer by buyer",
              "Help with the buyer's open access application and approvals",
            ].map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{t}</li>)}
          </ul>
          <h2 className="mt-8 font-semibold">What to send</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            <li>Technology, MW free and the state the plant is in</li>
            <li>Connected to the inter-state (ISTS) or state grid</li>
            <li>Operating, or expected start date</li>
            <li>The deal types you can offer: group captive, third-party open access, other</li>
          </ul>
          <p className="mt-6 text-sm"><Link href="/ppa/" className="font-medium text-primary hover:underline">How a PPA deal works →</Link></p>
          <p className="mt-6 text-sm text-muted-foreground">
            We don&rsquo;t publish anything about your project. Businesses sign directly with you. Any fee you pay us is
            agreed in writing first and shown to the buyer in their proposal.
          </p>
        </div>
        <div className="rounded-xl border bg-card p-6">
          <LeadForm
            source="gp-sell: Green power, sell page"
            note="Seller enquiry: plant details to follow by phone or email."
            submitLabel="Send"
            hideBill
            sentText="Thanks. We'll be in touch within two working days."
          />
        </div>
      </section>
    </PublicShell>
  );
}
