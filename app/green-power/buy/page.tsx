import Link from "next/link";

import { PublicShell } from "@/components/layout/public-shell";
import { Figure } from "@/components/marketing/figure";
import { Band, BandHead, PageHero, btn } from "@/components/site/kit";
import { ClosingCta } from "@/components/site/closing-cta";
import { BillEstimator } from "@/components/green-power/bill-estimator";

export const metadata = {
  alternates: { canonical: "/green-power/buy/" },
  title: "Buy green power for your business: start with your bill",
  description:
    "Check what your DISCOM tariff says you should pay (Haryana, Tamil Nadu, Maharashtra, Uttar Pradesh, FY 2026-27), then send your bill for a free audit and an open access or group captive comparison.",
};

export default function BuyGreenPowerPage() {
  return (
    <PublicShell>
      <PageHero
        who={["owners", "managers"]}
        title="Buying green power starts with your bill."
        intro="Whether open access, group captive or a solar PPA saves you money depends on what you pay the DISCOM today. Check your tariff here, then send us one bill."
        actions={<>
          <a href="#estimator" className={btn.light}>Check my tariff</a>
          <Link href="/ppa/" className={btn.ghostDark}>How a PPA deal works</Link>
        </>}
        visual={<Figure name="wind" dark className="duotone duotone-soft aspect-[4/3] rounded-md" sizes="(min-width: 1024px) 45vw, 100vw" />}
      />
      <Band id="estimator" tone="white">
        <BandHead who="managers" title="What your DISCOM should charge." intro="Pick your state, category and voltage. Rates come from the FY 2026-27 tariff orders." />
        <div className="mt-12"><BillEstimator /></div>
        <p className="mt-10 max-w-3xl text-sm text-muted-foreground">
          We are independent: we don&rsquo;t own plants or sell units. Traders and developers sign directly with you. Any fee they pay us is shown in your proposal.
        </p>
      </Band>
      <ClosingCta who={["owners", "managers"]} />
    </PublicShell>
  );
}
