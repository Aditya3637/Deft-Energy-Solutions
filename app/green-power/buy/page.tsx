import { PublicShell } from "@/components/layout/public-shell";
import { BillEstimator } from "@/components/green-power/bill-estimator";

export const metadata = {
  alternates: { canonical: "/green-power/buy/" },
  title: "Buy green power for your business: start with your bill",
  description:
    "Check what your DISCOM tariff says you should pay (Haryana, Maharashtra, Uttar Pradesh, FY 2026-27), then send your bill for a free audit and an open access or group captive comparison.",
};

export default function BuyGreenPowerPage() {
  return (
    <PublicShell>
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-sm font-medium text-primary">Green power</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Buying green power starts with your bill</h1>
        <p className="mt-3 max-w-3xl text-muted-foreground">
          Whether open access, group captive or a solar PPA saves you money depends on what you pay the DISCOM today.
          Check your tariff here, then send us one bill.
        </p>
        <div className="mt-10"><BillEstimator /></div>
        <p className="mt-10 max-w-3xl text-sm text-muted-foreground">
          We are independent: we don&rsquo;t own plants or sell units. Traders and developers sign directly with you. Any fee they pay us is shown in your proposal.
        </p>
      </section>
    </PublicShell>
  );
}
