import { createFileRoute } from "@tanstack/react-router";
import { Calendar, Video, MapPin, Clock, Plus, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/dashboard/appointments")({
  component: AppointmentsPage,
});

const upcoming = [
  { doc: "Dr. Meera Iyer", spec: "Cardiology", date: "Fri · Sep 12", time: "4:30 PM", mode: "video", loc: "Video consult" },
  { doc: "Dr. Rohan Kapoor", spec: "Endocrinology", date: "Tue · Sep 16", time: "11:00 AM", mode: "clinic", loc: "Apollo Indiranagar" },
  { doc: "Dr. Ananya Sen", spec: "Dermatology", date: "Sat · Sep 20", time: "6:15 PM", mode: "video", loc: "Video consult" },
];

const doctors = [
  { name: "Dr. Meera Iyer", spec: "Cardiologist · 14y exp", rating: 4.9, price: "₹899", tint: "from-primary/15" },
  { name: "Dr. Rohan Kapoor", spec: "Endocrinologist · 11y", rating: 4.8, price: "₹749", tint: "from-secondary/15" },
  { name: "Dr. Ananya Sen", spec: "Dermatologist · 9y", rating: 4.9, price: "₹649", tint: "from-accent/15" },
  { name: "Dr. Kabir Shah", spec: "General physician · 16y", rating: 4.7, price: "₹499", tint: "from-warning/15" },
];

function AppointmentsPage() {
  const [month, setMonth] = useState("September 2025");
  const days = Array.from({ length: 30 }).map((_, i) => i + 1);
  const highlights = new Set([12, 16, 20, 26]);
  const today = 8;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">3 upcoming · 12 completed this year</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">Appointments</h1>
        </div>
        <button className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-elegant">
          <Plus className="h-4 w-4" /> Book new
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">{month}</h3>
            <div className="flex gap-1">
              <button onClick={() => setMonth("August 2025")} className="grid h-8 w-8 place-items-center rounded-full border border-border/60 hover:bg-accent/40 transition"><ChevronLeft className="h-4 w-4" /></button>
              <button onClick={() => setMonth("October 2025")} className="grid h-8 w-8 place-items-center rounded-full border border-border/60 hover:bg-accent/40 transition"><ChevronRight className="h-4 w-4" /></button>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-7 gap-2 text-center text-xs text-muted-foreground">
            {["Mo","Tu","We","Th","Fr","Sa","Su"].map((d) => <div key={d} className="py-2 font-medium">{d}</div>)}
            {days.map((d) => (
              <button key={d} className={`aspect-square rounded-xl text-sm transition ${d === today ? "bg-gradient-primary text-primary-foreground font-semibold shadow-elegant" : highlights.has(d) ? "bg-primary/10 text-primary font-medium ring-1 ring-primary/30" : "hover:bg-muted"}`}>
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
          <h3 className="text-lg font-semibold">Upcoming</h3>
          <div className="mt-4 space-y-3">
            {upcoming.map((a) => (
              <div key={a.doc} className="rounded-2xl border border-border/60 bg-muted/40 p-4">
                <div className="flex items-start gap-3">
                  <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-2xl ${a.mode === "video" ? "bg-gradient-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"} shadow-elegant`}>
                    {a.mode === "video" ? <Video className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold">{a.doc}</div>
                    <div className="text-xs text-muted-foreground">{a.spec}</div>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                      <span className="inline-flex items-center gap-1 rounded-full bg-background px-2 py-1"><Calendar className="h-3 w-3" />{a.date}</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-background px-2 py-1"><Clock className="h-3 w-3" />{a.time}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
        <h3 className="text-lg font-semibold">Recommended specialists</h3>
        <p className="text-xs text-muted-foreground">Matched to your recent vitals and history</p>
        <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {doctors.map((d) => (
            <div key={d.name} className="hover-lift relative overflow-hidden rounded-3xl border border-border/60 bg-card p-5 shadow-soft">
              <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${d.tint} to-transparent opacity-70`} />
              <div className="relative">
                <div className="h-12 w-12 rounded-2xl bg-gradient-primary shadow-elegant" />
                <div className="mt-3 font-semibold">{d.name}</div>
                <div className="text-xs text-muted-foreground">{d.spec}</div>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1"><Star className="h-3 w-3 fill-warning text-warning" />{d.rating}</span>
                  <span className="font-semibold">{d.price}</span>
                </div>
                <button className="mt-4 w-full rounded-full bg-gradient-primary py-2 text-xs font-medium text-primary-foreground shadow-elegant">Book</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
