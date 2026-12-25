"use client";

import { useEffect } from "react";

/**
 * Tells us where a WhatsApp lead came from. Every "WhatsApp your bill" link is
 * plain wa.me with a fixed message, rendered on the server, so on click we add
 * a short tag to the message: the ?src= the visitor first landed with (kept for
 * the visit in sessionStorage) and the page they tapped it on. The visitor sees
 * the tag in WhatsApp before sending.
 *
 * Also: opening any page with ?me=1 marks this browser as ours, so Vercel
 * Analytics skips it (see site-analytics.tsx); ?me=0 undoes it.
 */
export function LeadRef() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    try {
      const src = params.get("src");
      if (src && !sessionStorage.getItem("deft_src")) sessionStorage.setItem("deft_src", src.slice(0, 60));
      const me = params.get("me");
      if (me === "1") localStorage.setItem("deft_self", "1");
      if (me === "0") localStorage.removeItem("deft_self");
    } catch {
      /* storage blocked: no tag, nothing breaks */
    }

    function onClick(e: MouseEvent) {
      const a = (e.target as Element | null)?.closest?.("a[href^='https://wa.me/']") as HTMLAnchorElement | null;
      if (!a) return;
      try {
        const url = new URL(a.href);
        const text = url.searchParams.get("text") ?? "";
        if (text.includes("[ref:")) return;
        let src = "";
        try {
          src = sessionStorage.getItem("deft_src") ?? "";
        } catch {}
        const page = window.location.pathname.replace(/\/$/, "") || "/";
        url.searchParams.set("text", `${text}\n\n[ref: ${src ? `${src}, ` : ""}${page}]`);
        a.href = url.toString();
      } catch {}
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
