"use client";

import * as React from "react";

/** Marks its wrapper data-inview="true" the first time it scrolls into view, so CSS can play a chart's entry once. */
export function InView({ children, className, as: Tag = "div" }: { children: React.ReactNode; className?: string; as?: "div" | "section" | "figure" }) {
  const ref = React.useRef<HTMLElement>(null);
  const [seen, setSeen] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);
  return React.createElement(Tag, { ref, className, "data-inview": seen ? "true" : "false" }, children);
}
