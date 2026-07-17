import { createFileRoute, Link } from "@tanstack/react-router";
import {
  HeartPulse, Activity, Droplets, Moon, Flame, Pill, Calendar, Sparkles,
  Phone, MessageSquare, FileText, Utensils, Brain, TrendingUp, TrendingDown, ArrowRight
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { AreaChart, Area, ResponsiveContainer, XAxis, Tooltip, YAxis, CartesianGrid } from "recharts";

export const Route = createFileRoute("/dashboard/")({
  component: Overview,
});

const heartData = Array.from({ length: 14 }).map((_, i) => ({
  d: `D${i + 1}`,
  hr: 62 + Math.round(Math.sin(i / 2) * 8 + Math.random() * 4),
  hrv: 40 + Math.round(Math.cos(i / 2) * 8 + Math.random() * 3),
}));

function Overview() {
  return (
    <div className="space-y-6">
      {/* Greeting */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">Good afternoon, Arjun</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">Your health at a glance</h1>
        </div>
        <div className="glass flex items-center gap-3 rounded-full px-4 py-2 text-sm">
          <Sparkles className="h-4 w-4 text-primary" />
          <span>AI insight: <span className="font-medium">Try 15 min of mobility today.</span></span>
        </div>
      </div>

      {/* KPI grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Health Score" value="86" suffix="/100" icon={<HeartPulse className="h-4 w-4" />} trend="up" delta="+4 this wk" tint="from-primary/15">
          <Progress value={86} className="mt-4 h-1.5" />
        </KpiCard>
        <KpiCard title="BMI" value="22.4" suffix=" kg/m²" icon={<Activity className="h-4 w-4" />} trend="down" delta="Healthy" tint="from-accent/15" />
        <KpiCard title="Water Intake" value="1.8" suffix="/2.5 L" icon={<Droplets className="h-4 w-4" />} trend="up" delta="72% of goal" tint="from-secondary/15">
          <Progress value={72} className="mt-4 h-1.5" />
        </KpiCard>
        <KpiCard title="Sleep" value="7h 12m" icon={<Moon className="h-4 w-4" />} trend="down" delta="-12% vs avg" tint="from-warning/15" />
      </div>

      {/* Chart + Timeline */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold">Heart activity</h3>
              <p className="text-xs text-muted-foreground">Last 14 days · HR & HRV</p>
            </div>
            <div className="flex gap-2 text-xs">
              <Legend color="hsl(var(--primary))" tokenClass="bg-primary" label="Heart rate" />
              <Legend tokenClass="bg-secondary" label="HRV" />
            </div>
          </div>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={heartData} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="hr" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="hrv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--secondary)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--secondary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="d" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)", fontSize: 12 }} />
                <Area type="monotone" dataKey="hr" stroke="var(--primary)" strokeWidth={2} fill="url(#hr)" />
                <Area type="monotone" dataKey="hrv" stroke="var(--secondary)" strokeWidth={2} fill="url(#hrv)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
          <h3 className="text-lg font-semibold">Health timeline</h3>
          <div className="mt-4 space-y-4">
            {[
              { t: "Today", label: "AI check-in completed", icon: Sparkles, tint: "text-primary" },
              { t: "Yesterday", label: "Blood test uploaded to vault", icon: FileText, tint: "text-secondary" },
              { t: "Mon", label: "Dr. Iyer video consult", icon: Calendar, tint: "text-success" },
              { t: "Sun", label: "Refilled Metformin", icon: Pill, tint: "text-warning" },
            ].map((e, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-muted ${e.tint}`}>
                  <e.icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-medium truncate">{e.label}</div>
                  <div className="text-xs text-muted-foreground">{e.t}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Middle grid */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
          <h3 className="text-lg font-semibold">Medicine reminders</h3>
          <div className="mt-4 space-y-3">
            {[
              { n: "Metformin 500mg", t: "After breakfast", left: 3 },
              { n: "Vitamin D3", t: "With lunch", left: 12 },
              { n: "Atorvastatin 10mg", t: "Bedtime", left: 5 },
            ].map((m) => (
              <div key={m.n} className="flex items-center justify-between rounded-2xl border border-border/60 bg-muted/40 p-3">
                <div className="flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">
                    <Pill className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">{m.n}</div>
                    <div className="text-xs text-muted-foreground">{m.t}</div>
                  </div>
                </div>
                <span className="rounded-full bg-warning/15 px-2.5 py-1 text-xs font-medium text-warning-foreground/80">{m.left} days left</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
          <h3 className="text-lg font-semibold">Upcoming appointment</h3>
          <div className="mt-4 rounded-2xl border border-border/60 bg-gradient-hero p-5">
            <div className="text-xs font-medium uppercase tracking-widest text-primary">Fri · Sep 12</div>
            <div className="mt-2 text-lg font-semibold">Dr. Meera Iyer</div>
            <div className="text-sm text-muted-foreground">Cardiology · Video consult</div>
            <div className="mt-4 flex items-center gap-2">
              <button className="rounded-full bg-gradient-primary px-4 py-2 text-xs font-medium text-primary-foreground shadow-elegant">Join call</button>
              <button className="rounded-full border border-border/60 px-4 py-2 text-xs font-medium">Reschedule</button>
            </div>
          </div>
          <h4 className="mt-6 text-sm font-semibold">Recent reports</h4>
          <div className="mt-3 space-y-2">
            {["Lipid Panel — Aug 24", "Complete Blood Count — Aug 18", "ECG — Jul 30"].map((r) => (
              <div key={r} className="flex items-center justify-between rounded-xl px-3 py-2 text-sm hover:bg-muted/60 transition">
                <span className="flex items-center gap-2"><FileText className="h-4 w-4 text-muted-foreground" />{r}</span>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
          <h3 className="text-lg font-semibold">Health risk radar</h3>
          <div className="mt-4 space-y-3">
            {[
              { k: "Cardiovascular", v: 22, tint: "bg-success" },
              { k: "Metabolic", v: 48, tint: "bg-warning" },
              { k: "Mental wellness", v: 18, tint: "bg-success" },
              { k: "Sleep debt", v: 61, tint: "bg-destructive" },
            ].map((r) => (
              <div key={r.k}>
                <div className="flex items-center justify-between text-xs"><span>{r.k}</span><span className="text-muted-foreground">{r.v}%</span></div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <div className={`h-full ${r.tint}`} style={{ width: `${r.v}%` }} />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 rounded-xl bg-muted/60 p-3 text-xs text-muted-foreground">
            Sleep debt is trending up. MediVerse suggests a wind-down routine and a caffeine curfew after 2 PM.
          </p>
        </div>
      </div>

      {/* Quick actions */}
      <div>
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Quick actions</h3>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <QuickAction to="/dashboard/emergency" icon={Phone} title="Emergency SOS" desc="One-tap alert with your context" tint="from-destructive/25" iconTint="bg-destructive text-destructive-foreground" />
          <QuickAction to="/dashboard/ai-chat" icon={MessageSquare} title="AI Copilot" desc="Ask anything about your health" tint="from-primary/20" iconTint="bg-gradient-primary text-primary-foreground" />
          <QuickAction to="/dashboard/medicine" icon={Pill} title="Medicine Scanner" desc="Scan for dosage & interactions" tint="from-secondary/20" iconTint="bg-secondary text-secondary-foreground" />
          <QuickAction to="/dashboard/diet" icon={Utensils} title="Diet Planner" desc="Meals matched to your goals" tint="from-accent/20" iconTint="bg-accent text-accent-foreground" />
        </div>
      </div>
    </div>
  );
}

function KpiCard({
  title, value, suffix, icon, trend, delta, tint, children,
}: {
  title: string; value: string; suffix?: string; icon: React.ReactNode;
  trend: "up" | "down"; delta: string; tint: string; children?: React.ReactNode;
}) {
  const Trend = trend === "up" ? TrendingUp : TrendingDown;
  const trendClass = trend === "up" ? "text-success" : "text-warning";
  return (
    <div className={`relative overflow-hidden rounded-3xl border border-border/60 bg-card p-6 shadow-soft hover-lift`}>
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${tint} to-transparent opacity-70`} />
      <div className="relative">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="flex items-center gap-2">{icon}{title}</span>
          <span className={`inline-flex items-center gap-1 ${trendClass}`}><Trend className="h-3 w-3" />{delta}</span>
        </div>
        <div className="mt-3 flex items-baseline gap-1">
          <span className="text-3xl font-bold tracking-tight">{value}</span>
          {suffix && <span className="text-sm text-muted-foreground">{suffix}</span>}
        </div>
        {children}
      </div>
    </div>
  );
}

function QuickAction({ to, icon: Icon, title, desc, tint, iconTint }: {
  to: string; icon: React.ComponentType<{ className?: string }>; title: string; desc: string; tint: string; iconTint: string;
}) {
  return (
    <Link to={to} className="group hover-lift relative block overflow-hidden rounded-3xl border border-border/60 bg-card p-5 shadow-soft">
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${tint} to-transparent opacity-80`} />
      <div className="relative flex items-start gap-3">
        <div className={`grid h-10 w-10 place-items-center rounded-2xl ${iconTint} shadow-elegant`}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <div className="font-semibold">{title}</div>
          <div className="mt-0.5 text-xs text-muted-foreground">{desc}</div>
        </div>
        <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-foreground" />
      </div>
    </Link>
  );
}

function Legend({ tokenClass, label }: { color?: string; tokenClass: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-card px-2.5 py-1 text-muted-foreground">
      <span className={`h-2 w-2 rounded-full ${tokenClass}`} />
      {label}
    </span>
  );
}

// silence unused
void Flame; void Brain;
