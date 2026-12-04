export interface ProjectLink {
  label: string;
  kind: "source" | "demo" | "video" | "case-study";
  href?: string;
}

export interface EngineeringDecision {
  title: string;
  decision: string;
  evidence: string;
}

export interface ProjectSpec {
  file: string;
  lines: number;
  guardrails: readonly string[];
}

export interface EngineeringRecord {
  plainWords?: string;
  problem: string;
  decisions: readonly EngineeringDecision[];
  spec?: ProjectSpec;
  harness?: string;
  verification: string;
  operations?: string;
  limits?: readonly string[];
}

export type ProjectCategory =
  | "AI Agent Platform"
  | "Full-Stack System"
  | "Full-Stack"
  | "Backend"
  | "Fintech"
  | "Data & Analytics";

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  demoUrl?: string;
  technologies: readonly string[];
  links: readonly ProjectLink[];
}
