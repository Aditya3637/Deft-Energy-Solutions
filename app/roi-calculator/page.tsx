import { PublicShell } from "@/components/layout/public-shell";
import { PageHero } from "@/components/site/kit";
import { RoiCalculator } from "@/components/app/roi-calculator";

export const metadata = {
  alternates: { canonical: "/roi-calculator/" },
  title: "ROI calculator",
  description: "Estimate payback, IRR and NPV for any energy-efficiency measure — free, no signup.",
};

export default function PublicRoiPage() {
  return (
    <PublicShell>
      <PageHero
        who={["owners", "managers"]}
        title="Will it pay back? Work it out in a minute."
        intro="See the payback, IRR and NPV of any efficiency measure. Prefill a recommended retrofit, or enter your own numbers. No signup needed."
      />
      <section className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6">
        <RoiCalculator />
      </section>
    </PublicShell>
  );
}
