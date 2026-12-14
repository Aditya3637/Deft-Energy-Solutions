import { BatteryCharging, Building2, Factory, LineChart, Sun, Wind, Zap } from "lucide-react";

const SOURCES = [
  { icon: Zap, label: "Your DISCOM" },
  { icon: Sun, label: "Solar" },
  { icon: Wind, label: "Wind" },
  { icon: BatteryCharging, label: "Battery" },
  { icon: LineChart, label: "Power exchange" },
];

/**
 * You → us → every source. We sit on the buyer's side of the table and
 * own none of the options on the right.
 */
export function IndependenceDiagram() {
  return (
    <div className="grid items-center gap-6 rounded-md border border-ink/15 bg-white p-6 sm:grid-cols-[1fr_auto_1fr] sm:p-8">
      <div className="flex flex-col items-center text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted">
          <Factory className="h-7 w-7" />
        </span>
        <div className="mt-2 font-semibold">Your business</div>
        <div className="text-xs text-muted-foreground">Bills, load, goals</div>
      </div>

      <div className="flex flex-col items-center">
        <div aria-hidden className="hidden h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent sm:block" />
        <span className="my-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg">
          <Building2 className="h-8 w-8" />
        </span>
        <div className="text-center font-semibold">Deft Power Solutions</div>
        <div className="text-center text-xs text-muted-foreground">On your side. Owns no plant, sells no units.</div>
        <div aria-hidden className="mt-3 hidden h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent sm:block" />
      </div>

      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-1">
        {SOURCES.map((s) => {
          const Icon = s.icon;
          return (
            <li key={s.label} className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm">
              <Icon className="h-4 w-4 text-primary" /> {s.label}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
