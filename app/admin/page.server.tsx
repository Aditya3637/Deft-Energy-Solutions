/**
 * Admin portal: website visitors from Vercel Web Analytics, behind a password.
 * Vercel-only (see pageExtensions in next.config.mjs); never indexed.
 */
import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { login, logout } from "@/lib/admin/actions";
import { ANALYTICS_START, breakdown, range, totals, type Dimension, type Row } from "@/lib/admin/analytics";
import { isSignedIn } from "@/lib/admin/auth";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

const PERIODS = [
  { key: "1", label: "Today" },
  { key: "7", label: "7 days" },
  { key: "30", label: "30 days" },
];

const COUNTRY = new Intl.DisplayNames(["en"], { type: "region" });

const PANELS: { by: Dimension; title: string; empty: string; label?: (k: string) => string }[] = [
  { by: "requestPath", title: "Pages", empty: "No page views" },
  { by: "referrerHostname", title: "Referring sites", empty: "No referrers", label: (k) => k || "Direct / none (typed, bookmark, app)" },
  { by: "country", title: "Countries", empty: "No data", label: (k) => { try { return k ? `${COUNTRY.of(k)} (${k})` : "Unknown"; } catch { return k || "Unknown"; } } },
  { by: "deviceType", title: "Devices", empty: "No data", label: (k) => k || "Unknown" },
  { by: "osName", title: "Operating systems", empty: "No data", label: (k) => k || "Unknown" },
  { by: "browserName", title: "Browsers", empty: "No data", label: (k) => k || "Unknown" },
];

function Login({ error }: { error: boolean }) {
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-4">
      <h1 className="text-2xl font-semibold tracking-tight">Deft Power admin</h1>
      <p className="mt-1 text-sm text-muted-foreground">Sign in to see website visitors.</p>
      <form action={login} className="mt-6 space-y-3">
        <Input type="password" name="password" placeholder="Password" autoComplete="current-password" required autoFocus aria-invalid={error || undefined} />
        {error ? <p className="text-sm text-destructive">That password didn&apos;t work.</p> : null}
        <Button type="submit" className="w-full">Sign in</Button>
      </form>
    </main>
  );
}

function Table({ rows, label, empty }: { rows: Row[]; label?: (k: string) => string; empty: string }) {
  const max = Math.max(1, ...rows.map((r) => r.visitors));
  if (!rows.length || rows.every((r) => r.visitors === 0 && r.pageviews === 0))
    return <p className="py-3 text-sm text-muted-foreground">{empty}</p>;
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">
          <th className="py-1 font-medium">Name</th>
          <th className="w-20 py-1 text-right font-medium">Visitors</th>
          <th className="w-20 py-1 text-right font-medium">Views</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.key} className="border-t">
            <td className="relative py-1.5 pr-2">
              <span className="absolute inset-y-1 left-0 rounded bg-primary/10" style={{ width: `${(r.visitors / max) * 100}%` }} />
              <span className="relative break-all">{label ? label(r.key) : r.key || "(none)"}</span>
            </td>
            <td className="py-1.5 text-right tabular-nums">{r.visitors}</td>
            <td className="py-1.5 text-right tabular-nums">{r.pageviews}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ days?: string; error?: string }> }) {
  const sp = await searchParams;
  if (!(await isSignedIn())) return <Login error={sp.error === "1"} />;

  const period = PERIODS.some((p) => p.key === sp.days) ? sp.days! : "7";
  const { since, until } = range(period === "1" ? "0" : period);
  const effectiveSince = period === "1" ? new Date().toISOString().slice(0, 10) : since;

  let error = "";
  let total = { visitors: 0, pageviews: 0 };
  let days: Row[] = [];
  let panels: (Row[] | null)[] = [];
  try {
    [total, days] = await Promise.all([totals(effectiveSince, until), breakdown("day", effectiveSince, until, 100)]);
  } catch (e) {
    error = e instanceof Error ? e.message : String(e);
  }
  // Each table loads on its own, so one failing breakdown doesn't blank the page.
  panels = (await Promise.allSettled(PANELS.map((p) => breakdown(p.by, effectiveSince, until)))).map((r) =>
    r.status === "fulfilled" ? r.value : null,
  );
  const dayMax = Math.max(1, ...days.map((d) => d.visitors));
  const fromSearch = (panels[1] ?? [])
    .filter((r) => /google|bing|duckduckgo|yahoo|chatgpt|openai|perplexity|claude|copilot|gemini/i.test(r.key))
    .reduce((s, r) => s + r.visitors, 0);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Website visitors</h1>
          <p className="text-sm text-muted-foreground">deftpowersolutions.com · Vercel Web Analytics (on since {ANALYTICS_START}) · days in UTC · Vercel&apos;s free plan keeps the last 30 days</p>
        </div>
        <form action={logout}><Button variant="outline" size="sm">Sign out</Button></form>
      </div>

      <nav className="mt-5 flex flex-wrap gap-2">
        {PERIODS.map((p) => (
          <Link key={p.key} href={`/admin/?days=${p.key}`}
            className={`rounded-full border px-3 py-1 text-sm ${p.key === period ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted"}`}>
            {p.label}
          </Link>
        ))}
      </nav>

      {error ? (
        <p className="mt-6 rounded-lg border border-destructive/40 bg-destructive/5 p-4 text-sm">Couldn&apos;t load analytics: {error}</p>
      ) : (
        <>
          <section className="mt-6 grid gap-4 sm:grid-cols-4">
            {[
              ["Visitors", total.visitors],
              ["Page views", total.pageviews],
              ["Views per visitor", total.visitors ? (total.pageviews / total.visitors).toFixed(1) : "–"],
              ["From search & AI", fromSearch],
            ].map(([k, v]) => (
              <div key={String(k)} className="rounded-xl border bg-card p-4">
                <div className="text-xs uppercase tracking-wide text-muted-foreground">{k}</div>
                <div className="mt-1 text-3xl font-semibold tabular-nums">{v}</div>
              </div>
            ))}
          </section>

          <section className="mt-6 rounded-xl border bg-card p-4">
            <h2 className="font-semibold">Visitors by day</h2>
            <div className="mt-4 flex h-40 items-end gap-1">
              {days.map((d) => (
                <div key={d.key} className="flex h-full flex-1 flex-col justify-end" title={`${d.key}: ${d.visitors} visitors, ${d.pageviews} views`}>
                  <div className="rounded-t bg-primary" style={{ height: `${(d.visitors / dayMax) * 100}%`, minHeight: d.visitors ? 4 : 1 }} />
                </div>
              ))}
            </div>
            <div className="mt-1 flex justify-between text-xs text-muted-foreground">
              <span>{days[0]?.key}</span><span>{days[days.length - 1]?.key}</span>
            </div>
          </section>

          <section className="mt-6 grid gap-4 md:grid-cols-2">
            {PANELS.map((p, i) => (
              <div key={p.by} className="rounded-xl border bg-card p-4">
                <h2 className="mb-2 font-semibold">{p.title}</h2>
                {panels[i] ? <Table rows={panels[i]!} label={p.label} empty={p.empty} /> : <p className="py-3 text-sm text-muted-foreground">Couldn&apos;t load this table.</p>}
              </div>
            ))}
          </section>

          <p className="mt-6 text-xs text-muted-foreground">
            Vercel&apos;s analytics is cookieless, so it shows counts, not named people or companies. Visitors from LinkedIn
            show as linkedin.com or lnkd.in under Referring sites. Per-post campaign tags need Vercel&apos;s paid Web
            Analytics Plus add-on. Visits to this admin page are not counted.
          </p>
        </>
      )}
    </main>
  );
}
