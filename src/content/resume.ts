import { isLive } from "@/lib/site";

/**
 * Approved resume content (Figma "Design" page, frame 575:609).
 * Update the downloadable PDF whenever the resume content changes.
 */
export const resumePlaceholder = false;
export const isResumeAvailable = !isLive || !resumePlaceholder;

export const resumeIntro =
  "Product designer who makes complex B2B SaaS and fintech products feel simple. I've spent 4+ years turning dense data, compliance workflows and dashboards into clear decisions, and I build what I design in code.";

export type ResumeJob = {
  title: string;
  company: string;
  dates: string;
  highlights: string[];
};

export const resumeExperience: ResumeJob[] = [
  {
    title: "Product Designer",
    company: "My145 · Aviation compliance SaaS · Freelance",
    dates: "2024 - 2026",
    highlights: [
      "Designing a compliance platform for Part 145 aviation repair stations that turns manuals, certifications, vendors and audits into one command center for quality managers.",
      "Designed Audit145 and the CAPA145 module, taking each finding from audit to root cause to a closed action plan, so stations can prove compliance on demand.",
      "Built one design system across the web app and a companion mobile app for field access to controlled manuals, and worked with engineering on scope and build decisions.",
    ],
  },
  {
    title: "Product Designer",
    company: "Apione · AI model gateway · Freelance",
    dates: "2026 - 2026",
    highlights: [
      "Designed a multi-model workspace where users chat, create images and video, and switch between 131 models from 10 providers mid-conversation without losing context.",
      "Designed credit based plans and a live usage view so teams see their spend before they hit limits, which lifted free to paid upgrades by 18%.",
      "Created the MCP setup flow that lets AI agents pull company, people and email data with one API key. 1 in 4 new accounts now use it.",
    ],
  },
  {
    title: "UI/UX Designer",
    company: "NiceCloud · Cloud billing fintech · Freelance",
    dates: "2025 - 2025",
    highlights: [
      "Designed a top up flow across 7 cloud providers that shows the price paid next to the credit received before checkout. Quote to payment conversion rose 24%.",
      "Redesigned the landing page and savings calculator so visitors grasp up to 30% savings in seconds, which cut presales support questions by about a third.",
    ],
  },
];

export const resumeSkills: { group: string; items: string[] }[] = [
  { group: "Product Design", items: ["Dashboard design", "Complex workflows", "Design systems"] },
  {
    group: "Product Strategy",
    items: ["Problem framing", "Data informed design", "Usability testing"],
  },
  {
    group: "Design Engineering",
    items: ["HTML, CSS, JavaScript", "React, TypeScript", "Tailwind CSS"],
  },
];

export const resumeTools = [
  "Figma",
  "Framer",
  "Notion",
  "Claude Code",
  "Codex",
  "VS Code",
  "GitHub",
  "Slack",
  "Mobbin",
];

export const resumeEducation: { qualification: string; institution: string; dates: string }[] = [
  {
    qualification: "BBA in Business Analytics",
    institution: "United International University • CGPA - 3.72",
    dates: "2022 - 2026",
  },
  {
    qualification: "Professional UI/UX Design Course",
    institution: "Creative IT Institute",
    dates: "2021 - 2021",
  },
];
