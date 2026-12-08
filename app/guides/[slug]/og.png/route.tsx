// Per-guide link-preview image at /guides/<slug>/og.png (no trailing-slash redirect).
import { ImageResponse } from "next/og";

import { GUIDES, getGuide } from "@/lib/guides";
import { OG_SIZE, OgCard } from "@/lib/og";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const g = getGuide((await params).slug);
  const checked = g ? new Date(g.checked).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : "";
  return new ImageResponse(
    <OgCard eyebrow={g ? `Guide · ${g.topic}` : "Guide"} title={g?.title ?? "Deft Power Solutions"} footer={`Facts checked ${checked} · deftpowersolutions.com/guides`} />,
    OG_SIZE,
  );
}
