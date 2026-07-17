import { createFileRoute } from "@tanstack/react-router";
import { Utensils, Flame, Beef, Wheat, Droplets, Plus, Sparkles } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/dashboard/diet")({
  component: DietPage,
});

const meals = [
  { time: "Breakfast", name: "Oats bowl · berries · almonds", kcal: 380, p: 14, c: 52, f: 12, tint: "from-primary/15" },
  { time: "Lunch", name: "Quinoa · grilled chicken · greens", kcal: 540, p: 42, c: 48, f: 16, tint: "from-secondary/15" },
  { time: "Snack", name: "Greek yogurt · walnuts", kcal: 210, p: 16, c: 12, f: 10, tint: "from-accent/15" },
  { time: "Dinner", name: "Baked salmon · veg stir-fry · rice", kcal: 580, p: 38, c: 54, f: 20, tint: "from-warning/15" },
];

function DietPage() {
  const consumed = meals.reduce((a, m) => a + m.kcal, 0);
  const target = 2100;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">Mediterranean plan · Diabetic-friendly</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">Diet planner</h1>
        </div>
        <button className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-elegant">
          <Sparkles className="h-4 w-4" /> Generate plan
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Calories today</h3>
            <span className="text-xs text-muted-foreground">{consumed} / {target} kcal</span>
          </div>
          <Progress value={(consumed / target) * 100} className="mt-3 h-2" />
          <div className="mt-6 grid grid-cols-3 gap-3">
            <MacroCard icon={<Beef className="h-4 w-4" />} label="Protein" value={110} target={140} unit="g" tint="from-primary/15" />
            <MacroCard icon={<Wheat className="h-4 w-4" />} label="Carbs" value={166} target={240} unit="g" tint="from-secondary/15" />
            <MacroCard icon={<Droplets className="h-4 w-4" />} label="Fats" value={58} target={70} unit="g" tint="from-accent/15" />
          </div>
        </div>

        <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
          <div className="flex items-center gap-2">
            <Flame className="h-4 w-4 text-warning" />
            <h3 className="text-lg font-semibold">Hydration</h3>
          </div>
          <div className="mt-6 grid grid-cols-4 gap-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className={`aspect-[3/4] rounded-xl border ${i < 6 ? "border-primary/60 bg-primary/20" : "border-border/60 bg-muted/40"}`} />
            ))}
          </div>
          <div className="mt-4 text-sm">1.8 / 2.5 L</div>
          <button className="mt-4 w-full rounded-full border border-border/60 py-2 text-sm hover:bg-accent/40 transition">+ Log a glass</button>
        </div>
      </div>

      <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Today's meals</h3>
          <button className="inline-flex items-center gap-1.5 rounded-full border border-border/60 px-3 py-1.5 text-xs hover:bg-accent/40 transition">
            <Plus className="h-3 w-3" /> Log food
          </button>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {meals.map((m) => (
            <div key={m.time} className="hover-lift relative overflow-hidden rounded-3xl border border-border/60 bg-card p-5 shadow-soft">
              <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${m.tint} to-transparent opacity-70`} />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-medium uppercase tracking-widest text-primary">{m.time}</div>
                  <span className="text-xs font-semibold">{m.kcal} kcal</span>
                </div>
                <div className="mt-2 font-semibold">{m.name}</div>
                <div className="mt-3 flex gap-3 text-xs text-muted-foreground">
                  <span>P {m.p}g</span>
                  <span>C {m.c}g</span>
                  <span>F {m.f}g</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-border/60 bg-gradient-hero p-6 shadow-soft">
        <div className="flex items-start gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-elegant">
            <Utensils className="h-5 w-5" />
          </div>
          <div>
            <div className="font-semibold">AI meal suggestion</div>
            <p className="mt-1 text-sm text-muted-foreground">Based on your glucose response and workout tonight, try grilled paneer wraps with hummus & spinach — ~470 kcal, 34g protein.</p>
            <button className="mt-3 rounded-full bg-gradient-primary px-4 py-2 text-xs font-medium text-primary-foreground shadow-elegant">Add to plan</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function MacroCard({ icon, label, value, target, unit, tint }: { icon: React.ReactNode; label: string; value: number; target: number; unit: string; tint: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-border/60 bg-card p-4 shadow-soft`}>
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${tint} to-transparent opacity-70`} />
      <div className="relative">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">{icon}{label}</div>
        <div className="mt-2 text-xl font-bold">{value}<span className="text-xs font-normal text-muted-foreground">/{target}{unit}</span></div>
        <Progress value={(value / target) * 100} className="mt-2 h-1.5" />
      </div>
    </div>
  );
}
