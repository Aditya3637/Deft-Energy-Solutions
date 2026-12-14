"use client";

import * as React from "react";

import { PublicShell } from "@/components/layout/public-shell";

/** Landing page for the emailed link: hands the token to the verify route, which sets the cookie and returns to /data/. */
export default function DataAccessPage() {
  React.useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("t") ?? "";
    window.location.replace(`/api/data-access/verify/?t=${encodeURIComponent(t)}`);
  }, []);
  return (
    <PublicShell>
      <section className="mx-auto w-full max-w-xl px-4 py-24 text-center sm:px-6">
        <h1 className="text-2xl font-semibold">Confirming your email…</h1>
        <p className="mt-3 text-muted-foreground">One moment; the downloads open next.</p>
      </section>
    </PublicShell>
  );
}
