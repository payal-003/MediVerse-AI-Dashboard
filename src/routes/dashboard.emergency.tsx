import { createFileRoute } from "@tanstack/react-router";
import { Phone, MapPin, Shield, Users, Ambulance, Hospital, AlertTriangle, Heart } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/dashboard/emergency")({
  component: EmergencyPage,
});

const contacts = [
  { name: "Priya Ramesh", rel: "Spouse", phone: "+91 98••• ••234", tint: "bg-primary" },
  { name: "Dr. Meera Iyer", rel: "Cardiologist", phone: "+91 98••• ••102", tint: "bg-secondary" },
  { name: "Ravi Ramesh", rel: "Father", phone: "+91 98••• ••887", tint: "bg-accent" },
];

const hospitals = [
  { name: "Apollo Hospital", dist: "2.4 km", eta: "8 min", tag: "24×7 Cardiac" },
  { name: "Manipal Hospital", dist: "3.1 km", eta: "11 min", tag: "Multi-specialty" },
  { name: "Fortis Hospital", dist: "4.8 km", eta: "14 min", tag: "Trauma center" },
];

function EmergencyPage() {
  const [armed, setArmed] = useState(false);
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">Location sharing · GPS accurate to 6m</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">Emergency SOS</h1>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-success/15 px-3 py-1.5 text-xs font-medium text-success">
          <Shield className="h-3.5 w-3.5" /> All systems online
        </span>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-destructive/40 bg-card p-8 shadow-soft">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-destructive/15 to-transparent" />
        <div className="relative grid gap-6 md:grid-cols-[auto_1fr] md:items-center">
          <button
            onClick={() => setArmed((a) => !a)}
            className={`relative grid h-40 w-40 place-items-center rounded-full text-primary-foreground shadow-elegant transition ${armed ? "bg-destructive animate-pulse" : "bg-gradient-to-br from-destructive to-destructive/70"}`}
          >
            <span className="absolute inset-0 rounded-full ring-8 ring-destructive/20" />
            <div className="text-center">
              <Phone className="mx-auto h-10 w-10" />
              <div className="mt-2 text-sm font-bold tracking-widest">{armed ? "SENDING…" : "HOLD SOS"}</div>
            </div>
          </button>
          <div>
            <div className="flex items-center gap-2 text-warning">
              <AlertTriangle className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase tracking-widest">One-tap emergency</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold">Alert your contacts & nearest hospital instantly</h2>
            <p className="mt-2 text-sm text-muted-foreground max-w-xl">
              MediVerse will share your live location, vitals snapshot, allergies, blood group, and current medications with your emergency contacts and the closest partner hospital.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-muted px-3 py-1">Blood: O+</span>
              <span className="rounded-full bg-muted px-3 py-1">Allergies: Penicillin</span>
              <span className="rounded-full bg-muted px-3 py-1">Conditions: Type 2 Diabetes</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-primary" />
            <h3 className="text-lg font-semibold">Emergency contacts</h3>
          </div>
          <div className="mt-4 space-y-3">
            {contacts.map((c) => (
              <div key={c.name} className="flex items-center gap-3 rounded-2xl border border-border/60 bg-muted/40 p-3">
                <div className={`grid h-10 w-10 place-items-center rounded-2xl ${c.tint} text-white font-semibold`}>{c.name[0]}</div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{c.name}</div>
                  <div className="text-xs text-muted-foreground">{c.rel} · {c.phone}</div>
                </div>
                <button aria-label="Call" className="grid h-9 w-9 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-elegant">
                  <Phone className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
          <div className="flex items-center gap-2">
            <Hospital className="h-4 w-4 text-primary" />
            <h3 className="text-lg font-semibold">Nearest hospitals</h3>
          </div>
          <div className="mt-4 space-y-3">
            {hospitals.map((h) => (
              <div key={h.name} className="flex items-center gap-3 rounded-2xl border border-border/60 bg-muted/40 p-3">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-elegant">
                  <Ambulance className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{h.name}</div>
                  <div className="text-xs text-muted-foreground inline-flex items-center gap-2"><MapPin className="h-3 w-3" />{h.dist} · ETA {h.eta}</div>
                </div>
                <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">{h.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { icon: Heart, label: "First-aid CPR guide", desc: "Step-by-step voice instructions" },
          { icon: MapPin, label: "Share live location", desc: "3-hour temporary link" },
          { icon: Shield, label: "Safety check-in", desc: "Auto ping every 30 min" },
        ].map((q) => (
          <button key={q.label} className="hover-lift rounded-3xl border border-border/60 bg-card p-5 text-left shadow-soft">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-elegant">
              <q.icon className="h-5 w-5" />
            </div>
            <div className="mt-3 font-semibold">{q.label}</div>
            <div className="text-xs text-muted-foreground">{q.desc}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
