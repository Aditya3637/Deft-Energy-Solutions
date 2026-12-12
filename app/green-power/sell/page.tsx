import { PublicShell } from "@/components/layout/public-shell";
import { LeadForm } from "@/components/lead/lead-form";

export const metadata = {
  alternates: { canonical: "/green-power/sell/" },
  title: "For developers and plant owners with power to sell",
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
          <ul className="mt-6 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            <li>Technology, MW and the state the plant is in</li>
            <li>Connected to the inter-state (ISTS) or state grid</li>
            <li>Operating, or expected start date</li>
            <li>The deal types you can offer: group captive, third-party open access, other</li>
          </ul>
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
