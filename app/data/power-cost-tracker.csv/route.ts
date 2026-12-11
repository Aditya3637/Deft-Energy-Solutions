/** Download: the Power Cost Tracker, every entry with its source and checked date. */
import { csvResponse, toCsv } from "@/lib/csv";
import { UPDATES } from "@/lib/updates";

export const dynamic = "force-static";

const BASE = "https://deftpowersolutions.com";

export function GET() {
  const header = ["date", "state", "kind", "title", "what_changed", "who_it_affects", "what_to_do", "source", "source_url", "checked", "entry_url", "guide_url"];
  const rows = UPDATES.map((u) => [
    u.date, u.state, u.kind, u.title, u.whatChanged, u.whoItAffects, u.whatToDo,
    u.source.label, u.source.url, u.checked,
    `${BASE}/updates/${u.date.slice(0, 7)}/#${u.id}`,
    u.guideSlug ? `${BASE}/guides/${u.guideSlug}/` : "",
  ]);
  return csvResponse(toCsv(header, rows), "deft-power-cost-tracker.csv");
}
