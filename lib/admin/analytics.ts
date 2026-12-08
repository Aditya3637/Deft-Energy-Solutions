/**
 * Reads Vercel Web Analytics for this project. Server-only.
 *   VERCEL_ANALYTICS_TOKEN  a Vercel access token (Vercel env var, never in the repo)
 * Vercel's analytics is cookieless: it gives counts by dimension, not individual people.
 */

const PROJECT = "prj_MhIa5o6AOYlGewtrQ0LUfKKFg3Fo";
const TEAM = "team_x1W8345R9lA5wPJPxwEheI0X";
export const ANALYTICS_START = "2026-12-02";

export type Row = { key: string; visitors: number; pageviews: number };
export type Dimension =
  | "day" | "requestPath" | "referrerHostname" | "utmSource" | "utmCampaign" | "utmMedium"
  | "country" | "deviceType" | "osName" | "browserName";

export function range(days: string | undefined) {
  const until = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  // Vercel's Hobby plan only serves the latest 31 days.
  const n = Math.min(Math.max(Number(days) || 7, 1), 30);
  const since = new Date(Date.now() - n * 86400000).toISOString().slice(0, 10);
  return { since: since < ANALYTICS_START ? ANALYTICS_START : since, until };
}

async function call(path: string, since: string, until: string, extra = "") {
  const token = process.env.VERCEL_ANALYTICS_TOKEN;
  if (!token) throw new Error("VERCEL_ANALYTICS_TOKEN is not set");
  const base = process.env.VERCEL_API_BASE || "https://api.vercel.com"; // override only for local testing
  const url = `${base}/v1/query/web-analytics/visits/${path}?projectId=${PROJECT}&teamId=${TEAM}&since=${since}T00:00:00Z&until=${until}T00:00:00Z${extra}`;
  const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
  if (!res.ok) throw new Error(`Vercel analytics ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return (await res.json()).data;
}

export async function totals(since: string, until: string) {
  const d = await call("count", since, until);
  return { visitors: Number(d.visitors ?? 0), pageviews: Number(d.pageviews ?? 0) };
}

export async function breakdown(by: Dimension, since: string, until: string, limit = 25): Promise<Row[]> {
  const data: Record<string, unknown>[] = await call("aggregate", since, until, `&by=${by}&limit=${Math.min(limit, 100)}`);
  return (Array.isArray(data) ? data : []).map((r) => ({
    key: String(by === "day" ? String(r.timestamp ?? "").slice(0, 10) : (r[by] ?? "")),
    visitors: Number(r.visitors ?? 0),
    pageviews: Number(r.pageviews ?? 0),
  }));
}
