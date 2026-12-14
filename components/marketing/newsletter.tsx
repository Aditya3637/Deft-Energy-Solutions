"use client";

import * as React from "react";
import { CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { subscribeNewsletter } from "@/lib/contact";

/** "Power Cost Brief": one email a month on rule and tariff changes. */
export function Newsletter({ source }: { source: string }) {
  const [status, setStatus] = React.useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "").trim();
    setStatus("sending");
    setStatus((await subscribeNewsletter(email, source)) ? "sent" : "error");
  }

  return (
    <div className="rounded-md border border-ink/15 bg-white p-6">
      <h2 className="text-lg font-semibold">The Power Cost Brief</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        One email a month: tariff orders, open access rules and policy changes that move your power
        bill, explained in plain English. No spam.
      </p>
      {status === "sent" ? (
        <p className="mt-4 flex items-center gap-2 text-sm font-medium">
          <CheckCircle2 className="h-4 w-4 text-primary" /> You&rsquo;re subscribed.
        </p>
      ) : (
        <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-2 sm:flex-row">
          <label htmlFor={`nl-${source}`} className="sr-only">Work email</label>
          <Input id={`nl-${source}`} name="email" type="email" required placeholder="Work email" autoComplete="email" />
          <Button type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Subscribing…" : "Subscribe"}
          </Button>
        </form>
      )}
      {status === "error" && (
        <p className="mt-2 text-sm text-destructive" role="alert">That didn&rsquo;t go through. Please try again.</p>
      )}
    </div>
  );
}
