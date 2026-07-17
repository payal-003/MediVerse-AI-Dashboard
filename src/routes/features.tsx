import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Brain, HeartPulse, FileText, Phone, Sparkles, MessageCircle, ShieldCheck, LineChart, Pill } from "lucide-react";

export const Route = createFileRoute("/features")({
  head: () => ({
    meta: [
      { title: "Features — MediVerse AI" },
      { name: "description", content: "AI diagnostics, digital medical vault, continuous monitoring, emergency SOS, and personalized wellness — all in one platform." },
      { property: "og:title", content: "Features — MediVerse AI" },
      { property: "og:description", content: "Explore the full MediVerse AI platform: prevention, treatment, recovery." },
    ],
  }),
  component: Features,
});

const items = [
  { icon: Brain, title: "AI Health Intelligence", desc: "Grounded symptom triage, differential support, and risk modeling for over 400 conditions." },
  { icon: FileText, title: "Digital Medical Vault", desc: "OCR-powered ingestion of any prescription, scan, or lab. Instantly searchable, always yours." },
  { icon: HeartPulse, title: "Continuous Monitoring", desc: "Real-time streaming from wearables with anomaly detection tuned to your baseline." },
  { icon: Phone, title: "Emergency SOS", desc: "One-tap escalation to contacts and nearest hospitals with your full context attached." },
  { icon: Sparkles, title: "Personalized Wellness", desc: "Dynamic plans for nutrition, sleep, and movement — adapting weekly to what actually works." },
  { icon: MessageCircle, title: "Mental Health", desc: "Daily mood check-ins, CBT-informed reflections, and easy licensed therapist matching." },
  { icon: ShieldCheck, title: "Privacy First", desc: "Zero-knowledge storage, granular sharing, revoke-anytime. HIPAA-aware, SOC 2 in progress." },
  { icon: LineChart, title: "Insight Reports", desc: "Beautiful weekly and monthly reports that even non-technical family members love." },
  { icon: Pill, title: "Smart Medicine Scanner", desc: "Point your camera. Get dosage, interactions, and refill reminders instantly." },
];

function Features() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-hero" />
        <div className="mx-auto max-w-7xl px-6 pt-16 pb-16 md:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">Product</span>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight md:text-6xl">Everything you need to <span className="gradient-text">stay well.</span></h1>
            <p className="mt-4 text-muted-foreground">A calm, unified suite of tools designed to work in the background — and shine when it matters.</p>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((f) => (
            <div key={f.title} className="hover-lift rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-elegant">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
