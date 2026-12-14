import * as React from "react";

/**
 * Formerly faded each section in on scroll. The design system (Dec 2026) keeps one
 * orchestrated moment only, the hero bill annotations, so this now renders its
 * children as they are. The API is kept so existing pages don't change.
 */
export function Reveal({ children, className }: { children: React.ReactNode; className?: string; delay?: number }) {
  return className ? <div className={className}>{children}</div> : <>{children}</>;
}

/** Static rupee figure (the count-up animation was removed with the scroll fades). */
export function CountUp({ value, format }: { value: number; format: "lakh" | "rupee" }) {
  return <span>{format === "lakh" ? `₹${(value / 1_00_000).toFixed(2)}L` : `₹${Math.round(value).toLocaleString("en-IN")}`}</span>;
}
