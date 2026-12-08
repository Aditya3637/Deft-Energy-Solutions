// Site-wide link-preview image at /og.png. A file path (with an extension) is not
// redirected by trailingSlash, so LinkedIn, WhatsApp and X can fetch it directly.
import { ImageResponse } from "next/og";

import { OG_SIZE, OgCard } from "@/lib/og";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <OgCard
      eyebrow="Your independent electricity manager"
      title="We cut what your business pays for power. You pay us only from what we save."
      footer="Free bill audit · deftpowersolutions.com"
    />,
    OG_SIZE,
  );
}
