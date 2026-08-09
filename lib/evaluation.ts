import { z } from "zod"

export const COMPETENCIES = [
  "Conceptual Depth",
  "Practical Application",
  "Problem Solving",
  "Communication",
  "Curriculum Breadth",
] as const

export const VERDICTS = ["Strong Hire", "Hire", "Lean Hire", "Borderline", "Needs Development"] as const

export const evaluationSchema = z.object({
  overallScore: z.number().min(0).max(100).describe("Overall interview score 0-100"),
  verdict: z.enum(VERDICTS).describe("Hiring recommendation band"),
  headline: z.string().describe("One punchy sentence summarizing the candidate's performance"),
  summary: z.string().describe("2-3 sentence overall assessment referencing specific answers"),
  competencies: z
    .array(
      z.object({
        name: z.enum(COMPETENCIES).describe("Competency name"),
        score: z.number().min(0).max(100),
      }),
    )
    .length(5)
    .describe("Score for each of the 5 fixed competencies"),
  strengths: z
    .array(z.object({ title: z.string(), detail: z.string() }))
    .min(2)
    .max(4)
    .describe("Key strengths with evidence from the transcript"),
  weaknesses: z
    .array(z.object({ title: z.string(), detail: z.string(), recommendation: z.string() }))
    .min(2)
    .max(4)
    .describe("Weak points with a concrete recommendation for each"),
  topicBreakdown: z
    .array(
      z.object({
        day: z.number().describe("Curriculum day number this topic maps to"),
        topic: z.string().describe("Short topic label"),
        score: z.number().min(0).max(100),
        comment: z.string().describe("One-line assessment of this topic"),
      }),
    )
    .min(4)
    .describe("Per-topic breakdown across the curriculum days that were covered"),
  recommendedFocus: z
    .array(z.string())
    .min(2)
    .max(5)
    .describe("Specific curriculum days/topics the candidate should review next"),
})

export type Evaluation = z.infer<typeof evaluationSchema>
