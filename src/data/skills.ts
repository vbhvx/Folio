import type { SkillGroup } from "@/types";

export const skillGroups: readonly SkillGroup[] = [
  {
    title: "LANGUAGES",
    items: [
      { name: "TypeScript", usedIn: ["Shipshape", "Fellow", "Memora", "Latch", "OverLook"] },
      { name: "JavaScript", usedIn: ["Shipshape", "Fellow", "Memora", "VibePerfume"] },
      { name: "Python", usedIn: ["OverLook", "Windward"] },
      { name: "SQL", usedIn: ["Latch", "Fellow", "Stockroom", "Teamly"] },
      { name: "HTML & CSS", usedIn: ["Shipshape", "Fellow", "Memora"] },
    ],
  },
  {
    title: "FRONTEND & CLIENT",
    items: [
      { name: "React 19", usedIn: ["Shipshape", "Trim", "Windward"] },
      { name: "Next.js 14/16 (App Router)", usedIn: ["Shipshape", "Fellow", "Memora", "Trim", "Sortwise"] },
      { name: "Tailwind CSS", usedIn: ["Shipshape", "Fellow", "Memora", "Stockroom"] },
      { name: "Vite", usedIn: ["Windward", "VibePerfume"] },
      { name: "Tiptap", usedIn: ["Memora"] },
      { name: "MapLibre GL & Recharts", usedIn: ["OverLook", "Windward", "Penny", "Bloom"] },
    ],
  },
  {
    title: "BACKEND & ARCHITECTURE",
    items: [
      { name: "Node.js", usedIn: ["Fellow", "Latch", "Teamly", "VibePerfume"] },
      { name: "Next.js Route Handlers", usedIn: ["Fellow", "Teamly", "Stockroom", "Trim"] },
      { name: "FastAPI", usedIn: ["OverLook", "Windward"] },
      { name: "Fastify 5", usedIn: ["Latch"] },
      { name: "REST API Design", usedIn: ["Latch", "Fellow", "Teamly", "OverLook"] },
      { name: "Transactional Outbox", usedIn: ["Fellow"] },
      { name: "Server-Sent Events (SSE)", usedIn: ["Shipshape", "Fellow"] },
    ],
  },
  {
    title: "AUTH & SECURITY",
    items: [
      { name: "RBAC & Session Auth", usedIn: ["Latch", "Fellow", "Teamly", "Trim"] },
      { name: "JWT (jose)", usedIn: ["Fellow", "Stockroom"] },
      { name: "Argon2id & SHA-256", usedIn: ["Latch", "Memora"] },
      { name: "Row-Level Security", usedIn: ["Latch"] },
      { name: "Zod Validation", usedIn: ["Shipshape", "Fellow", "Memora", "Latch", "Trim"] },
    ],
  },
  {
    title: "AI & DATA PIPELINES",
    items: [
      { name: "Gemini API", usedIn: ["Shipshape", "Memora"] },
      { name: "OpenAI API", usedIn: ["Memora"] },
      { name: "LLM Prompt Engineering", usedIn: ["Shipshape", "Memora"] },
      { name: "Bounded Agent Repair Loops", usedIn: ["Shipshape"] },
      { name: "Provider-Agnostic AI Adapters", usedIn: ["Memora", "Stride", "Trim"] },
      { name: "pandas", usedIn: ["Windward"] },
      { name: "Decimal.js Financial Math", usedIn: ["Trim", "Penny", "Bloom"] },
    ],
  },
  {
    title: "DATABASES",
    items: [
      { name: "PostgreSQL (Raw SQL)", usedIn: ["Latch"] },
      { name: "Drizzle ORM", usedIn: ["Fellow", "Memora", "Stockroom", "Teamly"] },
      { name: "Prisma ORM", usedIn: ["Shipshape", "Sortwise", "Trim", "Penny", "Bloom"] },
      { name: "PostGIS & SQLAlchemy", usedIn: ["OverLook"] },
      { name: "Database Design & Indexing", usedIn: ["Latch", "Fellow", "Memora"] },
    ],
  },
  {
    title: "DEVOPS & TOOLS",
    items: [
      { name: "Docker", usedIn: ["Shipshape", "Latch", "Stride", "OverLook", "Windward"] },
      { name: "Git & GitHub Actions CI/CD", usedIn: ["Shipshape", "Fellow", "Latch"] },
      { name: "Vercel", usedIn: ["Shipshape", "Fellow", "Memora"] },
      { name: "OpenAPI / Swagger", usedIn: ["Latch", "Teamly"] },
      { name: "Pino Logging", usedIn: ["Latch"] },
    ],
  },
  {
    title: "TESTING",
    items: [
      { name: "Vitest", usedIn: ["Shipshape", "Fellow", "Memora", "Latch", "Teamly"] },
      { name: "Playwright E2E", usedIn: ["Shipshape", "Memora"] },
      { name: "pytest", usedIn: ["OverLook", "Windward"] },
      { name: "Security & Concurrency Suites", usedIn: ["Fellow", "Latch"] },
    ],
  },
] as const;
