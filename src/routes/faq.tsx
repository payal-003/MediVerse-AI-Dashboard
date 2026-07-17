import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — MediVerse AI" },
      { name: "description", content: "Answers about MediVerse AI: privacy, pricing, integrations, and how the platform supports your care." },
      { property: "og:title", content: "MediVerse AI · Frequently asked questions" },
      { property: "og:description", content: "Everything you wanted to ask before signing up." },
    ],
  }),
  component: FAQPage,
});

const faqs = [
  { q: "Is MediVerse a replacement for my doctor?", a: "No — think of MediVerse as your health copilot. It prepares you for better conversations with real clinicians and can escalate to them instantly." },
  { q: "How is my data protected?", a: "Records are encrypted end-to-end with zero-knowledge storage. You control every share; access can be revoked at any time." },
  { q: "Which wearables integrate?", a: "Apple Health, Google Fit, Fitbit, Oura, Whoop, Withings, Dexcom, Libre, and more — with new integrations every month." },
  { q: "Can I add family members?", a: "Yes. Add up to 5 dependents (elders, children, partners) with clear, role-based visibility controls." },
  { q: "Is there a free plan?", a: "MediVerse is free to start. Premium unlocks unlimited AI Copilot conversations, family plans, and priority provider matching." },
  { q: "Do you support telehealth?", a: "Yes. Book video consultations with vetted specialists and share your full vault in one secure link." },
];

function FAQPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="mx-auto max-w-3xl px-6 py-24">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">FAQ</span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">Answers, <span className="gradient-text">before you ask.</span></h1>
        </div>
        <Accordion type="single" collapsible className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`i${i}`} className="rounded-2xl border border-border/60 bg-card px-5 shadow-soft">
              <AccordionTrigger className="py-4 text-left text-base font-semibold hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="pb-5 text-sm text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
      <Footer />
    </div>
  );
}
