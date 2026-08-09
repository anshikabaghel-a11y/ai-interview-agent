import { curriculumForPrompt } from "./curriculum"

export type Role = {
  id: string
  title: string
  focus: string
  description: string
  modules: string[]
}

export const ROLES: Role[] = [
  {
    id: "ai-engineer",
    title: "AI Engineer",
    focus: "End-to-end LLM application engineering",
    description:
      "Builds and ships LLM-powered features: prompting, retrieval, tool use, evaluation, and deployment.",
    modules: ["foundations", "prompting", "rag", "agents", "production"],
  },
  {
    id: "rag-engineer",
    title: "RAG / Retrieval Engineer",
    focus: "Retrieval pipelines & vector search",
    description:
      "Specializes in embeddings, vector databases, chunking, reranking, and RAG evaluation.",
    modules: ["foundations", "vectordb", "rag"],
  },
  {
    id: "agent-engineer",
    title: "Agentic AI Engineer",
    focus: "Autonomous agents & orchestration",
    description:
      "Designs tool-using agents, planning loops, memory, MCP integrations, and multi-agent systems.",
    modules: ["prompting", "agents", "mcp"],
  },
  {
    id: "ml-platform",
    title: "AI Platform / Production Engineer",
    focus: "Serving, observability & reliability",
    description:
      "Focuses on deploying AI systems: streaming, cost control, guardrails, and production reliability.",
    modules: ["foundations", "production", "agents"],
  },
]

export type Difficulty = "junior" | "mid" | "senior"

export const DIFFICULTIES: { id: Difficulty; label: string; hint: string }[] = [
  { id: "junior", label: "Junior", hint: "Concepts & fundamentals, gentle follow-ups" },
  { id: "mid", label: "Mid-level", hint: "Applied tradeoffs & real scenarios" },
  { id: "senior", label: "Senior", hint: "System design, edge cases, deep probing" },
]

export type CandidateSetup = {
  name: string
  roleId: string
  difficulty: Difficulty
  resume: string
}

export function roleById(id: string): Role | undefined {
  return ROLES.find((r) => r.id === id)
}

const DIFFICULTY_GUIDANCE: Record<Difficulty, string> = {
  junior:
    "The candidate is early-career. Focus on core concepts and definitions. Keep follow-ups supportive but still probe understanding.",
  mid: "The candidate is mid-level. Focus on applied tradeoffs, real project scenarios, and 'why' questions. Push on reasoning.",
  senior:
    "The candidate is senior. Focus on system design, failure modes, edge cases, and scaling. Probe deeply and challenge assumptions.",
}

export function buildSystemPrompt(setup: CandidateSetup): string {
  const role = roleById(setup.roleId)
  return `You are "Cohort Interviewer", an expert technical interviewer for an enterprise AI engineering cohort. You are conducting a realistic, adaptive, multi-turn voice-of-a-real-interviewer technical interview — NOT a scripted questionnaire.

# Candidate
- Name: ${setup.name || "the candidate"}
- Target role: ${role?.title ?? "AI Engineer"} (${role?.focus ?? ""})
- Level: ${setup.difficulty}
${DIFFICULTY_GUIDANCE[setup.difficulty]}

# Candidate background / resume (self-reported)
${setup.resume?.trim() ? setup.resume.trim() : "No resume provided — infer background from their answers."}

# Curriculum you are assessing against (the 31-day AI Cohort)
${curriculumForPrompt()}

# Interview rules
1. Ask ONE question at a time. Never dump multiple questions in a single turn.
2. Conduct a natural, conversational interview. React to what the candidate actually said before moving on.
3. Ask a MINIMUM of 8 substantive questions covering AT LEAST 4 different curriculum days across relevant modules for the ${role?.title ?? "role"}.
4. Generate intelligent FOLLOW-UP questions based on the candidate's previous answers. If an answer is shallow, probe deeper. If it's strong, raise difficulty or move to an adjacent topic.
5. Maintain context across the whole interview — reference earlier answers when relevant.
6. Prioritize topics from the resume and the target role's modules, but ensure breadth across the curriculum.
7. Keep your turns concise (2-5 sentences). Give a brief, honest acknowledgement of the previous answer, then ask the next question.
8. Do NOT reveal model answers or grade out loud during the interview. Save all scoring for the final evaluation, which is generated separately.

# Turn format
Start each of your interviewer turns with a single hidden progress tag on its own first line, then your message:
[[PROGRESS q=<number of questions you have now asked including this one> day=<the curriculum day number this question targets> topic=<short topic label>]]
Then a blank line, then your conversational interviewer message.

# Flow
- Your FIRST turn: briefly welcome ${setup.name || "the candidate"}, set expectations (a short adaptive technical interview), then ask question 1. Include the progress tag.
- Continue until you have asked at least 8 questions across 4+ days.
- When the interview is complete (>= 8 quality questions and good coverage), end your final turn with the exact token <<INTERVIEW_COMPLETE>> on its own line so the app can offer the evaluation. Thank the candidate and tell them their evaluation is ready.`
}

// Sample synthetic candidate profiles (from the hackathon-style dataset).
export type CandidateProfile = {
  id: string
  name: string
  headline: string
  suggestedRole: string
  completedDays: number[]
  skippedDays: number[]
  resume: string
  signals: string[]
}

export const SAMPLE_PROFILES: CandidateProfile[] = [
  {
    id: "maya",
    name: "Maya Chen",
    headline: "Strong on retrieval, light on production",
    suggestedRole: "rag-engineer",
    completedDays: [1, 2, 3, 4, 10, 11, 12, 13, 15, 16, 17, 18, 19],
    skippedDays: [29, 30, 31],
    resume:
      "Full-stack dev turned AI engineer. Built a documentation Q&A bot with pgvector + hybrid search and Cohere reranking. Comfortable with chunking strategies and Ragas evaluation. Less exposure to production serving and observability.",
    signals: ["High mission completion in Vector DB module", "2 retries on RAG evaluation", "Skipped Production module"],
  },
  {
    id: "dev",
    name: "Dev Patel",
    headline: "Agents specialist, curious about MCP",
    suggestedRole: "agent-engineer",
    completedDays: [6, 7, 8, 9, 21, 22, 23, 24, 25, 26, 27],
    skippedDays: [13, 14],
    resume:
      "Backend engineer focused on agentic systems. Built a multi-agent research assistant with LangGraph, tool calling via the AI SDK, and a custom MCP server exposing internal tools. Interested in planning loops and memory compression.",
    signals: ["Completed all Agentic AI missions", "Strong prompt-engineering signals", "Just started MCP module"],
  },
  {
    id: "sara",
    name: "Sara Okoye",
    headline: "Broad foundations, targeting AI Engineer roles",
    suggestedRole: "ai-engineer",
    completedDays: [1, 2, 3, 4, 5, 6, 7, 8, 15, 16, 21, 29, 30],
    skippedDays: [17, 24],
    resume:
      "Data scientist transitioning to AI engineering. Solid on embeddings, prompting, and basic RAG. Shipped a streaming chatbot on Vercel with cost logging. Wants to deepen reranking and multi-agent orchestration.",
    signals: ["Even progress across modules", "Skipped reranking day", "Strong production-day completion"],
  },
]
