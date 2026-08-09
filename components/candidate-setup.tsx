"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Wordmark } from "@/components/brand"
import { cn } from "@/lib/utils"
import {
  ROLES,
  DIFFICULTIES,
  SAMPLE_PROFILES,
  type CandidateSetup,
  type Difficulty,
} from "@/lib/interview"
import { ArrowLeft, ArrowRight, Check, FileText, UserRound, Wand2 } from "lucide-react"

export function CandidateSetupView({
  onBack,
  onBegin,
}: {
  onBack: () => void
  onBegin: (setup: CandidateSetup) => void
}) {
  const [name, setName] = useState("")
  const [roleId, setRoleId] = useState(ROLES[0].id)
  const [difficulty, setDifficulty] = useState<Difficulty>("mid")
  const [resume, setResume] = useState("")

  function loadProfile(p: (typeof SAMPLE_PROFILES)[number]) {
    setName(p.name)
    setRoleId(p.suggestedRole)
    setResume(p.resume)
  }

  return (
    <div className="mx-auto min-h-dvh max-w-3xl px-6 pb-24">
      <header className="flex items-center justify-between py-6">
        <Wordmark />
        <Button variant="ghost" size="sm" onClick={onBack} className="gap-1.5 text-muted-foreground">
          <ArrowLeft className="size-4" />
          Back
        </Button>
      </header>

      <div className="mb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">Step 1 · Setup</p>
        <h1 className="mt-2 text-balance text-3xl font-semibold tracking-tight">
          Configure your interview
        </h1>
        <p className="mt-2 text-pretty text-muted-foreground">
          Tell the agent who you are and what you&apos;re targeting. It tailors questions to your role,
          level, and background.
        </p>
      </div>

      {/* Quick-load synthetic profiles */}
      <div className="mb-8 rounded-xl border border-border bg-card/60 p-4">
        <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
          <Wand2 className="size-3.5 text-primary" />
          <span className="font-mono">Quick-load a sample cohort profile</span>
        </div>
        <div className="grid gap-2 sm:grid-cols-3">
          {SAMPLE_PROFILES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => loadProfile(p)}
              className="group rounded-lg border border-border bg-background p-3 text-left transition-colors hover:border-primary/60"
            >
              <p className="text-sm font-medium">{p.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{p.headline}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Name */}
      <div className="mb-8 space-y-2">
        <Label htmlFor="name" className="flex items-center gap-2">
          <UserRound className="size-4 text-muted-foreground" />
          Your name
        </Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Alex Rivera"
          className="max-w-sm"
        />
      </div>

      {/* Role selection */}
      <div className="mb-8">
        <Label className="mb-3 block">Target role</Label>
        <div className="grid gap-3 sm:grid-cols-2">
          {ROLES.map((r) => {
            const active = r.id === roleId
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setRoleId(r.id)}
                className={cn(
                  "relative rounded-xl border p-4 text-left transition-colors",
                  active
                    ? "border-primary bg-primary/10"
                    : "border-border bg-card/60 hover:border-primary/40",
                )}
              >
                {active && (
                  <span className="absolute right-3 top-3 inline-flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-3" />
                  </span>
                )}
                <p className="font-medium">{r.title}</p>
                <p className="mt-0.5 font-mono text-xs text-primary">{r.focus}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.description}</p>
              </button>
            )
          })}
        </div>
      </div>

      {/* Difficulty */}
      <div className="mb-8">
        <Label className="mb-3 block">Interview level</Label>
        <div className="grid gap-3 sm:grid-cols-3">
          {DIFFICULTIES.map((d) => {
            const active = d.id === difficulty
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setDifficulty(d.id)}
                className={cn(
                  "rounded-xl border p-4 text-left transition-colors",
                  active
                    ? "border-primary bg-primary/10"
                    : "border-border bg-card/60 hover:border-primary/40",
                )}
              >
                <p className="font-medium">{d.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{d.hint}</p>
              </button>
            )
          })}
        </div>
      </div>

      {/* Resume */}
      <div className="mb-10 space-y-2">
        <Label htmlFor="resume" className="flex items-center gap-2">
          <FileText className="size-4 text-muted-foreground" />
          Background / resume
          <span className="font-mono text-xs font-normal text-muted-foreground">(optional)</span>
        </Label>
        <Textarea
          id="resume"
          value={resume}
          onChange={(e) => setResume(e.target.value)}
          placeholder="Paste your resume or a few sentences about your projects, tools, and what you've built during the cohort. The agent uses this to personalize questions."
          rows={6}
        />
      </div>

      <div className="flex items-center justify-between gap-4">
        <p className="font-mono text-xs text-muted-foreground">
          The agent will ask 8+ adaptive questions across 4+ curriculum days.
        </p>
        <Button
          size="lg"
          className="group h-12 shrink-0 gap-2 px-6"
          onClick={() => onBegin({ name, roleId, difficulty, resume })}
        >
          Begin interview
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Button>
      </div>
    </div>
  )
}
