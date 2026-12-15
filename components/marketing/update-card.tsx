import Link from "next/link";
import { ExternalLink } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { Update } from "@/lib/updates";

function fmt(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

/** One tracker entry: what changed, who it affects, what to do, the source. */
export function UpdateCard({ u }: { u: Update }) {
  return (
    <article id={u.id} className="scroll-mt-20 rounded-md border border-ink/15 border-l-4 border-l-meter bg-white p-6">
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <span>{fmt(u.date)}</span>
        <Badge variant="secondary">{u.state}</Badge>
        <Badge variant="secondary">{u.kind}</Badge>
      </div>
      <h3 className="mt-2 font-display text-xl font-medium">{u.title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{u.whatChanged}</p>
      <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-xs font-medium text-muted-foreground">Who it affects</dt>
          <dd>{u.whoItAffects}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-muted-foreground">What to do</dt>
          <dd>{u.whatToDo}</dd>
        </div>
      </dl>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t pt-3 text-xs">
        <a href={u.source.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">
          Source: {u.source.label} <ExternalLink className="h-3 w-3" />
        </a>
        {u.guideSlug && (
          <Link href={`/guides/${u.guideSlug}/`} className="text-primary hover:underline">
            Read the guide
          </Link>
        )}
      </div>
    </article>
  );
}
