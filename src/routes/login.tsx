import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Activity } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — MediVerse AI" },
      { name: "description", content: "Sign in to your MediVerse AI account." },
    ],
  }),
  component: Login,
});

function Login() {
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
          <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
          <p className="mt-1 text-sm text-muted-foreground">Sign in to continue your care journey.</p>
          <form
            onSubmit={(e) => { e.preventDefault(); toast.success("Signed in"); navigate({ to: "/dashboard" }); }}
            className="mt-6 grid gap-4"
          >
            <div className="grid gap-2"><Label>Email</Label><Input required type="email" placeholder="you@example.com" className="rounded-xl" /></div>
            <div className="grid gap-2"><Label>Password</Label><Input required type="password" placeholder="••••••••" className="rounded-xl" /></div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-muted-foreground"><input type="checkbox" className="rounded" /> Remember me</label>
              <a href="#" className="text-primary hover:underline">Forgot password?</a>
            </div>
            <Button type="submit" className="rounded-full bg-gradient-primary text-primary-foreground shadow-elegant">Sign in</Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            New to MediVerse? <Link to="/signup" className="text-primary font-medium hover:underline">Create account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
