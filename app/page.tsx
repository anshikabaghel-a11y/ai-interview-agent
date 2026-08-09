"use client"

import { useState } from "react"
import { Landing } from "@/components/landing"
import { CandidateSetupView } from "@/components/candidate-setup"
import { InterviewChat } from "@/components/interview-chat"
import { EvaluationDashboard } from "@/components/evaluation-dashboard"
import { Button } from "@/components/ui/button"
import { Wordmark } from "@/components/brand"
import type { CandidateSetup } from "@/lib/interview"
import type { Evaluation } from "@/lib/evaluation"
import { AlertTriangle, Loader2 } from "lucide-react"

type Stage = "landing" | "setup" | "interview" | "evaluating" | "dashboard"

export default function Page() {
  const [stage, setStage] = useState<Stage>("landing")
  const [setup, setSetup] = useState<CandidateSetup | null>(null)
  const [evaluation, setEvaluation] = useState<Evaluation | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function runEvaluation(transcript: string, activeSetup: CandidateSetup) {
    setStage("evaluating")
    setError(null)
    try {
      const res = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript, setup: activeSetup }),
      })
      if (!res.ok) throw new Error("Evaluation request failed")
      const data = (await res.json()) as Evaluation
      setEvaluation(data)
      setStage("dashboard")
    } catch (e) {
      console.log("[v0] evaluation error:", e instanceof Error ? e.message : e)
      setError("We couldn't generate your evaluation. Please try again.")
    }
  }

  function restart() {
    setSetup(null)
    setEvaluation(null)
    setError(null)
    setStage("landing")
  }

  if (stage === "landing") {
    return <Landing onStart={() => setStage("setup")} />
  }

  if (stage === "setup") {
    return (
      <CandidateSetupView
        onBack={() => setStage("landing")}
        onBegin={(s) => {
          setSetup(s)
          setStage("interview")
        }}
      />
    )
  }

  if (stage === "interview" && setup) {
    return <InterviewChat setup={setup} onComplete={(t) => runEvaluation(t, setup)} />
  }

  if (stage === "evaluating") {
    return (
      <div className="grid min-h-dvh place-items-center px-6">
        <div className="w-full max-w-sm text-center">
          <Wordmark className="justify-center" />
          {error ? (
            <div className="mt-8">
              <div className="mx-auto flex size-12 items-center justify-center rounded-full border border-destructive/40 bg-destructive/10 text-destructive">
                <AlertTriangle className="size-5" />
              </div>
              <p className="mt-4 text-sm text-muted-foreground">{error}</p>
              <div className="mt-5 flex justify-center gap-2">
                <Button variant="outline" onClick={restart}>
                  Start over
                </Button>
                {setup && (
                  <Button onClick={() => setStage("interview")}>Back to interview</Button>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-10">
              <Loader2 className="mx-auto size-8 animate-spin text-primary" />
              <p className="mt-5 font-medium">Scoring your interview…</p>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Analyzing your answers, mapping topics to the curriculum, and building your report.
              </p>
            </div>
          )}
        </div>
      </div>
    )
  }

  if (stage === "dashboard" && evaluation && setup) {
    return <EvaluationDashboard evaluation={evaluation} setup={setup} onRestart={restart} />
  }

  return null
}
