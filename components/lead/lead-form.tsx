"use client";

import * as React from "react";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CONTACT, WHATSAPP_BILL_TEXT, submitLead, whatsappLink } from "@/lib/contact";

const STATES = [
  "Haryana", "Delhi", "Uttar Pradesh", "Rajasthan", "Punjab", "Maharashtra", "Gujarat",
  "Karnataka", "Tamil Nadu", "Telangana", "Andhra Pradesh", "Madhya Pradesh", "Other",
];

const BILL_BANDS = ["Under ₹2 lakh", "₹2–10 lakh", "₹10–50 lakh", "Over ₹50 lakh"];

const selectClass =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/**
 * The one human funnel: name, company, phone (+ optional details) → founder
 * inbox and WhatsApp. After sending, the bill itself goes over WhatsApp, which
 * is how most plant owners already share documents.
 */
export function LeadForm({
  source,
  note,
  submitLabel = "Get my free bill audit",
  sentText,
  hideBill = false,
  variant = "full",
}: {
  source: string;
  note?: string;
  submitLabel?: string;
  /** Replaces the post-submit bill prompt, for forms that aren't about a bill. */
  sentText?: string;
  /** Hide the monthly-bill question (seller forms). */
  hideBill?: boolean;
  /** short: phone + state only, the rest optional. seller: adds plant details. */
  variant?: "full" | "short" | "seller";
}) {
  const short = variant === "short";
  const seller = variant === "seller";
  const [status, setStatus] = React.useState<"idle" | "sending" | "sent" | "error">("idle");
  // ?src=<channel> on the page URL tags the lead (outreach, guide, tracker), so we can count leads per channel.
  const [src, setSrc] = React.useState<string | null>(null);
  React.useEffect(() => {
    // Fall back to the src the visitor first landed with this visit (components/site/lead-ref.tsx).
    let v = new URLSearchParams(window.location.search).get("src");
    if (!v) {
      try {
        v = sessionStorage.getItem("deft_src");
      } catch {}
    }
    if (v) setSrc(v.replace(/[^a-z0-9-]/gi, "").slice(0, 60));
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    setStatus("sending");
    const ok = await submitLead({
      name: get("name"),
      company: get("company"),
      phone: get("phone"),
      email: get("email") || undefined,
      state: get("state") || undefined,
      monthlyBill: get("bill") || undefined,
      source: src ? `${source} (src=${src})` : source,
      note: seller
        ? [
            note,
            `Technology: ${get("tech") || "-"}`,
            `MW available: ${get("mw") || "-"}`,
            `Grid: ${get("grid") || "-"}`,
            `Status: ${get("cod_status") || "-"}${get("cod") ? ` (start ${get("cod")})` : ""}`,
            `Deal types: ${f.getAll("deals").map(String).join(", ") || "-"}`,
          ].filter(Boolean).join(" | ")
        : note,
    });
    setStatus(ok ? "sent" : "error");
  }

  if (status === "sent" && sentText) {
    return (
      <div className="flex items-center gap-2 rounded-md border border-ink/15 border-primary/30 bg-primary/5 p-6 font-semibold">
        <CheckCircle2 className="h-5 w-5 text-primary" /> {sentText}
      </div>
    );
  }
  if (status === "sent") {
    return (
      <div className="space-y-4 rounded-md border border-ink/15 border-primary/30 bg-primary/5 p-6">
        <div className="flex items-center gap-2 font-semibold">
          <CheckCircle2 className="h-5 w-5 text-primary" /> Got it. We&rsquo;ll call you within one working day.
        </div>
        <p className="text-sm text-muted-foreground">
          Send your latest bill on WhatsApp now and your free audit starts today.
        </p>
        <Button asChild>
          <a href={whatsappLink(WHATSAPP_BILL_TEXT)} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="h-4 w-4" /> Send my bill on WhatsApp
          </a>
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className={"space-y-1.5 " + (short ? "order-2" : "")}>
          <Label htmlFor="lead-name">Your name{short && " (optional)"}</Label>
          <Input id="lead-name" name="name" required={!short} autoComplete="name" />
        </div>
        <div className={"space-y-1.5 " + (short ? "order-2" : "")}>
          <Label htmlFor="lead-company">Company{short && " (optional)"}</Label>
          <Input id="lead-company" name="company" required={!short} autoComplete="organization" />
        </div>
        <div className={"space-y-1.5 " + (short ? "order-1" : "")}>
          <Label htmlFor="lead-phone">Phone / WhatsApp</Label>
          <Input
            id="lead-phone"
            name="phone"
            type="tel"
            required
            inputMode="tel"
            pattern="[0-9+ ()-]{10,16}"
            autoComplete="tel"
          />
        </div>
        <div className={"space-y-1.5 " + (short ? "order-2" : "")}>
          <Label htmlFor="lead-email">Email (optional)</Label>
          <Input id="lead-email" name="email" type="email" autoComplete="email" />
        </div>
        <div className={"space-y-1.5 " + (short ? "order-1" : "")}>
          <Label htmlFor="lead-state">{seller ? "State the plant is in" : "State"}</Label>
          <select id="lead-state" name="state" className={selectClass} defaultValue="" required={short || seller}>
            <option value="">Select</option>
            {STATES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        {!hideBill && <div className={"space-y-1.5 " + (short ? "order-2" : "")}>
          <Label htmlFor="lead-bill">Monthly electricity bill{short && " (optional)"}</Label>
          <select id="lead-bill" name="bill" className={selectClass} defaultValue="">
            <option value="">Select</option>
            {BILL_BANDS.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>}
      </div>
      {seller && (
        <fieldset className="grid gap-4 border-t border-ink/10 pt-4 sm:grid-cols-2">
          <legend className="sr-only">Plant details</legend>
          <div className="space-y-1.5">
            <Label htmlFor="lead-tech">Technology</Label>
            <select id="lead-tech" name="tech" className={selectClass} defaultValue="" required>
              <option value="">Select</option>
              {["Solar", "Wind", "Wind-solar hybrid", "Storage (BESS)", "Solar + storage", "Other"].map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="lead-mw">MW free to contract</Label>
            <Input id="lead-mw" name="mw" type="number" min="0" step="0.1" inputMode="decimal" required />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="lead-grid">Connected to</Label>
            <select id="lead-grid" name="grid" className={selectClass} defaultValue="" required>
              <option value="">Select</option>
              <option>Inter-state grid (ISTS)</option>
              <option>State grid (intra-state)</option>
              <option>Not decided yet</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="lead-status">Where it stands</Label>
            <select id="lead-status" name="cod_status" className={selectClass} defaultValue="" required>
              <option value="">Select</option>
              <option>Operating</option>
              <option>Under construction</option>
              <option>Connectivity granted, not started</option>
              <option>Early development</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="lead-cod">Start date, if not operating (optional)</Label>
            <Input id="lead-cod" name="cod" type="month" />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <span className="text-sm font-medium">Deal types you can offer</span>
            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-sm">
              {["Group captive", "Third-party open access PPA", "Through a licensed trader", "Other"].map((d) => (
                <label key={d} className="inline-flex items-center gap-2">
                  <input type="checkbox" name="deals" value={d} className="h-4 w-4 accent-[hsl(var(--primary))]" /> {d}
                </label>
              ))}
            </div>
          </div>
        </fieldset>
      )}
      {status === "error" && (
        <p className="text-sm text-destructive" role="alert">
          That didn&rsquo;t go through. Please WhatsApp or call us on {CONTACT.phoneDisplay}.
        </p>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : submitLabel}
        </Button>
        <Button variant="outline" asChild>
          <a href={whatsappLink(WHATSAPP_BILL_TEXT)} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="h-4 w-4" /> WhatsApp us
          </a>
        </Button>
        <a href={`tel:${CONTACT.phoneE164}`} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <Phone className="h-4 w-4" /> {CONTACT.phoneDisplay}
        </a>
      </div>
      <p className="text-xs text-muted-foreground">
        We use these details only to contact you about {seller ? "your project" : "your bill"}. No spam, no sharing.
      </p>
    </form>
  );
}
