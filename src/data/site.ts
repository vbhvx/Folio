import type {
  ActionLink,
  EngineeringMetric,
  NavigationItem,
  ProofDetail,
} from "@/types";
import { allProjects } from "@/data/projects";
import {
  BASE_PATH,
  siteConfig,
  socialLinks,
  navigation,
} from "@/config/site";

export { BASE_PATH, siteConfig, socialLinks, navigation };

export const heroContent = {
  availabilityLabel: "Internships now (Remote/Delhi) · Full-time from 2028",
  title: "Vaibhav Saini",
  kicker: "FULL-STACK · BACKEND · AI AGENTS",
  subtitle: siteConfig.tagline,
  stack: "TypeScript · Python · Next.js · FastAPI · PostgreSQL · Drizzle · Prisma",
  summary: siteConfig.intro,
} as const;

export const engineeringMetrics: readonly EngineeringMetric[] = [
  {
    label: "AUTOMATED TESTS",
    value: "500+ Tests",
    description: `Vitest, Playwright, and pytest suites across ${allProjects.length} projects`,
    highlightClass: "text-foreground",
  },
  {
    label: "PROJECTS BUILT",
    value: `${allProjects.length} Projects`,
    description: "Full-stack, backend, AI agent, fintech, and data systems built from scratch with public source and documented trade-offs",
    highlightClass: "text-neutral-300",
  },
  {
    label: "BOUNDARIES TESTED",
    value: "Tenant Isolation",
    description: "Dedicated suites in Fellow and Latch that attempt cross-tenant reads, ID tampering, and stale concurrent writes (409 Conflict)",
    highlightClass: "text-foreground",
  },
] as const;


export const heroActions: readonly ActionLink[] = [
  { label: "View Projects", href: "#projects", variant: "default" },
  {
    label: "Resume (PDF)",
    href: siteConfig.resumeUrl,
    variant: "outline",
    external: true,
    download: true,
  },
  {
    label: "Email",
    href: `mailto:${siteConfig.email}`,
    variant: "outline",
    external: true,
  },
  {
    label: "GitHub",
    href: socialLinks.github.href,
    variant: "outline",
    external: true,
  },
] as const;

export const aboutContent = {
  title: "About",
  bio: "I am a Computer Science student and software engineer based in Delhi, India. I build backend-heavy systems: multi-tenant data models, concurrency control, and AI agent workflows designed to fail safely. I treat trust as something to engineer: money calculated exactly, one organization's data kept apart from another's, AI suggestions reviewed by a person, and every claim backed by a test. I work through a 15-step sequence, from understanding a problem from first principles to owning it in production, and I explain the hard parts in plain language so others can follow, trust, and extend the work.",
  education: {
    institution: "G.B. Pant DSEU Campus-I",
    degree: "B.Tech in Computer Science and Engineering",
    period: "2024 — 2028",
    location: "Delhi, India",
    coursework: [
      "Data Structures & Algorithms",
      "Operating Systems",
      "Database Management Systems",
      "Computer Networks",
      "Object-Oriented Programming",
    ],
  },
  certifications: [
    {
      title: "Vertex AI: Prompt Design",
      issuer: "Google Cloud Skills Boost",
      period: "Jul 2025",
      note: "Learning credential covering structured prompting and evaluation basics.",
    },
  ],
  experience: [
    {
      role: "Full-Stack Developer",
      organization: "Stealth Startup · Full-time · Remote",
      period: "Apr 2026 — Oct 2026",
      highlights: [
        "Full-Stack Web Application Development: built real-time full-stack features in Next.js and TypeScript.",
        "Integrated third-party live-score and match-analytics REST APIs behind Zod-validated contracts.",
        "Implemented payment flows with Helio and MetaMask.",
        "Built dashboards presenting live match data.",
      ],
    },
    {
      role: "Open Source Contributor",
      organization: "JavaScript / TypeScript",
      period: "Jul 2025 — Present",
      highlights: [
        "10+ merged pull requests across JavaScript/TypeScript open source repositories.",
        "Contributed bug fixes, type improvements, and test coverage while coordinating with maintainers.",
      ],
    },
  ],
  whatNext:
    "Backend systems and AI agents built to work beyond the demo, for teams where correctness, security, and reliability matter. Open to software engineering internships now (Delhi or Remote) and full-time engineering roles from 2028.",
} as const;

export const approachContent = {
  title: "How I work",
  lead: "I follow a 15-step sequence so a hard problem is understood before it is built, and proven before it is trusted. It works the same way when I build alone and when I direct AI agents. Each case study below follows it, and ends with what I know is still unfinished.",
  phases: [
    {
      name: "Before I build",
      steps: "01–05 · Understand · Think · Identify · Decide · Articulate",
      description:
        "Understand the problem from first principles, map its parts, constraints, and failure modes, learn who it serves and why it matters, choose between alternatives on purpose, and write requirements precise enough to test.",
    },
    {
      name: "Building with AI",
      steps: "06–09 · Build · Provide context · Orchestrate · Engineer the harness",
      description:
        "Design and implement in small steps. Give AI agents the context and constraints they need, delegate pieces I can check, and build the harness around them: tests, sandboxes, rules, and controls.",
    },
    {
      name: "Proving it",
      steps: "10–11 · Verify · Secure",
      description:
        "Test against real databases and real failures, and secure the system against misuse, leakage, and unsafe behaviour before trusting it.",
    },
    {
      name: "Keeping it",
      steps: "12–14 · Own · Refine · Learn",
      description:
        "Take responsibility for deployment, health checks, logs, and recovery. Refine with judgement and taste, and turn failures and feedback into written lessons.",
    },
    {
      name: "Together",
      steps: "15 · Collaborate",
      description:
        "Work with people and AI systems so others can pick the work up: written specs, clear acceptance criteria, and reproducible evidence.",
    },
  ],
  principles: [
    {
      title: "Explain it simply first",
      text: "I describe a hard problem in plain language before showing the technical proof, so founders, leads, and teammates can follow the reasoning without losing precision. I write the hard parts up on my blog.",
      linkLabel: "Read the blog ↗",
    },
    {
      title: "Evidence over claims",
      text: "Tests run against real databases rather than mocks, and each case study points to the code or test behind a claim. Concurrency tests are designed to fail when a safeguard is removed.",
    },
    {
      title: "Honest about limits",
      text: "Every case study lists what is still unfinished. Simulated data is labelled as simulated, and a prototype is never described as production-grade.",
    },
    {
      title: "AI suggests, people decide",
      text: "AI features sit behind approval flows, sandboxes, and clear labels, and a person stays accountable wherever money, employment, compliance, or private data is involved.",
    },
  ],
} as const;

export const projectsContent = {
  title: "Projects",
  description:
    "Backend. AI Agents. Fintech. Data. Shipped from the ground up with documented trade-offs.",
} as const;

export const proofContent: {
  title: string;
  details: readonly ProofDetail[];
} = {
  title: "Engineering Standards & Verifiable Proof",
  details: [
    {
      text: "Architecture documents explaining decisions, trade-offs, and failure modes",
      href: "https://github.com/vbhvx/Shipshape",
    },
    {
      text: "Fractional task ordering, optimistic concurrency, and a transactional outbox for live updates",
      href: "https://github.com/vbhvx/Fellow",
    },
    {
      text: "Parameterized SQL, Argon2id sessions, RBAC, and row-level security without an ORM",
      href: "https://github.com/vbhvx/Latch",
    },
  ],
} as const;

export const opportunityContent = {
  title: "Current Focus",
  details: [
    "Backend architecture — multi-tenancy, RBAC, audit trails, and concurrency control",
    "AI agent pipelines — bounded repair loops, sandboxed execution, Server-Sent Events",
    "Data systems with PostgreSQL, PostGIS, Drizzle, Prisma, and parameterized raw SQL",
    "Testing — Vitest, Playwright, and pytest, with dedicated security and concurrency suites",
  ],
} as const;

export const contactContent = {
  title: "Get in Touch",
  headline: "Hiring for backend, full-stack, or AI agent systems?",
  description:
    "Open to software engineering internships now and full-time roles from 2028. Located in Delhi, India — available for local or remote teams worldwide.",
  availability: "Internships now (Remote/Delhi) · Full-time from 2028",
  actions: [
    {
      label: "Email Direct",
      href: `mailto:${siteConfig.email}`,
      variant: "default",
      external: true,
    },
    {
      label: "Book 20-min Call",
      href: "https://cal.com/vaibhavdev/intro",
      variant: "outline",
      external: true,
    },
    {
      label: "LinkedIn",
      href: socialLinks.linkedin.href,
      variant: "outline",
      external: true,
    },
    {
      label: "GitHub",
      href: socialLinks.github.href,
      variant: "outline",
      external: true,
    },
  ],
} as const;
