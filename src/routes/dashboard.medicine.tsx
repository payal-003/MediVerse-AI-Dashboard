import { createFileRoute } from "@tanstack/react-router";
import { Pill, ScanLine, AlertTriangle, Plus, Clock, Check } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/dashboard/medicine")({
  component: MedicinePage,
});

const meds = [
  { name: "Metformin", dose: "500 mg", freq: "Twice daily", left: 3, total: 60, next: "8:00 AM", taken: true, tint: "from-primary/15" },
  { name: "Atorvastatin", dose: "10 mg", freq: "Bedtime", left: 5, total: 30, next: "10:30 PM", taken: false, tint: "from-secondary/15" },
  { name: "Vitamin D3", dose: "60,000 IU", freq: "Weekly", left: 12, total: 12, next: "Sun 9:00 AM", taken: false, tint: "from-accent/15" },
  { name: "Omega-3", dose: "1000 mg", freq: "With lunch", left: 20, total: 60, next: "1:00 PM", taken: false, tint: "from-warning/15" },
];

const interactions = [
  { a: "Atorvastatin", b: "Grapefruit juice", level: "High", note: "Increases drug concentration; avoid within 4h." },
  { a: "Metformin", b: "Alcohol (excessive)", level: "Moderate", note: "Risk of lactic acidosis." },
];

function MedicinePage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">4 active prescriptions · 92% adherence this month</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">Medicine</h1>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-2 rounded-full border border-border/60 px-4 py-2 text-sm hover:bg-accent/40 transition">
            <ScanLine className="h-4 w-4" /> Scan medicine
          </button>
          <button className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-elegant">
            <Plus className="h-4 w-4" /> Add
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {meds.map((m) => (
          <div key={m.name} className="relative overflow-hidden rounded-3xl border border-border/60 bg-card p-6 shadow-soft hover-lift">
            <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${m.tint} to-transparent opacity-70`} />
            <div className="relative">
              <div className="flex items-start justify-between">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-elegant">
                  <Pill className="h-5 w-5" />
                </div>
                {m.left <= 5 && <span className="rounded-full bg-destructive/15 px-2 py-1 text-xs font-medium text-destructive">Refill soon</span>}
              </div>
              <div className="mt-4 font-semibold">{m.name}</div>
              <div className="text-xs text-muted-foreground">{m.dose} · {m.freq}</div>
              <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                <span>Stock</span>
                <span>{m.left}/{m.total}</span>
              </div>
              <Progress value={(m.left / m.total) * 100} className="mt-1.5 h-1.5" />
              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1 text-muted-foreground"><Clock className="h-3 w-3" />{m.next}</span>
                {m.taken ? (
                  <span className="inline-flex items-center gap-1 text-success"><Check className="h-3 w-3" />Taken</span>
                ) : (
                  <button className="rounded-full bg-gradient-primary px-3 py-1 text-xs font-medium text-primary-foreground shadow-elegant">Mark</button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft lg:col-span-2">
          <h3 className="text-lg font-semibold">Today's schedule</h3>
          <div className="mt-4 space-y-3">
            {[
              { t: "8:00 AM", n: "Metformin 500mg", note: "After breakfast", done: true },
              { t: "1:00 PM", n: "Omega-3 1000mg", note: "With lunch", done: true },
              { t: "8:00 PM", n: "Metformin 500mg", note: "After dinner", done: false },
              { t: "10:30 PM", n: "Atorvastatin 10mg", note: "Bedtime", done: false },
            ].map((s) => (
              <div key={s.t + s.n} className="flex items-center gap-4 rounded-2xl border border-border/60 bg-muted/40 p-3">
                <div className="w-20 text-xs font-medium text-muted-foreground">{s.t}</div>
                <div className={`grid h-9 w-9 place-items-center rounded-xl ${s.done ? "bg-success/20 text-success" : "bg-gradient-primary text-primary-foreground"}`}>
                  {s.done ? <Check className="h-4 w-4" /> : <Pill className="h-4 w-4" />}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{s.n}</div>
                  <div className="text-xs text-muted-foreground">{s.note}</div>
                </div>
                {!s.done && <button className="rounded-full border border-border/60 px-3 py-1 text-xs hover:bg-accent/40 transition">Mark taken</button>}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-warning" />
            <h3 className="text-lg font-semibold">Interactions</h3>
          </div>
          <div className="mt-4 space-y-3">
            {interactions.map((i) => (
              <div key={i.a + i.b} className="rounded-2xl border border-border/60 bg-muted/40 p-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium">{i.a} ↔ {i.b}</div>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${i.level === "High" ? "bg-destructive/15 text-destructive" : "bg-warning/15 text-warning-foreground/80"}`}>{i.level}</span>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{i.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
