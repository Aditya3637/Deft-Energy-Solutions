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
}: {
  source: string;
  note?: string;
  submitLabel?: string;
  /** Replaces the post-submit bill prompt, for forms that aren't about a bill. */
  sentText?: string;
  /** Hide the monthly-bill question (seller forms). */
  hideBill?: boolean;
}) {
  const [status, setStatus] = React.useState<"idle" | "sending" | "sent" | "error">("idle");
  // ?src=<channel> on the page URL tags the lead (outreach, guide, tracker), so we can count leads per channel.
  const [src, setSrc] = React.useState<string | null>(null);
  React.useEffect(() => {
    const v = new URLSearchParams(window.location.search).get("src");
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
      note,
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
        <div className="space-y-1.5">
          <Label htmlFor="lead-name">Your name</Label>
          <Input id="lead-name" name="name" required autoComplete="name" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="lead-company">Company</Label>
          <Input id="lead-company" name="company" required autoComplete="organization" />
        </div>
        <div className="space-y-1.5">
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
        <div className="space-y-1.5">
          <Label htmlFor="lead-email">Email (optional)</Label>
          <Input id="lead-email" name="email" type="email" autoComplete="email" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="lead-state">State</Label>
          <select id="lead-state" name="state" className={selectClass} defaultValue="">
            <option value="">Select</option>
            {STATES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        {!hideBill && <div className="space-y-1.5">
          <Label htmlFor="lead-bill">Monthly electricity bill</Label>
          <select id="lead-bill" name="bill" className={selectClass} defaultValue="">
            <option value="">Select</option>
            {BILL_BANDS.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>}
      </div>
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
        We use these details only to contact you about your bill. No spam, no sharing.
      </p>
    </form>
  );
}
