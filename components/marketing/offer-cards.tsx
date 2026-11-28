import { Check } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { OFFERS } from "@/lib/offers";

/** The three services, each with what we do and what it costs (from savings). */
export function OfferCards() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {OFFERS.map((o, i) => (
        <Card key={o.id} id={o.id} className={i === 0 ? "border-primary shadow-md" : ""}>
          <CardHeader>
            <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {o.forWhom}
            </div>
            <CardTitle className="text-xl">{o.name}</CardTitle>
            <CardDescription>{o.tagline}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <ul className="space-y-2 text-sm">
              {o.whatWeDo.map((w) => (
                <li key={w} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {w}
                </li>
              ))}
            </ul>
            <div className="rounded-md bg-muted/50 p-3">
              <div className="text-xs text-muted-foreground">You pay</div>
              <div className="font-semibold">{o.fee}</div>
              <div className="text-xs text-muted-foreground">{o.feeNote}</div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
