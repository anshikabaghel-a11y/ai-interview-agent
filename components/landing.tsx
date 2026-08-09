"use client"

import { Button } from "@/components/ui/button"
import { Wordmark } from "@/components/brand"
import { MODULES } from "@/lib/curriculum"
import { ArrowRight, Bot, GitBranch, Gauge, MessagesSquare, Sparkles, Target } from "lucide-react"

export function Landing({ onStart }: { onStart: () => void }) {
  return (
    <div className="relative min-h-dvh overflow-hidden">
      {/* subtle grid + glow backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2  rounded-full opacity-25 blur-3x"
        style={{ 
               width: "36rem" ,
               height: "36rem",
               background: "radial-gradient(circle, var(--primary), transparent 65%)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-dvh max-w-6xl flex-col px-6">
        <header className="flex items-center justify-between py-6">
          <Wordmark />
          <div className="hidden items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs text-muted-foreground sm:flex">
            <span className="size-1.5 rounded-full bg-success" />
            <span className="font-mono">31-day AI cohort · adaptive agent</span>
          </div>
        </header>

        {/* Hero */}
        <section className="flex flex-1 flex-col items-center justify-center py-16 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground">
            <Sparkles className="size-3.5 text-primary" />
            <span>Interview practice for RAG, Vector DBs, Agents & MCP</span>
          </div>
          <h1 className="max-w-3xl text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
            Prove you can <span className="text-primary">explain</span> what you built.
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            A realistic, multi-turn technical interviewer that adapts to your answers, probes with
            intelligent follow-ups, and ends with a structured evaluation of your strengths and gaps.
          </p>
          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
            <Button size="lg" onClick={onStart} className="group h-12 gap-2 px-6 text-base">
              Start your interview
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <span className="font-mono text-xs text-muted-foreground">
              ~10 min · no account · 8+ adaptive questions
            </span>
          </div>

          {/* stat row */}
          <dl className="mt-16 grid w-full max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-xl border border-border bg-border">
            {[
              { k: "31", l: "curriculum days" },
              { k: "7", l: "core modules" },
              { k: "100%", l: "answer-adaptive" },
            ].map((s) => (
              <div key={s.l} className="bg-card px-4 py-5">
                <dt className="font-mono text-2xl font-semibold text-foreground">{s.k}</dt>
                <dd className="mt-1 text-xs text-muted-foreground">{s.l}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Feature grid */}
        <section className="grid gap-4 pb-16 md:grid-cols-3">
          {[
            {
              icon: MessagesSquare,
              title: "Conversational, not scripted",
              body: "Every question reacts to your last answer. Shallow responses get probed; strong ones raise the bar.",
            },
            {
              icon: GitBranch,
              title: "Intelligent follow-ups",
              body: "The agent maintains full context across the interview and covers 4+ curriculum days with 8+ questions.",
            },
            {
              icon: Gauge,
              title: "Structured evaluation",
              body: "Get an overall score, competency radar, per-topic breakdown, and a focused study plan.",
            },
          ].map((f) => (
            <div key={f.title} className="rounded-xl border border-border bg-card/60 p-5">
              <f.icon className="size-5 text-primary" />
              <h3 className="mt-4 font-medium">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </section>

        {/* Coverage */}
        <section className="pb-20">
          <div className="mb-4 flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
            <Target className="size-3.5" />
            <span className="font-mono">what you&apos;ll be tested on</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {MODULES.map((m) => (
              <span
                key={m.id}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm"
              >
                <Bot className="size-3.5 text-primary" />
                {m.name}
                <span className="font-mono text-xs text-muted-foreground">
                  d{m.days[0]}–{m.days[m.days.length - 1]}
                </span>
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
