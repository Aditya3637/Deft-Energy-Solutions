import { api } from "@/lib/api";
import { PublicShell } from "@/components/layout/public-shell";
import { AnalyzeFlow } from "@/components/analyze/analyze-flow";

export const metadata = {
  alternates: { canonical: "/analyze/" },
  title: "Analyze a bill",
  description:
    "Send an electricity bill for a free audit, or open a sample audit for Haryana (DHBVN) or Maharashtra (MSEDCL).",
};

export default async function AnalyzePage() {
  const sampleFields = await api.bills.sample();
  return (
    <PublicShell>
      <AnalyzeFlow sampleFields={sampleFields} />
    </PublicShell>
  );
}
