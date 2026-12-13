import { ArrowRight, BatteryCharging, Building2, Factory, FileSignature, Hotel, Hospital, Sun, Wind } from "lucide-react";

/** The two sides we work with, and what sits between them. */
export function DealFlow() {
  const demand = [
    { icon: Factory, label: "Factories" },
    { icon: Building2, label: "Offices and GCCs" },
    { icon: Hospital, label: "Hospitals" },
    { icon: Hotel, label: "Hotels" },
  ];
  const supply = [
    { icon: Sun, label: "Solar" },
    { icon: Wind, label: "Wind" },
    { icon: Sun, label: "Wind-solar hybrid" },
    { icon: BatteryCharging, label: "Solar + storage" },
  ];
  const middle = ["Bill audit and load profile", "Landed cost for every structure", "Term sheet and PPA terms", "Open access approvals", "Monthly bill checks after the switch"];
  return (
    <div className="rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
      <div className="grid grid-cols-[1fr_auto_1.2fr_auto_1fr] items-center gap-2 sm:gap-3">
        <div>
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Buyers</div>
          <ul className="space-y-2">
            {demand.map((d) => (
              <li key={d.label} className="flex items-center gap-2 rounded-lg border bg-background px-2 py-1.5 text-xs"><d.icon className="h-3.5 w-3.5 shrink-0 text-primary" />{d.label}</li>
            ))}
          </ul>
        </div>
        <ArrowRight className="h-4 w-4 text-muted-foreground" aria-hidden />
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-3">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold"><FileSignature className="h-4 w-4 text-primary" /> Deft Power</div>
          <ol className="space-y-1.5 text-[11px] leading-snug text-muted-foreground">
            {middle.map((m, i) => <li key={m}><span className="font-medium text-foreground">{i + 1}.</span> {m}</li>)}
          </ol>
        </div>
        <ArrowRight className="h-4 w-4 rotate-180 text-muted-foreground" aria-hidden />
        <div>
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Generators</div>
          <ul className="space-y-2">
            {supply.map((s) => (
              <li key={s.label} className="flex items-center gap-2 rounded-lg border bg-background px-2 py-1.5 text-xs"><s.icon className="h-3.5 w-3.5 shrink-0 text-primary" />{s.label}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-4 border-t pt-3 text-xs text-muted-foreground">
        We sell no power and own no plant. The buyer and the generator sign directly with each other; any fee a generator pays us is shown in the buyer&rsquo;s proposal.
      </p>
    </div>
  );
}
