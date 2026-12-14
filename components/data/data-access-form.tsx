"use client";

import * as React from "react";
import { CheckCircle2, MailCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useDataAccess } from "@/components/data/use-data-access";

const STATES = [
  "Haryana", "Delhi", "Uttar Pradesh", "Rajasthan", "Punjab", "Maharashtra", "Gujarat",
  "Karnataka", "Tamil Nadu", "Telangana", "Andhra Pradesh", "Madhya Pradesh", "Other",
];
const WANTS = [
  "Cut my electricity bill",
  "Buy green power / sign a PPA",
  "Sell power from my plant",
  "Market research",
];
const selectClass =
  "h-10 w-full rounded-md border border-input bg-white px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** Name, email (confirmed by link), phone, company, designation → unlocks every Excel download. */
export function DataAccessForm({ datasets }: { datasets: { slug: string; title: string }[] }) {
  const hasAccess = useDataAccess();
  const [status, setStatus] = React.useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [want, setWant] = React.useState<string | null>(null);
  const [notice, setNotice] = React.useState<string | null>(null);

  React.useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const w = q.get("want");
    if (w) setWant(w);
    const a = q.get("access");
    if (a === "expired") setNotice("That confirmation link has expired or was cut short. Fill the form again and we'll send a fresh one.");
    if (a === "needed") setNotice("The Excel files unlock once you confirm your email. It takes a minute.");
    const on = (e: Event) => setWant((e as CustomEvent<string>).detail);
    window.addEventListener("dps-want", on);
    return () => window.removeEventListener("dps-want", on);
  }, []);

  if (hasAccess) {
    return (
      <div className="rounded-md border border-primary/30 bg-primary/5 p-6">
        <p className="flex items-center gap-2 font-medium"><CheckCircle2 className="h-5 w-5 text-primary" /> Your email is confirmed. Every download on this page is unlocked.</p>
        <p className="mt-2 text-sm text-muted-foreground">Questions about a plant, a tariff or a deal? WhatsApp us; a person answers.</p>
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = Object.fromEntries(f.entries()) as Record<string, string | boolean>;
    body.consent = f.get("consent") === "on";
    body.src = new URLSearchParams(window.location.search).get("src") ?? want ?? "data-page";
    setEmail(String(body.email ?? ""));
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/data-access/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const j = await res.json().catch(() => ({}));
      if (res.ok) setStatus("sent");
      else {
        setError(j.error ?? "That didn't go through. Please try again.");
        setStatus("error");
      }
    } catch {
      setError("That didn't go through. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-md border border-ink/15 bg-white p-6" role="status">
        <p className="flex items-center gap-2 text-lg font-semibold"><MailCheck className="h-5 w-5 text-primary" /> Check your inbox</p>
        <p className="mt-2 text-sm text-muted-foreground">
          We&rsquo;ve sent a confirmation link to <span className="font-medium text-foreground">{email}</span>. Click it and every
          Excel file on this page unlocks in this browser. It comes from noreply@deftai.in; if you can&rsquo;t see it in two minutes, check spam or promotions.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-3 text-sm font-medium text-primary hover:underline">
          Wrong email? Send it again
        </button>
      </div>
    );
  }

  const wanted = datasets.find((d) => d.slug === want);
  return (
    <form onSubmit={onSubmit} className="rounded-md border border-ink/15 bg-white p-6" noValidate={false}>
      {notice && <p className="mb-4 rounded-md bg-meter/15 px-3 py-2 text-sm">{notice}</p>}
      {wanted && <p className="mb-4 text-sm">You asked for: <span className="font-medium">{wanted.title}</span>. One form unlocks all four files.</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="da-name">Full name</Label>
          <Input id="da-name" name="name" required autoComplete="name" minLength={2} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="da-email">Work email</Label>
          <Input id="da-email" name="email" type="email" required autoComplete="email" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="da-phone">Mobile</Label>
          <Input id="da-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="10-digit mobile" pattern="[0-9+ \-]{10,16}" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="da-company">Company</Label>
          <Input id="da-company" name="company" required autoComplete="organization" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="da-designation">Designation</Label>
          <Input id="da-designation" name="designation" required autoComplete="organization-title" placeholder="e.g. Head of Energy, CFO, Plant Head" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="da-state">State</Label>
          <select id="da-state" name="state" className={selectClass} defaultValue="">
            <option value="">Select</option>
            {STATES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="da-wants">What are you working on?</Label>
          <select id="da-wants" name="wants" className={selectClass} defaultValue="">
            <option value="">Select</option>
            {WANTS.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>
      {/* Honeypot for bots; hidden from people and screen readers. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <label className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
        <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 accent-[hsl(var(--primary))]" />
        <span>
          Deft Power Solutions may call, WhatsApp or email me about electricity costs and power deals. I can opt out any time
          (<a href="/privacy/" className="underline">privacy</a>).
        </span>
      </label>
      <Button type="submit" size="lg" className="mt-5 w-full sm:w-auto" disabled={status === "sending"}>
        {status === "sending" ? "Sending link…" : "Email me the confirmation link"}
      </Button>
      {status === "error" && <p className="mt-3 text-sm text-destructive" role="alert">{error}</p>}
    </form>
  );
}
