import type { NavigationItem } from "@/types";

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const siteConfig = {
  name: "Vaibhav Saini",
  initials: "VS",
  url: "https://vaibhavdev.online/",
  location: "Delhi, India",
  email: "vaibhavsaini2409@gmail.com",
  avatarUrl: `${BASE_PATH}/profile/profile.png`,
  resumeUrl: `${BASE_PATH}/documents/resume.pdf`,
  role: "Full-Stack Engineer · Backend-First · AI Agent Systems",
  tagline: "Full-stack engineer · Backend-first · AI agent systems",
  intro: "I am a systems-minded full-stack engineer with a backend-first focus. I build products that stay correct under concurrency, failure, and misuse, prove it with real tests, and write down the trade-offs and the limits I still know about.",
  metaDescription:
    "Vaibhav Saini: backend-first full-stack engineer building multi-tenant products and AI agent systems that hold up under failure. Real tests, documented trade-offs, honest limits, explained simply.",
} as const;

export const socialLinks = {
  email: {
    label: "Email",
    href: `mailto:${siteConfig.email}`,
  },
  linkedin: {
    label: "LinkedIn",
    href: "https://linkedin.com/in/vaibhavsaini2/",
  },
  github: {
    label: "GitHub",
    href: "https://github.com/vbhvx",
  },
  x: {
    label: "X",
    href: "https://x.com/vaibhxdev",
  },
  hashnode: {
    label: "Blog",
    href: "https://vaibhavbuilds.hashnode.dev/",
  },
  cal: {
    label: "Book 20-min Call",
    href: "https://cal.com/vaibhavdev/intro",
  },
  resume: {
    label: "Resume",
    href: siteConfig.resumeUrl,
  },
} as const;

export const navigation: readonly NavigationItem[] = [
  { label: "Work", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Approach", href: "/#how-i-work" },
  { label: "GitHub", href: "/#github" },
] as const;
