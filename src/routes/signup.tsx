import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Activity } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Create account — MediVerse AI" },
      { name: "description", content: "Create your MediVerse AI account and start your personalized care journey." },
    ],
  }),
  component: Signup,
});

function Signup() {
  const navigate = useNavigate();
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-hero" />
      <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-10">
        <Link to="/" className="mb-8 flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary shadow-glow">
            <Activity className="h-5 w-5 text-white" />
          </span>
          <span className="text-lg font-bold">MediVerse<span className="gradient-text"> AI</span></span>
        </Link>
        <div className="glass rounded-3xl p-8 shadow-elegant">
          <h1 className="text-2xl font-bold tracking-tight">Create your account</h1>
          <p className="mt-1 text-sm text-muted-foreground">Free to start. Cancel anytime.</p>
          <form
            onSubmit={(e) => { e.preventDefault(); toast.success("Account created"); navigate({ to: "/dashboard" }); }}
            className="mt-6 grid gap-4"
          >
            <div className="grid gap-2"><Label>Full name</Label><Input required placeholder="Jane Doe" className="rounded-xl" /></div>
            <div className="grid gap-2"><Label>Email</Label><Input required type="email" placeholder="you@example.com" className="rounded-xl" /></div>
            <div className="grid gap-2"><Label>Password</Label><Input required type="password" placeholder="At least 8 characters" className="rounded-xl" /></div>
            <Button type="submit" className="rounded-full bg-gradient-primary text-primary-foreground shadow-elegant">Create account</Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have one? <Link to="/login" className="text-primary font-medium hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
