"use client"

import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts"
import { Button } from "@/components/ui/button"
import { Wordmark } from "@/components/brand"
import { cn } from "@/lib/utils"
import { getDay, moduleName } from "@/lib/curriculum"
import { roleById, type CandidateSetup } from "@/lib/interview"
import type { Evaluation } from "@/lib/evaluation"
import { ArrowUpRight, Check, RotateCcw, TrendingDown, TrendingUp } from "lucide-react"

const SHORT: Record<string, string> = {
  "Conceptual Depth": "Concepts",
  "Practical Application": "Applied",
  "Problem Solving": "Problem Solving",
  Communication: "Comms",
  "Curriculum Breadth": "Breadth",
}

function scoreColor(score: number): string {
  if (score >= 80) return "var(--success)"
  if (score >= 60) return "var(--primary)"
  if (score >= 40) return "var(--warning)"
  return "var(--destructive)"
}

const VERDICT_TONE: Record<string, string> = {
  "Strong Hire": "text-success border-success/40 bg-success/10",
  Hire: "text-success border-success/40 bg-success/10",
  "Lean Hire": "text-primary border-primary/40 bg-primary/10",
  Borderline: "text-warning border-warning/40 bg-warning/10",
  "Needs Development": "text-destructive border-destructive/40 bg-destructive/10",
}

function ScoreRing({ score }: { score: number }) {
  const color = scoreColor(score)
  return (
    <div className="relative grid size-40 place-items-center">
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: `conic-gradient(${color} ${score * 3.6}deg, var(--secondary) 0deg)`,
        }}
      />
      <div className="absolute  inset-2.5 rounded-full bg-card" />
      <div className="relative text-center">
        <span className="font-mono text-4xl font-semibold" style={{ color }}>
          {score}
        </span>
        <span className="block text-xs text-muted-foreground">/ 100</span>
      </div>
    </div>
  )
}

export function EvaluationDashboard({
  evaluation,
  setup,
  onRestart,
}: {
  evaluation: any
  setup: CandidateSetup
  onRestart: () => void
}) {
  const role = roleById(setup.roleId)
  const radarData = evaluation.competencies.map((c:any) => ({
    name: SHORT[c.name] ?? c.name,
    full: c.name,
    score: c.score,
  }))

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border py-4">
        <Wordmark />
        <Button variant="outline" size="sm" onClick={onRestart} className="gap-1.5">
          <RotateCcw className="size-4" />
          New interview
        </Button>
      </header>

      <div className="py-8">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">
          Evaluation report
        </p>
        <h1 className="mt-2 text-balance text-3xl font-semibold tracking-tight">
          {setup.name || "Candidate"} · {role?.title}
        </h1>
        <p className="mt-1 font-mono text-sm text-muted-foreground">
          {setup.difficulty} level · {evaluation.topicBreakdown.length} topics assessed
        </p>
      </div>

      {/* Top: score + summary + radar */}
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Overall score */}
        <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-border bg-card/60 p-6">
          <ScoreRing score={evaluation.overallScore} />
          <span
            className={cn(
              "rounded-full border px-3 py-1 text-sm font-medium",
              VERDICT_TONE[evaluation.verdict] ?? "border-border",
            )}
          >
            {evaluation.verdict}
          </span>
        </div>

        {/* Summary */}
        <div className="flex flex-col justify-center rounded-2xl border border-border bg-card/60 p-6 lg:col-span-1">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Assessment
          </p>
          <p className="mt-3 text-balance text-lg font-medium leading-snug">
            {evaluation.headline}
          </p>
          <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
            {evaluation.summary}
          </p>
        </div>

        {/* Radar */}
        <div className="rounded-2xl border border-border bg-card/60 p-4">
          <p className="px-2 pt-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Competency profile
          </p>
          <ResponsiveContainer width="100%" height={230}>
            <RadarChart data={radarData} outerRadius="72%">
              <PolarGrid stroke="var(--border)" />
              <PolarAngleAxis
                dataKey="name"
                tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
              />
              <Radar
                dataKey="score"
                stroke="var(--primary)"
                fill="var(--primary)"
                fillOpacity={0.3}
                strokeWidth={2}
                dot
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Strengths + weaknesses */}
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-border bg-card/60 p-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="size-4 text-success" />
            <h2 className="font-medium">Key strengths</h2>
          </div>
          <ul className="mt-4 space-y-4">
            {evaluation.strengths.map((s:any, i:number) => (
              <li key={i} className="border-l-2 border-success/50 pl-3">
                <p className="text-sm font-medium">{s.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-border bg-card/60 p-6">
          <div className="flex items-center gap-2">
            <TrendingDown className="size-4 text-warning" />
            <h2 className="font-medium">Weak points</h2>
          </div>
          <ul className="mt-4 space-y-4">
            {evaluation.weaknesses.map((w: any, i:number) => (
              <li key={i} className="border-l-2 border-warning/50 pl-3">
                <p className="text-sm font-medium">{w.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{w.detail}</p>
                <p className="mt-1.5 flex items-start gap-1.5 text-xs text-primary">
                  <ArrowUpRight className="mt-0.5 size-3.5 shrink-0" />
                  {w.recommendation}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Topic breakdown */}
      <section className="mt-4 rounded-2xl border border-border bg-card/60 p-6">
        <h2 className="font-medium">Topic breakdown</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Scores mapped to the curriculum days covered during your interview.
        </p>
        <div className="mt-5 space-y-4">
          {evaluation.topicBreakdown
            .slice()
            .sort((a:any, b:any) => a.day - b.day)
            .map((t:any, i:number) => {
              const day = getDay(t.day)
              return (
                <div key={i} className="grid gap-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-xs text-primary">D{t.day}</span>
                      <span className="text-sm font-medium">{t.topic}</span>
                      {day && (
                        <span className="font-mono text-xs text-muted-foreground">
                          {moduleName(day.module)}
                        </span>
                      )}
                    </div>
                    <span
                      className="font-mono text-sm font-semibold"
                      style={{ color: scoreColor(t.score) }}
                    >
                      {t.score}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${t.score}%`, background: scoreColor(t.score) }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">{t.comment}</p>
                </div>
              )
            })}
        </div>
      </section>

      {/* Recommended focus */}
      <section className="mt-4 rounded-2xl border border-primary/30 bg-primary/[0.07] p-6">
        <h2 className="font-medium">Recommended focus</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Where to spend your next study sessions before the real interview.
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {evaluation.recommendedFocus.map((f:string, i:number) => (
            <li
              key={i}
              className="flex items-start gap-2 rounded-lg border border-border bg-card px-3 py-2.5 text-sm"
            >
              <span className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                <Check className="size-3" />
              </span>
              {f}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-8 flex justify-center">
        <Button size="lg" onClick={onRestart} className="gap-2">
          <RotateCcw className="size-4" />
          Run another interview
        </Button>
      </div>
    </div>
  )
}
