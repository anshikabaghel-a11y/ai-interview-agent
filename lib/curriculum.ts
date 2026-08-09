// Synthetic 31-day AI Cohort curriculum for the hackathon interview agent.
// Structured into modules -> days, each with learning objectives and tools.

export type CurriculumDay = {
  day: number
  title: string
  module: string
  objectives: string[]
  tools: string[]
}

export type CurriculumModule = {
  id: string
  name: string
  summary: string
  days: number[]
}

export const MODULES: CurriculumModule[] = [
  {
    id: "foundations",
    name: "AI Engineering Foundations",
    summary: "LLM fundamentals, tokenization, embeddings, and evaluation basics.",
    days: [1, 2, 3, 4, 5],
  },
  {
    id: "prompting",
    name: "Prompt Engineering",
    summary: "Structured prompting, few-shot design, and output reliability.",
    days: [6, 7, 8, 9],
  },
  {
    id: "vectordb",
    name: "Vector Databases & Retrieval",
    summary: "Embeddings at scale, similarity search, indexing, and chunking.",
    days: [10, 11, 12, 13, 14],
  },
  {
    id: "rag",
    name: "Retrieval-Augmented Generation",
    summary: "End-to-end RAG pipelines, reranking, and evaluation.",
    days: [15, 16, 17, 18, 19, 20],
  },
  {
    id: "agents",
    name: "Agentic AI",
    summary: "Tool use, planning, multi-step reasoning, and orchestration.",
    days: [21, 22, 23, 24, 25],
  },
  {
    id: "mcp",
    name: "Model Context Protocol",
    summary: "MCP servers, clients, resources, and tool exposure.",
    days: [26, 27, 28],
  },
  {
    id: "production",
    name: "Deployment & Production AI",
    summary: "Serving, observability, guardrails, cost, and reliability.",
    days: [29, 30, 31],
  },
]

export const CURRICULUM: CurriculumDay[] = [
  {
    day: 1,
    module: "foundations",
    title: "How LLMs Work",
    objectives: [
      "Explain transformer attention at a high level",
      "Describe next-token prediction and sampling",
      "Reason about context windows and their limits",
    ],
    tools: ["OpenAI API", "Hugging Face"],
  },
  {
    day: 2,
    module: "foundations",
    title: "Tokenization & Context Windows",
    objectives: [
      "Explain BPE tokenization and its cost implications",
      "Estimate token usage for a prompt",
      "Mitigate context-window overflow",
    ],
    tools: ["tiktoken"],
  },
  {
    day: 3,
    module: "foundations",
    title: "Embeddings Fundamentals",
    objectives: [
      "Explain what an embedding represents",
      "Compare cosine similarity vs dot product",
      "Choose an embedding model for a task",
    ],
    tools: ["OpenAI Embeddings", "sentence-transformers"],
  },
  {
    day: 4,
    module: "foundations",
    title: "Evaluation Basics",
    objectives: [
      "Distinguish offline vs online evaluation",
      "Design a golden dataset",
      "Explain LLM-as-a-judge tradeoffs",
    ],
    tools: ["Ragas", "Braintrust"],
  },
  {
    day: 5,
    module: "foundations",
    title: "Model Selection & Cost",
    objectives: [
      "Balance latency, quality, and cost",
      "Reason about open vs closed models",
      "Explain quantization at a high level",
    ],
    tools: ["AI Gateway", "Ollama"],
  },
  {
    day: 6,
    module: "prompting",
    title: "Structured Prompting",
    objectives: [
      "Design system vs user message roles",
      "Enforce structured JSON output",
      "Use delimiters to reduce injection risk",
    ],
    tools: ["Zod", "OpenAI API"],
  },
  {
    day: 7,
    module: "prompting",
    title: "Few-Shot & Chain-of-Thought",
    objectives: [
      "Select effective few-shot examples",
      "Apply chain-of-thought where appropriate",
      "Avoid over-prompting and prompt bloat",
    ],
    tools: ["LangChain"],
  },
  {
    day: 8,
    module: "prompting",
    title: "Output Reliability & Guardrails",
    objectives: [
      "Validate and repair model outputs",
      "Handle refusals and hallucinations",
      "Design retry and fallback strategies",
    ],
    tools: ["Zod", "Guardrails AI"],
  },
  {
    day: 9,
    module: "prompting",
    title: "Prompt Injection & Safety",
    objectives: [
      "Identify direct and indirect injection",
      "Separate trusted vs untrusted context",
      "Apply least-privilege to tools",
    ],
    tools: ["OWASP LLM Top 10"],
  },
  {
    day: 10,
    module: "vectordb",
    title: "Intro to Vector Databases",
    objectives: [
      "Explain why vector search beats keyword search",
      "Describe an ANN index vs brute force",
      "Choose a distance metric",
    ],
    tools: ["Pinecone", "pgvector"],
  },
  {
    day: 11,
    module: "vectordb",
    title: "Indexing: HNSW & IVF",
    objectives: [
      "Explain HNSW graph structure",
      "Trade off recall vs latency with index params",
      "Reason about memory footprint",
    ],
    tools: ["FAISS", "Qdrant"],
  },
  {
    day: 12,
    module: "vectordb",
    title: "Chunking Strategies",
    objectives: [
      "Compare fixed vs semantic chunking",
      "Choose chunk size and overlap",
      "Preserve metadata for filtering",
    ],
    tools: ["LangChain", "LlamaIndex"],
  },
  {
    day: 13,
    module: "vectordb",
    title: "Hybrid Search",
    objectives: [
      "Combine dense and sparse retrieval",
      "Explain BM25 and reciprocal rank fusion",
      "Apply metadata filtering",
    ],
    tools: ["Weaviate", "Elasticsearch"],
  },
  {
    day: 14,
    module: "vectordb",
    title: "Scaling Vector Search",
    objectives: [
      "Shard and replicate an index",
      "Handle updates and deletes",
      "Monitor recall drift over time",
    ],
    tools: ["Qdrant", "Milvus"],
  },
  {
    day: 15,
    module: "rag",
    title: "RAG Architecture",
    objectives: [
      "Diagram an end-to-end RAG pipeline",
      "Explain retrieve-then-generate",
      "Identify failure points in RAG",
    ],
    tools: ["LangChain", "LlamaIndex"],
  },
  {
    day: 16,
    module: "rag",
    title: "Query Transformation",
    objectives: [
      "Apply query rewriting and expansion",
      "Use HyDE for sparse queries",
      "Handle multi-hop questions",
    ],
    tools: ["DSPy"],
  },
  {
    day: 17,
    module: "rag",
    title: "Reranking",
    objectives: [
      "Explain cross-encoder reranking",
      "Trade off recall vs precision",
      "Measure reranker impact",
    ],
    tools: ["Cohere Rerank", "bge-reranker"],
  },
  {
    day: 18,
    module: "rag",
    title: "Grounding & Citations",
    objectives: [
      "Enforce answers grounded in context",
      "Return source citations",
      "Detect and reduce hallucination",
    ],
    tools: ["LlamaIndex"],
  },
  {
    day: 19,
    module: "rag",
    title: "RAG Evaluation",
    objectives: [
      "Measure faithfulness and answer relevance",
      "Measure context precision and recall",
      "Build a RAG eval harness",
    ],
    tools: ["Ragas", "Braintrust"],
  },
  {
    day: 20,
    module: "rag",
    title: "Advanced RAG Patterns",
    objectives: [
      "Explain agentic and graph RAG",
      "Use parent-document and self-query retrievers",
      "Decide when RAG is the wrong tool",
    ],
    tools: ["LangGraph", "LlamaIndex"],
  },
  {
    day: 21,
    module: "agents",
    title: "Agents & Tool Use",
    objectives: [
      "Explain the reason-act loop",
      "Define tools with typed schemas",
      "Handle tool errors gracefully",
    ],
    tools: ["AI SDK", "LangChain"],
  },
  {
    day: 22,
    module: "agents",
    title: "Planning & Reasoning",
    objectives: [
      "Compare ReAct vs plan-and-execute",
      "Manage multi-step state",
      "Set stopping conditions",
    ],
    tools: ["LangGraph"],
  },
  {
    day: 23,
    module: "agents",
    title: "Memory & Context Management",
    objectives: [
      "Distinguish short-term vs long-term memory",
      "Summarize and compress history",
      "Avoid context window exhaustion",
    ],
    tools: ["Mem0", "Redis"],
  },
  {
    day: 24,
    module: "agents",
    title: "Multi-Agent Orchestration",
    objectives: [
      "Design supervisor and worker agents",
      "Route tasks between agents",
      "Prevent infinite loops",
    ],
    tools: ["LangGraph", "CrewAI"],
  },
  {
    day: 25,
    module: "agents",
    title: "Agent Evaluation & Guardrails",
    objectives: [
      "Trace and debug agent runs",
      "Evaluate task success rate",
      "Add human-in-the-loop checkpoints",
    ],
    tools: ["LangSmith", "Braintrust"],
  },
  {
    day: 26,
    module: "mcp",
    title: "Intro to Model Context Protocol",
    objectives: [
      "Explain why MCP exists",
      "Describe clients, servers, and transports",
      "Compare MCP to ad-hoc tool wiring",
    ],
    tools: ["MCP SDK"],
  },
  {
    day: 27,
    module: "mcp",
    title: "Building an MCP Server",
    objectives: [
      "Expose tools and resources via MCP",
      "Define input schemas",
      "Handle auth and permissions",
    ],
    tools: ["MCP SDK", "TypeScript"],
  },
  {
    day: 28,
    module: "mcp",
    title: "MCP in Production",
    objectives: [
      "Connect an MCP client to an agent",
      "Manage capability discovery",
      "Secure remote MCP servers",
    ],
    tools: ["MCP SDK", "Claude Desktop"],
  },
  {
    day: 29,
    module: "production",
    title: "Serving & Streaming",
    objectives: [
      "Stream tokens to a client",
      "Handle timeouts and cancellation",
      "Design a resilient API contract",
    ],
    tools: ["AI SDK", "Vercel"],
  },
  {
    day: 30,
    module: "production",
    title: "Observability & Cost Control",
    objectives: [
      "Log traces, tokens, and latency",
      "Set budgets and rate limits",
      "Cache to reduce cost",
    ],
    tools: ["OpenTelemetry", "Helicone"],
  },
  {
    day: 31,
    module: "production",
    title: "Reliability & Guardrails in Prod",
    objectives: [
      "Add safety and moderation layers",
      "Design graceful degradation",
      "Run online evaluation and alerting",
    ],
    tools: ["AI Gateway", "Sentry"],
  },
]

export function getDay(day: number): CurriculumDay | undefined {
  return CURRICULUM.find((d) => d.day === day)
}

export function moduleName(id: string): string {
  return MODULES.find((m) => m.id === id)?.name ?? id
}

// Compact curriculum summary passed to the interview agent as grounding context.
export function curriculumForPrompt(): string {
  return MODULES.map((m) => {
    const days = m.days
      .map((d) => {
        const day = getDay(d)
        if (!day) return ""
        return `  Day ${day.day}: ${day.title} — objectives: ${day.objectives.join("; ")}. Tools: ${day.tools.join(", ")}.`
      })
      .join("\n")
    return `Module: ${m.name}\n${days}`
  }).join("\n\n")
}
