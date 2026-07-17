import { Link } from "@tanstack/react-router";
import { Activity, Twitter, Github, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-muted/40">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary shadow-glow">
                <Activity className="h-5 w-5 text-white" />
              </span>
              <span className="text-lg font-bold">MediVerse<span className="gradient-text"> AI</span></span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Your AI-powered healthcare companion for prevention, treatment, and recovery — designed for real people, backed by real clinicians.
            </p>
            <div className="mt-5 flex gap-2">
              {[Twitter, Github, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="grid h-9 w-9 place-items-center rounded-full border border-border/60 text-muted-foreground hover:bg-accent/40 hover:text-foreground transition" aria-label="social">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Product" items={[
            { to: "/features", label: "Features" },
            { to: "/dashboard", label: "Dashboard" },
            { to: "/faq", label: "FAQ" },
          ]}/>
          <FooterCol title="Company" items={[
            { to: "/about", label: "About" },
            { to: "/contact", label: "Contact" },
            { to: "/login", label: "Sign in" },
          ]}/>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} MediVerse AI. Care made intelligent.</p>
          <p>HIPAA-aware · SOC 2 in progress · Not a substitute for medical advice.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { to: string; label: string }[] }) {
  return (
    <div>
      <h4 className="text-sm font-semibold">{title}</h4>
      <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
        {items.map((i) => (
          <li key={i.to}>
            <Link to={i.to} className="hover:text-foreground transition">{i.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
