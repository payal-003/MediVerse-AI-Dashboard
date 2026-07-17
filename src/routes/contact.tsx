import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — MediVerse AI" },
      { name: "description", content: "Talk to the MediVerse AI team about partnerships, press, or product support." },
      { property: "og:title", content: "Contact MediVerse AI" },
      { property: "og:description", content: "We'd love to hear from you." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">Contact</span>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">Let's talk about <span className="gradient-text">your care.</span></h1>
            <p className="mt-4 text-muted-foreground">Partnerships, press, or just curious? Drop us a note — we usually reply within a day.</p>
            <div className="mt-8 space-y-4 text-sm">
              <div className="flex items-center gap-3"><Mail className="h-4 w-4 text-primary" /> hello@mediverse.ai</div>
              <div className="flex items-center gap-3"><Phone className="h-4 w-4 text-primary" /> +1 (415) 555-0132</div>
              <div className="flex items-center gap-3"><MapPin className="h-4 w-4 text-primary" /> San Francisco · Bengaluru</div>
            </div>
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); toast.success("Message sent — we'll be in touch soon."); }}
            className="glass rounded-3xl p-6 shadow-elegant"
          >
            <div className="grid gap-4">
              <div className="grid gap-2"><Label>Full name</Label><Input required placeholder="Jane Doe" className="rounded-xl" /></div>
              <div className="grid gap-2"><Label>Email</Label><Input required type="email" placeholder="jane@company.com" className="rounded-xl" /></div>
              <div className="grid gap-2"><Label>Message</Label><Textarea required rows={5} placeholder="Tell us a bit about what you're looking for..." className="rounded-xl" /></div>
              <Button type="submit" className="rounded-full bg-gradient-primary text-primary-foreground shadow-elegant">Send message</Button>
            </div>
          </form>
        </div>
      </section>
      <Footer />
    </div>
  );
}
