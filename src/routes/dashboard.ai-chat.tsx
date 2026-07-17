import { createFileRoute } from "@tanstack/react-router";
import { MessageSquare, Send, Sparkles, Paperclip, Mic, Bot, User, HeartPulse, Utensils, Pill, Brain } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/dashboard/ai-chat")({
  component: AIChatPage,
});

type Msg = { from: "user" | "ai"; text: string; time: string };

const seed: Msg[] = [
  { from: "ai", text: "Hi Arjun — I've reviewed your latest vitals. Your resting HR is trending up 4% this week. How are you feeling?", time: "9:12 AM" },
  { from: "user", text: "A bit tired. Slept 6 hours last night.", time: "9:13 AM" },
  { from: "ai", text: "That matches the trend. I'd suggest 20 minutes of Zone 2 cardio and a caffeine cut-off by 2 PM. Want me to add a wind-down routine at 10 PM?", time: "9:13 AM" },
];

const suggestions = [
  { icon: HeartPulse, label: "Explain my heart trend" },
  { icon: Utensils, label: "Plan a diabetic-friendly dinner" },
  { icon: Pill, label: "Any interactions with ibuprofen?" },
  { icon: Brain, label: "Guided breathing for anxiety" },
];

function AIChatPage() {
  const [msgs, setMsgs] = useState<Msg[]>(seed);
  const [text, setText] = useState("");

  const send = (t: string) => {
    if (!t.trim()) return;
    const now = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    setMsgs((m) => [...m, { from: "user", text: t, time: now }]);
    setText("");
    setTimeout(() => {
      setMsgs((m) => [...m, { from: "ai", text: "Got it — analyzing your history and vitals to answer that…", time: now }]);
    }, 500);
  };

  return (
    <div className="grid gap-4 lg:grid-cols-4">
      <div className="rounded-3xl border border-border/60 bg-card p-5 shadow-soft lg:col-span-1">
        <div className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-elegant">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <div className="text-sm font-semibold">MediVerse Copilot</div>
            <div className="text-xs text-success">● Online</div>
          </div>
        </div>
        <div className="mt-5 text-xs font-medium uppercase tracking-widest text-muted-foreground">Recent chats</div>
        <div className="mt-2 space-y-1">
          {["Sleep debt this week", "Metformin timing", "Post-run recovery", "Anxiety before flights"].map((c, i) => (
            <button key={c} className={`w-full rounded-xl px-3 py-2 text-left text-sm transition ${i === 0 ? "bg-muted font-medium" : "hover:bg-muted/60 text-muted-foreground"}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col rounded-3xl border border-border/60 bg-card shadow-soft lg:col-span-3 min-h-[600px]">
        <div className="flex items-center justify-between border-b border-border/60 p-5">
          <div className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-primary" />
            <div className="font-semibold">AI Health Copilot</div>
          </div>
          <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">Context: Cardio, Sleep, Diet</span>
        </div>

        <div className="flex-1 space-y-4 overflow-auto p-5">
          {msgs.map((m, i) => (
            <div key={i} className={`flex gap-3 ${m.from === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-2xl ${m.from === "user" ? "bg-secondary text-secondary-foreground" : "bg-gradient-primary text-primary-foreground shadow-elegant"}`}>
                {m.from === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
              </div>
              <div className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm ${m.from === "user" ? "bg-gradient-primary text-primary-foreground" : "bg-muted"}`}>
                <div>{m.text}</div>
                <div className={`mt-1 text-[10px] ${m.from === "user" ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{m.time}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-border/60 p-4">
          <div className="mb-3 flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <button key={s.label} onClick={() => send(s.label)} className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-muted/60 px-3 py-1.5 text-xs hover:bg-accent/40 transition">
                <s.icon className="h-3 w-3" />{s.label}
              </button>
            ))}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(text); }} className="flex items-center gap-2 rounded-full border border-border/60 bg-muted/60 pl-2 pr-1 py-1">
            <button type="button" aria-label="Attach" className="grid h-8 w-8 place-items-center rounded-full hover:bg-accent/40 transition"><Paperclip className="h-4 w-4" /></button>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask about symptoms, meds, reports…" className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
            <button type="button" aria-label="Voice" className="grid h-8 w-8 place-items-center rounded-full hover:bg-accent/40 transition"><Mic className="h-4 w-4" /></button>
            <button type="submit" aria-label="Send" className="grid h-9 w-9 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-elegant">
              <Send className="h-4 w-4" />
            </button>
          </form>
          <p className="mt-2 text-center text-[10px] text-muted-foreground">Copilot provides informational insights, not medical diagnosis.</p>
        </div>
      </div>
    </div>
  );
}
