import { createFileRoute } from "@tanstack/react-router";
import { HeartPulse, Activity, Droplets, Thermometer, Wind, Gauge, TrendingUp, TrendingDown, Plus } from "lucide-react";
import { AreaChart, Area, LineChart, Line, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export const Route = createFileRoute("/dashboard/vitals")({
  component: VitalsPage,
});

const hrData = Array.from({ length: 24 }).map((_, i) => ({ t: `${i}:00`, v: 62 + Math.round(Math.sin(i / 3) * 10 + Math.random() * 5) }));
const bpData = Array.from({ length: 14 }).map((_, i) => ({ d: `D${i + 1}`, sys: 118 + Math.round(Math.sin(i / 2) * 6), dia: 78 + Math.round(Math.cos(i / 2) * 4) }));
const spo2 = Array.from({ length: 14 }).map((_, i) => ({ d: `D${i + 1}`, v: 96 + Math.round(Math.random() * 3) }));
const stepsData = Array.from({ length: 7 }).map((_, i) => ({ d: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i], v: 4000 + Math.round(Math.random() * 6000) }));

function VitalsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">Realtime biometrics · synced 2m ago</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">Vitals</h1>
        </div>
        <button className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-elegant">
          <Plus className="h-4 w-4" /> Log reading
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <VitalCard icon={<HeartPulse className="h-4 w-4" />} label="Heart Rate" value="72" unit="bpm" delta="+2" trend="up" tint="from-primary/15" />
        <VitalCard icon={<Gauge className="h-4 w-4" />} label="Blood Pressure" value="118/78" unit="mmHg" delta="Normal" trend="down" tint="from-secondary/15" />
        <VitalCard icon={<Droplets className="h-4 w-4" />} label="SpO₂" value="98" unit="%" delta="+1%" trend="up" tint="from-accent/15" />
        <VitalCard icon={<Thermometer className="h-4 w-4" />} label="Temperature" value="36.7" unit="°C" delta="Stable" trend="down" tint="from-warning/15" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <ChartCard className="lg:col-span-2" title="Heart rate today" subtitle="24-hour continuous monitoring">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={hrData} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="hr2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="t" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)", fontSize: 12 }} />
              <Area type="monotone" dataKey="v" stroke="var(--primary)" strokeWidth={2} fill="url(#hr2)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="SpO₂ trend" subtitle="Last 14 days">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={spo2} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="d" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} domain={[92, 100]} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)", fontSize: 12 }} />
              <Line type="monotone" dataKey="v" stroke="var(--accent)" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <ChartCard title="Blood pressure" subtitle="Systolic vs Diastolic · 14 days">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={bpData} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="d" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)", fontSize: 12 }} />
              <Line type="monotone" dataKey="sys" stroke="var(--primary)" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="dia" stroke="var(--secondary)" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Steps this week" subtitle="Goal: 8,000 / day">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stepsData} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="d" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)", fontSize: 12 }} />
              <Bar dataKey="v" fill="var(--primary)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
        <div className="flex items-center gap-2">
          <Wind className="h-4 w-4 text-primary" />
          <h3 className="text-lg font-semibold">Respiration & recovery</h3>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {[
            { k: "Respiration", v: "14 rpm", d: "Normal range" },
            { k: "HRV", v: "48 ms", d: "+3 vs baseline" },
            { k: "VO₂ max", v: "42.1", d: "Above average" },
          ].map((x) => (
            <div key={x.k} className="rounded-2xl border border-border/60 bg-muted/40 p-4">
              <div className="text-xs text-muted-foreground">{x.k}</div>
              <div className="mt-1 text-2xl font-bold">{x.v}</div>
              <div className="mt-1 text-xs text-success">{x.d}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function VitalCard({ icon, label, value, unit, delta, trend, tint }: { icon: React.ReactNode; label: string; value: string; unit: string; delta: string; trend: "up" | "down"; tint: string }) {
  const Trend = trend === "up" ? TrendingUp : TrendingDown;
  return (
    <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card p-6 shadow-soft hover-lift">
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${tint} to-transparent opacity-70`} />
      <div className="relative">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="flex items-center gap-2">{icon}{label}</span>
          <span className="inline-flex items-center gap-1 text-success"><Trend className="h-3 w-3" />{delta}</span>
        </div>
        <div className="mt-3 flex items-baseline gap-1">
          <span className="text-3xl font-bold tracking-tight">{value}</span>
          <span className="text-sm text-muted-foreground">{unit}</span>
        </div>
      </div>
    </div>
  );
}

function ChartCard({ title, subtitle, className = "", children }: { title: string; subtitle?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={`rounded-3xl border border-border/60 bg-card p-6 shadow-soft ${className}`}>
      <div>
        <h3 className="text-lg font-semibold">{title}</h3>
        {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
      </div>
      <div className="mt-4 h-64">{children}</div>
    </div>
  );
}

void Activity;
