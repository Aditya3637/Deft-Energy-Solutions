import Link from "next/link";
import { Download } from "lucide-react";

import { TARIFFS, TARIFFS_CHECKED } from "@/lib/tariffs";
import { UPDATES } from "@/lib/updates";

const BASE = "https://deftpowersolutions.com";

function fmt(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

export const TRACKER_CHECKED = UPDATES.map((u) => u.checked).sort().at(-1)!;

/** The two open datasets, with a ready-to-paste citation for each. Free to reuse with credit. */
export function DataDownloads({ only }: { only?: "tracker" | "tariffs" }) {
  const sets = [
    {
      key: "tracker" as const,
      name: "Power Cost Tracker",
      href: "/data/power-cost-tracker.csv",
      what: `${UPDATES.length} dated entries: tariff orders, open access rules, policies and incentives, each with its source.`,
      cite: `Deft Power Solutions, "Power Cost Tracker", ${BASE}/updates/ (checked ${fmt(TRACKER_CHECKED)}).`,
    },
    {
      key: "tariffs" as const,
      name: "Business electricity tariffs 2026-27",
      href: "/data/business-electricity-tariffs-2026-27.csv",
      what: `${TARIFFS.length} rows for Haryana, Maharashtra and Uttar Pradesh: industrial, commercial, institutional and EV-charging categories by voltage, with fixed, energy and wheeling charges and the page of the order each comes from.`,
      cite: `Deft Power Solutions, "Business electricity tariffs 2026-27 (Haryana, Maharashtra, Uttar Pradesh)", ${BASE}/data/business-electricity-tariffs-2026-27.csv (checked ${fmt(TARIFFS_CHECKED)}).`,
    },
  ].filter((s) => !only || s.key === only);

  return (
    <div className="rounded-xl border bg-card p-6">
      <h2 className="font-semibold">Download the data</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Free to use, including in articles and reports. Please credit Deft Power Solutions and keep the checked date.
      </p>
      <div className="mt-4 space-y-5">
        {sets.map((s) => (
          <div key={s.key}>
            <Link href={s.href} prefetch={false} className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
              <Download className="h-4 w-4" /> {s.name} (CSV)
            </Link>
            <p className="mt-1 text-xs text-muted-foreground">{s.what}</p>
            <p className="mt-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">Cite this</p>
            <p className="mt-1 select-all rounded-md bg-muted px-3 py-2 font-mono text-xs leading-relaxed">{s.cite}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** schema.org Dataset markup, so search engines and AI assistants can find and credit the data. */
export function datasetJsonLd(kind: "tracker" | "tariffs") {
  const publisher = { "@type": "Organization", name: "Deft Power Solutions", url: BASE };
  if (kind === "tracker") {
    return {
      "@context": "https://schema.org",
      "@type": "Dataset",
      name: "Power Cost Tracker",
      description:
        "Dated, sourced entries on Indian tariff orders, open access rules, policies and incentives that change what businesses pay for electricity.",
      url: `${BASE}/updates/`,
      creator: publisher,
      publisher,
      dateModified: TRACKER_CHECKED,
      isAccessibleForFree: true,
      spatialCoverage: "India",
      distribution: [{ "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${BASE}/data/power-cost-tracker.csv` }],
    };
  }
  return {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Business electricity tariffs 2026-27: Haryana, Maharashtra and Uttar Pradesh",
    description:
      "FY 2026-27 industrial, commercial, institutional and EV-charging electricity tariffs for DHBVN/UHBVN (Haryana), MSEDCL (Maharashtra) and the UP DISCOMs, by category and supply voltage, from the state regulators' tariff orders.",
    url: `${BASE}/guides/`,
    creator: publisher,
    publisher,
    dateModified: TARIFFS_CHECKED,
    temporalCoverage: "2026-04-01/2027-03-31",
    isAccessibleForFree: true,
    spatialCoverage: ["Haryana, India", "Maharashtra, India", "Uttar Pradesh, India"],
    keywords: ["electricity tariff", "HT industrial tariff", "commercial electricity rate", "DHBVN", "UHBVN", "MSEDCL", "UPPCL"],
    distribution: [{ "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${BASE}/data/business-electricity-tariffs-2026-27.csv` }],
  };
}
