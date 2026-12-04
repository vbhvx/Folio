export const aboutContent = {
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
} as const;
