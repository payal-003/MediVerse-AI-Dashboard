import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity, Brain, ShieldCheck, HeartPulse, Sparkles, Stethoscope,
  FileText, Pill, Bell, MessageCircle, ArrowRight, Star, CheckCircle2,
  Zap, Lock, Users, LineChart, Phone
} from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/")({
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <TrustBar />
      <Features />
      <HowItWorks />
      <Benefits />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-hero" />
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-24 md:pt-24 md:pb-32">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7 animate-fade-in-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-3 py-1 text-xs font-medium backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Introducing MediVerse Copilot 2.0
            </span>
            <h1 className="mt-5 text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
              Healthcare that <span className="gradient-text">thinks ahead</span> for you.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              MediVerse AI is your always-on health companion — combining preventive intelligence,
              digital medical records, emergency support, and personalized wellness in one calm, beautiful place.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/dashboard">
                <Button size="lg" className="rounded-full bg-gradient-primary px-6 text-primary-foreground shadow-elegant hover:opacity-95">
                  Start free <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/features">
                <Button size="lg" variant="outline" className="rounded-full px-6">
                  See how it works
                </Button>
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-success" /> HIPAA-aware</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-success" /> End-to-end encrypted</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-success" /> Doctor-supervised</div>
            </div>

            <div className="mt-12 grid max-w-lg grid-cols-3 gap-6">
              <Stat value="2.4M+" label="Patients cared for" />
              <Stat value="98%" label="Diagnostic accuracy" />
              <Stat value="24/7" label="AI + human support" />
            </div>
          </div>

          <div className="relative lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="text-3xl font-bold tracking-tight">{value}</div>
      <div className="mt-1 text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      <div className="absolute inset-0 rounded-[2rem] bg-gradient-primary opacity-20 blur-3xl" />
      <div className="glass relative h-full w-full rounded-[2rem] p-6 shadow-elegant">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-success animate-pulse" />
            <span className="text-xs font-medium text-muted-foreground">Live vitals</span>
          </div>
          <span className="text-xs text-muted-foreground">Today</span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <MiniCard icon={<HeartPulse className="h-4 w-4 text-destructive" />} label="Heart rate" value="72" unit="bpm" />
          <MiniCard icon={<Activity className="h-4 w-4 text-primary" />} label="Steps" value="8,241" unit="today" />
          <MiniCard icon={<Brain className="h-4 w-4 text-secondary" />} label="Mind score" value="86" unit="/100" />
          <MiniCard icon={<ShieldCheck className="h-4 w-4 text-success" />} label="Risk" value="Low" unit="" />
        </div>

        <div className="mt-6 rounded-2xl border border-border/60 bg-card/60 p-4 backdrop-blur">
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" /> AI Insight
          </div>
          <p className="mt-2 text-sm">
            Sleep quality dipped 12% this week. Try a 15-min wind-down routine tonight for better recovery.
          </p>
        </div>
      </div>

      {/* Floating pills */}
      <FloatPill className="-left-6 top-8 animate-float" icon={<Pill className="h-4 w-4 text-primary" />}>Refill in 3 days</FloatPill>
      <FloatPill className="-right-4 top-1/3 animate-float [animation-delay:1.5s]" icon={<Bell className="h-4 w-4 text-warning" />}>Appt at 4:30 PM</FloatPill>
      <FloatPill className="-left-4 bottom-10 animate-float [animation-delay:0.75s]" icon={<Stethoscope className="h-4 w-4 text-success" />}>Dr. Iyer, cardiology</FloatPill>
    </div>
  );
}

function MiniCard({ icon, label, value, unit }: { icon: React.ReactNode; label: string; value: string; unit: string }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-card/70 p-4 backdrop-blur">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">{icon}{label}</div>
      <div className="mt-2 flex items-baseline gap-1">
        <span className="text-2xl font-bold">{value}</span>
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}

function FloatPill({ children, icon, className = "" }: { children: React.ReactNode; icon: React.ReactNode; className?: string }) {
  return (
    <div className={`glass absolute flex items-center gap-2 rounded-full px-3 py-2 text-xs font-medium shadow-soft ${className}`}>
      {icon}{children}
    </div>
  );
}

function TrustBar() {
  const logos = ["Mayo Health", "Apollo Care", "Cleveland+", "Stanford Med", "Kaiser", "NHS Partner"];
  return (
    <section className="border-y border-border/60 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 py-6">
        <p className="text-center text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Trusted by clinicians at world-class institutions
        </p>
        <div className="mt-4 grid grid-cols-2 gap-4 text-center text-sm font-semibold text-muted-foreground/80 sm:grid-cols-3 md:grid-cols-6">
          {logos.map((l) => <div key={l} className="tracking-tight">{l}</div>)}
        </div>
      </div>
    </section>
  );
}

const featureList = [
  { icon: Brain, title: "AI Health Intelligence", desc: "Symptom triage, risk scoring, and personalized guidance grounded in clinical evidence.", tint: "from-primary/20 to-primary/0" },
  { icon: FileText, title: "Digital Medical Vault", desc: "All your prescriptions, labs, and scans — organized, searchable, and shareable in seconds.", tint: "from-secondary/20 to-secondary/0" },
  { icon: HeartPulse, title: "Continuous Monitoring", desc: "Live sync with wearables to catch early warning signs before they become emergencies.", tint: "from-accent/20 to-accent/0" },
  { icon: Phone, title: "Emergency SOS", desc: "One tap alerts contacts and the nearest hospital with your full medical context.", tint: "from-destructive/20 to-destructive/0" },
  { icon: Sparkles, title: "Personalized Wellness", desc: "Nutrition, movement, and sleep plans that adapt to your body and your goals.", tint: "from-warning/20 to-warning/0" },
  { icon: MessageCircle, title: "Mental Health Companion", desc: "Private CBT-informed check-ins, mood tracking, and licensed-therapist matching.", tint: "from-primary/20 to-secondary/0" },
];

function Features() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading eyebrow="Platform" title="One companion. Every part of your care." subtitle="From daily prevention to critical moments, MediVerse AI works quietly in the background — and shows up exactly when you need it." />
      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {featureList.map((f) => (
          <div key={f.title} className="group hover-lift relative overflow-hidden rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
            <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${f.tint} opacity-70`} />
            <div className="relative">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-elegant">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              <div className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition group-hover:opacity-100">
                Explore <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { icon: Users, title: "Create your profile", desc: "Add your history, goals, and connect your wearables in under 2 minutes." },
    { icon: Brain, title: "MediVerse learns you", desc: "Our clinical AI builds a personal baseline and identifies your key risk vectors." },
    { icon: HeartPulse, title: "Live guidance", desc: "Get daily nudges, medicine reminders, and proactive check-ins tailored to your day." },
    { icon: ShieldCheck, title: "Care when it matters", desc: "Book doctors, escalate emergencies, and share full context in one tap." },
  ];
  return (
    <section className="relative bg-muted/40 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="How it works" title="From onboarding to outcomes in minutes." subtitle="A calm, guided flow that turns your health data into confident action." />
        <div className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.title} className="relative rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
              <div className="absolute -top-3 left-6 rounded-full bg-gradient-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground shadow-elegant">Step {i + 1}</div>
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/10 text-primary">
                <s.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  const items = [
    { icon: LineChart, title: "Actionable insights", desc: "Understand trends across sleep, activity, glucose, and mood — with clinician-grade context." },
    { icon: Zap, title: "Faster, smarter care", desc: "Skip the paperwork. Share your vault with any provider in one secure link." },
    { icon: Lock, title: "Privacy by design", desc: "Zero-knowledge encryption. You decide who sees what, and for how long." },
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid items-start gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading align="left" eyebrow="Why MediVerse" title="Care that finally feels calm, connected, and personal." subtitle="We reimagined the health experience from the ground up — starting with how it feels to open the app." />
          <div className="mt-8 flex flex-wrap gap-2">
            {["Preventive", "Diagnostic", "Chronic care", "Mental wellness", "Emergency"].map((t) => (
              <span key={t} className="rounded-full border border-border/60 bg-card px-3 py-1 text-xs font-medium text-muted-foreground">{t}</span>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          {items.map((b) => (
            <div key={b.title} className="hover-lift flex items-start gap-4 rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground">
                <b.icon className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold">{b.title}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const t = [
    { name: "Dr. Anika Rao", role: "Cardiologist, Apollo", quote: "MediVerse gives me a longitudinal view of my patients I could never get from a 15-minute consult." },
    { name: "Marcus Lee", role: "Patient · Type 2 diabetes", quote: "The nudges are gentle but they work. My A1C dropped by 0.9 in four months." },
    { name: "Priya S.", role: "Caregiver", quote: "I finally have peace of mind about my dad. The SOS alone is worth it — but the daily check-ins made the biggest difference." },
  ];
  return (
    <section className="bg-muted/40 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Loved by patients and clinicians" title="Real people. Real outcomes." />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {t.map((x) => (
            <div key={x.name} className="hover-lift rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
              <div className="flex gap-1 text-warning">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="mt-4 text-sm leading-relaxed">"{x.quote}"</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-primary text-xs font-bold text-primary-foreground">
                  {x.name.split(" ").map((n) => n[0]).join("").slice(0,2)}
                </div>
                <div>
                  <div className="text-sm font-semibold">{x.name}</div>
                  <div className="text-xs text-muted-foreground">{x.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    { q: "Is MediVerse AI a replacement for my doctor?", a: "No. MediVerse is a companion that helps you make sense of your health and prepare for better conversations with real clinicians." },
    { q: "How is my data protected?", a: "All records are encrypted end-to-end. You control every share and can revoke access at any time. We're HIPAA-aware and pursuing SOC 2." },
    { q: "Which devices do you integrate with?", a: "Apple Health, Google Fit, Fitbit, Oura, Withings, Dexcom, and more. New integrations ship every month." },
    { q: "Do you support family accounts?", a: "Yes. Add up to 5 dependents including elders and children, with role-based visibility." },
    { q: "How much does it cost?", a: "MediVerse is free to start. Premium unlocks unlimited AI Copilot, family plans, and priority provider matching." },
  ];
  return (
    <section className="mx-auto max-w-4xl px-6 py-24">
      <SectionHeading eyebrow="FAQ" title="Answers, before you ask." />
      <Accordion type="single" collapsible className="mt-10 space-y-3">
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`i${i}`} className="rounded-2xl border border-border/60 bg-card px-5 shadow-soft">
            <AccordionTrigger className="py-4 text-left text-base font-semibold hover:no-underline">{f.q}</AccordionTrigger>
            <AccordionContent className="pb-5 text-sm text-muted-foreground">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24">
      <div className="relative overflow-hidden rounded-[2rem] border border-border/60 p-10 md:p-16 shadow-elegant">
        <div className="absolute inset-0 -z-10 bg-gradient-hero" />
        <div className="relative grid items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight md:text-5xl">Your health, <span className="gradient-text">reimagined.</span></h2>
            <p className="mt-4 max-w-lg text-muted-foreground">Join thousands taking control of their health with an intelligent companion built by clinicians and engineers who care.</p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link to="/dashboard"><Button size="lg" className="rounded-full bg-gradient-primary text-primary-foreground shadow-elegant px-6">Try MediVerse free</Button></Link>
            <Link to="/contact"><Button size="lg" variant="outline" className="rounded-full px-6">Talk to our team</Button></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, subtitle, align = "center" }: { eyebrow?: string; title: string; subtitle?: string; align?: "center" | "left" }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left"}>
      {eyebrow && <span className="text-xs font-semibold uppercase tracking-widest text-primary">{eyebrow}</span>}
      <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-muted-foreground">{subtitle}</p>}
    </div>
  );
}
