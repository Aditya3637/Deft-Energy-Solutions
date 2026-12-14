"use client";

import { Download, Lock } from "lucide-react";

import { useDataAccess } from "@/components/data/use-data-access";

/** Unlocked: a direct Excel download. Locked: jumps to the access form and remembers which file was wanted. */
export function DownloadButton({ slug, label = "Excel", tone = "light" }: { slug: string; label?: string; tone?: "light" | "dark" }) {
  const ok = useDataAccess();
  const base =
    "inline-flex items-center gap-2 whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  const cls =
    tone === "dark"
      ? `${base} bg-background text-ink hover:bg-background/90`
      : `${base} bg-ink text-background hover:bg-ink/90`;
  if (ok) {
    return (
      <a href={`/api/data-file/${slug}/`} className={cls}>
        <Download className="h-4 w-4" /> Download {label}
      </a>
    );
  }
  return (
    <a
      href={`/data/?want=${slug}#get-access`}
      className={cls}
      onClick={(e) => {
        // Already on /data/: stay on the page and scroll to the form.
        if (window.location.pathname.startsWith("/data")) {
          e.preventDefault();
          window.dispatchEvent(new CustomEvent("dps-want", { detail: slug }));
          document.getElementById("get-access")?.scrollIntoView({ behavior: "smooth" });
        }
      }}
    >
      <Lock className="h-3.5 w-3.5" /> Unlock {label}
    </a>
  );
}
