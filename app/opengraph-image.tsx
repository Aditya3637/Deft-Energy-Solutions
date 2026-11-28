import { ImageResponse } from "next/og";

import { OG_SIZE, OgCard } from "@/lib/og";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Deft Power Solutions: your independent electricity manager";

export default function Image() {
  return new ImageResponse(
    <OgCard
      eyebrow="Your independent electricity manager"
      title="We cut what your business pays for power. You pay us only from what we save."
      footer="Free bill audit · deftpowersolutions.com"
    />,
    size,
  );
}
