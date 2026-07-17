import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — MediVerse AI" },
      { name: "description", content: "We're building the calm, intelligent healthcare companion the world deserves." },
      { property: "og:title", content: "About MediVerse AI" },
      { property: "og:description", content: "Clinicians and engineers reimagining care from the ground up." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="mx-auto max-w-4xl px-6 py-24">
        <span className="text-xs font-semibold uppercase tracking-widest text-primary">About</span>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">
          Care should feel <span className="gradient-text">personal, clear, and always-on.</span>
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">
          MediVerse AI was founded by clinicians and engineers who watched loved ones fall through the cracks of an overwhelmed
          system. We're building the health companion we wish they had — quietly intelligent, deeply human, and available whenever it's needed.
        </p>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            { k: "2.4M+", v: "Lives touched" },
            { k: "180+", v: "Countries reached" },
            { k: "4.9★", v: "App Store rating" },
          ].map((s) => (
            <div key={s.k} className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
              <div className="text-3xl font-bold gradient-text">{s.k}</div>
              <div className="mt-1 text-sm text-muted-foreground">{s.v}</div>
            </div>
          ))}
        </div>

        <div className="mt-14 space-y-6 text-muted-foreground">
          <p>We believe healthcare's future is proactive, not reactive. Our team combines physicians from Mayo, Apollo, and Stanford with engineers who've shipped calm, delightful products at Apple, Linear, and Notion.</p>
          <p>We're building MediVerse with an obsessive focus on privacy, clinical rigor, and design that makes complex health data feel simple and empowering.</p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
