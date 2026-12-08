/** Shared layout for generated Open Graph images (1200×630). */
export const OG_SIZE = { width: 1200, height: 630 };

// The built-in OG font has no ₹ glyph, and emoji would need a network font at build.
const safe = (t: string) => t.replace(/₹\s?/g, "Rs ");

export function OgCard({ eyebrow, title: rawTitle, footer }: { eyebrow: string; title: string; footer: string }) {
  const title = safe(rawTitle);
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        background: "linear-gradient(135deg, #0f2a1f 0%, #14503a 60%, #1f7a55 100%)",
        color: "white",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 600 }}>
        {/* Same mark as app/icon.svg and public/logo-512.png */}
        <svg width="56" height="56" viewBox="0 0 64 64">
          <rect width="64" height="64" rx="14" fill="#23885a" />
          <path d="M36 8 16 36h13l-3 20 22-30H34l2-18z" fill="#ffffff" />
        </svg>
        Deft Power Solutions
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontSize: 26, textTransform: "uppercase", letterSpacing: 2, color: "#8fe0b6" }}>{eyebrow}</div>
        <div style={{ fontSize: title.length > 70 ? 50 : 60, fontWeight: 700, lineHeight: 1.15 }}>{title}</div>
      </div>
      <div style={{ fontSize: 24, color: "#cfeadc" }}>{footer}</div>
    </div>
  );
}
