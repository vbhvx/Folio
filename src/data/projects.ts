import type { Project } from "@/types";

const projects: readonly Project[] = [
  {
    slug: "shipshape",
    name: "Shipshape",
    tagline: "Describe an app, get a running Next.js codebase",
    category: "AI Agent Platform",
    description:
      "AI app builder that turns plain-English requirements into a multi-file Next.js project, runs it in an isolated sandbox with live preview, and keeps line-by-line version diffs and a clean .zip export.",
    technologies: [
      "Next.js 16 (App Router)",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Prisma ORM",
      "Clerk",
      "Zod",
      "Server-Sent Events (SSE)",
      "Gemini API",
      "Docker",
      "Playwright",
      "Vitest",
    ],
    demoUrl: "https://shipshape.vaibhavdev.online/",
    links: [
      { label: "GitHub", kind: "source", href: "https://github.com/vbhvx/Shipshape" },
    ],
  },
  {
    slug: "fellow",
    name: "Fellow",
    tagline: "Multi-tenant project and task collaboration platform",
    category: "Full-Stack System",
    description:
      "Multi-tenant Kanban workspace with org-level isolation, five-role RBAC, fractional drag-and-drop ordering, version-checked updates, and live board sync over Server-Sent Events.",
    technologies: [
      "Next.js 14 (App Router)",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "Zod",
      "JWT (jose)",
      "Server-Sent Events (SSE)",
      "@hello-pangea/dnd",
      "OpenAPI 3.0",
      "Vitest",
    ],
    demoUrl: "https://fellow.vaibhavdev.online/",
    links: [
      { label: "GitHub", kind: "source", href: "https://github.com/vbhvx/Fellow" },
    ],
  },
  {
    slug: "latch",
    name: "Latch",
    tagline: "Security-first backend on raw PostgreSQL",
    category: "Backend",
    description:
      "REST API foundation built directly on PostgreSQL with parameterized SQL, Argon2id password hashing, server-managed sessions, centralized RBAC, optimistic concurrency, and row-level security.",
    technologies: ["Fastify 5", "TypeScript", "PostgreSQL (Raw SQL)", "Argon2id", "Zod", "OpenAPI / Swagger", "Vitest"],
    demoUrl: "https://latch-rouge.vercel.app/",
    links: [
      { label: "Source", kind: "source", href: "https://github.com/vbhvx/Latch" },
    ],
  },
  {
    slug: "overlook",
    name: "OverLook",
    tagline: "Public signal intelligence on one map",
    category: "Data & Analytics",
    description:
      "Geospatial workspace that brings aircraft, ships, satellites, earthquakes, weather, public cameras, and infrastructure onto one map, with source, freshness, and limitations shown for every signal.",
    technologies: ["FastAPI", "Python", "SQLAlchemy", "PostGIS", "React", "TypeScript", "MapLibre GL", "pytest"],
    demoUrl: "https://overlook-jet.vercel.app/",
    links: [
      { label: "Source", kind: "source", href: "https://github.com/vbhvx/OverLook" },
    ],
  },
  {
    slug: "memora",
    name: "Memora",
    tagline: "AI-assisted notes that turn into reviewed tasks",
    category: "Full-Stack System",
    description:
      "Notes workspace with rich-text editing, debounced autosave with conflict detection, PostgreSQL full-text search, AI title, summary, and action-item suggestions you approve, and hashed guest share links.",
    technologies: [
      "Next.js 14 (App Router)",
      "TypeScript",
      "Tiptap",
      "PostgreSQL",
      "Drizzle ORM",
      "Gemini API",
      "Zod",
      "Vitest",
      "Playwright",
    ],
    demoUrl: "https://memora.vaibhavdev.online/",
    links: [
      { label: "GitHub", kind: "source", href: "https://github.com/vbhvx/Memora" },
    ],
  },
  {
    slug: "trim",
    name: "Trim",
    tagline: "SaaS and AI spend intelligence",
    category: "Full-Stack",
    description:
      "Spend platform that imports subscriptions, invoices, and usage, normalizes them into monthly and annual run rates, flags unused seats, duplicates, and price changes, and tracks savings from proposal to verified.",
    technologies: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Prisma ORM", "Decimal.js", "Zod", "PapaParse"],
    demoUrl: "https://trim-gilt-xi.vercel.app/",
    links: [
      { label: "Source", kind: "source", href: "https://github.com/vbhvx/Trim" },
    ],
  },
  {
    slug: "stockroom",
    name: "Stockroom",
    tagline: "E-commerce operations and inventory control",
    category: "Full-Stack",
    description:
      "Internal operations platform for online stores with an append-only inventory ledger, row-locked stock reservations, separate order, payment, and fulfillment state machines, and reconciliation reports.",
    technologies: ["Next.js 14", "TypeScript", "PostgreSQL", "Drizzle ORM", "JWT (jose)", "Zod", "Vitest"],
    demoUrl: "https://stockroom-smoky.vercel.app/",
    links: [
      { label: "Source", kind: "source", href: "https://github.com/vbhvx/Stockroom" },
    ],
  },
  {
    slug: "windward",
    name: "Windward",
    tagline: "UK wind forecast accuracy audit",
    category: "Data & Analytics",
    description:
      "Decision-support tool that replays which national wind forecast was actually available before the day-ahead auction deadline and benchmarks it against real Elexon generation data.",
    technologies: ["FastAPI", "Python", "pandas", "Pydantic", "React 19", "TypeScript", "Vite", "Recharts"],
    demoUrl: "https://windward-rose.vercel.app/",
    links: [
      { label: "Source", kind: "source", href: "https://github.com/vbhvx/UK-Wind-Forecast" },
    ],
  },
  {
    slug: "sortwise",
    name: "Sortwise",
    tagline: "Complaint management and quality intelligence",
    category: "Full-Stack",
    description:
      "Quality platform for regulated manufacturers that takes complaints from intake through risk triage, duplicate review, root-cause investigation, CAPA, and signed closure, with an audit trail at every step.",
    technologies: ["Next.js 14", "TypeScript", "PostgreSQL", "Prisma ORM", "JWT & RBAC", "PapaParse", "Vitest"],
    demoUrl: "https://sortwise-six.vercel.app/",
    links: [
      { label: "Source", kind: "source", href: "https://github.com/vbhvx/Sortwise" },
    ],
  },
  {
    slug: "penny",
    name: "Penny",
    tagline: "Personal expense intelligence",
    category: "Fintech",
    description:
      "Personal finance app that imports statements across accounts and currencies, deduplicates them with content hashes, categorizes spending, detects recurring charges, and forecasts cash flow.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma ORM", "Decimal.js", "Recharts", "PapaParse"],
    demoUrl: "https://penny-two-eta.vercel.app/",
    links: [
      { label: "Source", kind: "source", href: "https://github.com/vbhvx/Penny" },
    ],
  },
  {
    slug: "bloom",
    name: "Bloom",
    tagline: "Goal-first investing for India",
    category: "Fintech",
    description:
      "Investing platform for Indian retail investors that starts from life goals, calculates the monthly SIP each goal needs, and uses live AMFI mutual fund data with clear simulated-versus-live labels.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma ORM", "Decimal.js", "Recharts", "Zod"],
    demoUrl: "https://bloom-brown-delta.vercel.app/",
    links: [
      { label: "Source", kind: "source", href: "https://github.com/vbhvx/Bloom" },
    ],
  },
  {
    slug: "teamly",
    name: "Teamly",
    tagline: "Secure team task management",
    category: "Backend",
    description:
      "Team task platform built around its security boundaries: workspace isolation, four-role RBAC, SHA-256 hashed session tokens, rate-limited auth, server-validated assignments, and an audit trail.",
    technologies: ["Next.js 15", "TypeScript", "PostgreSQL", "Drizzle ORM", "Zod", "OpenAPI / Swagger", "Vitest"],
    demoUrl: "https://teamly-three.vercel.app/",
    links: [
      { label: "Source", kind: "source", href: "https://github.com/vbhvx/Teamly" },
    ],
  },
  {
    slug: "stride",
    name: "Stride",
    tagline: "Evidence-based employee growth and coaching",
    category: "Full-Stack",
    description:
      "Career growth platform that links role expectations, goals, work evidence, coaching, reviews, and development plans, with AI that summarizes evidence but never decides promotions.",
    technologies: ["Next.js 14", "TypeScript", "PostgreSQL", "Prisma ORM", "Zod", "Docker", "Vitest"],
    demoUrl: "https://stride-tawny.vercel.app/",
    links: [
      { label: "Source", kind: "source", href: "https://github.com/vbhvx/Stride" },
    ],
  },
] as const;

// Owner-maintained ranking. The first four appear on the homepage; the projects page follows the same order.
export const projectOrder = [
  "shipshape",
  "fellow",
  "latch",
  "overlook",
  "memora",
  "trim",
  "stockroom",
  "windward",
  "sortwise",
  "penny",
  "bloom",
  "teamly",
  "stride",
] as const;

const rank = (slug: string) => {
  const index = projectOrder.findIndex((s) => s === slug);
  return index === -1 ? projectOrder.length : index;
};

export const allProjects = [...projects].sort((a, b) => rank(a.slug) - rank(b.slug));

export const pinnedProjectSlugs = projectOrder.slice(0, 4);

export function getProjectBySlug(slug: string) {
  return allProjects.find((p) => p.slug === slug) ?? null;
}
