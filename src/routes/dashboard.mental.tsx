import { createFileRoute } from "@tanstack/react-router";
import { Brain, Smile, Meh, Frown, Wind, Moon, Sparkles, Play } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export const Route = createFileRoute("/dashboard/mental")({
  component: MentalPage,
});

const moodData = Array.from({ length: 14 }).map((_, i) => ({ d: `D${i + 1}`, v: 5 + Math.round(Math.sin(i / 2) * 2 + Math.random() * 2) }));

const sessions = [
  { title: "Calm the storm", tag: "Anxiety", mins: 8, tint: "from-primary/20" },
  { title: "Box breathing", tag: "Focus", mins: 4, tint: "from-secondary/20" },
  { title: "Body scan", tag: "Sleep", mins: 12, tint: "from-accent/20" },
  { title: "Gratitude reset", tag: "Mood", mins: 6, tint: "from-warning/20" },
];

function MentalPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">14-day streak · Balanced this week</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">Mental wellness</h1>
        </div>
        <button className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-elegant">
          <Sparkles className="h-4 w-4" /> Talk to Copilot
        </button>
      </div>

      <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
        <h3 className="text-lg font-semibold">How are you feeling right now?</h3>
        <div className="mt-4 grid grid-cols-5 gap-3">
          {[
            { icon: Frown, label: "Awful", tint: "from-destructive/20" },
            { icon: Meh, label: "Low", tint: "from-warning/20" },
            { icon: Meh, label: "Okay", tint: "from-muted-foreground/10" },
            { icon: Smile, label: "Good", tint: "from-accent/20" },
            { icon: Smile, label: "Great", tint: "from-success/20" },
          ].map((m) => (
            <button key={m.label} className={`hover-lift relative overflow-hidden rounded-2xl border border-border/60 bg-card p-4 text-center shadow-soft`}>
              <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${m.tint} to-transparent opacity-80`} />
              <div className="relative">
                <m.icon className="mx-auto h-6 w-6" />
                <div className="mt-2 text-xs font-medium">{m.label}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Mood trend</h3>
              <p className="text-xs text-muted-foreground">Last 14 days · 1-10</p>
            </div>
            <span className="rounded-full bg-success/15 px-2.5 py-1 text-xs font-medium text-success">Stable</span>
          </div>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={moodData} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="mood" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--accent)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="d" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} domain={[0, 10]} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)", fontSize: 12 }} />
                <Area type="monotone" dataKey="v" stroke="var(--accent)" strokeWidth={2.5} fill="url(#mood)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
          <div className="flex items-center gap-2">
            <Brain className="h-4 w-4 text-primary" />
            <h3 className="text-lg font-semibold">Wellness score</h3>
          </div>
          <div className="mt-6 grid place-items-center">
            <div className="relative grid h-40 w-40 place-items-center rounded-full bg-gradient-hero">
              <div className="grid h-32 w-32 place-items-center rounded-full bg-background">
                <div className="text-center">
                  <div className="text-4xl font-bold">78</div>
                  <div className="text-xs text-muted-foreground">/ 100</div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
            <div className="rounded-xl bg-muted/60 p-2"><div className="font-semibold">Stress</div><div className="text-muted-foreground">Low</div></div>
            <div className="rounded-xl bg-muted/60 p-2"><div className="font-semibold">Sleep</div><div className="text-muted-foreground">7h 12m</div></div>
            <div className="rounded-xl bg-muted/60 p-2"><div className="font-semibold">Focus</div><div className="text-muted-foreground">High</div></div>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
        <h3 className="text-lg font-semibold">Guided sessions</h3>
        <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {sessions.map((s) => (
            <div key={s.title} className="hover-lift group relative overflow-hidden rounded-3xl border border-border/60 bg-card p-5 shadow-soft">
              <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${s.tint} to-transparent opacity-80`} />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-elegant">
                    {s.tag === "Sleep" ? <Moon className="h-5 w-5" /> : <Wind className="h-5 w-5" />}
                  </div>
                  <span className="text-xs text-muted-foreground">{s.mins} min</span>
                </div>
                <div className="mt-4 font-semibold">{s.title}</div>
                <div className="text-xs text-muted-foreground">{s.tag}</div>
                <button className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-primary px-3 py-1.5 text-xs font-medium text-primary-foreground shadow-elegant">
                  <Play className="h-3 w-3" /> Start
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
