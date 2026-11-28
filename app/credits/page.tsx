import Image from "next/image";

import { PublicShell } from "@/components/layout/public-shell";
import { IMAGES } from "@/lib/images";

export const metadata = { title: "Photo credits", alternates: { canonical: "/credits/" } };

export default function CreditsPage() {
  return (
    <PublicShell>
      <section className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6">
        <h1 className="text-3xl font-semibold tracking-tight">Photo credits</h1>
        <p className="mt-3 text-muted-foreground">
          Photos on this site come from Wikimedia Commons under the licences below, or are our own. We show no other
          company&rsquo;s logos or projects, and no photo implies that anyone pictured endorses us.
        </p>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2">
          {Object.entries(IMAGES).map(([key, img]) => (
            <li key={key} className="overflow-hidden rounded-xl border">
              <Image src={img.src} alt={img.alt} sizes="(min-width: 640px) 50vw, 100vw" className="aspect-[16/9] w-full object-cover" />
              <div className="space-y-1 p-4 text-sm">
                <div className="font-medium">{img.caption}</div>
                <div className="text-muted-foreground">
                  By {img.author} ·{" "}
                  <a href={img.licenseUrl} target="_blank" rel="noopener noreferrer license" className="text-primary hover:underline">{img.license}</a> ·{" "}
                  <a href={img.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Source</a>
                </div>
                <div className="text-xs text-muted-foreground">{img.modified}{img.license.startsWith("CC BY-SA") ? `; the modified file is shared under the same licence (${img.license}).` : "."}</div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </PublicShell>
  );
}
