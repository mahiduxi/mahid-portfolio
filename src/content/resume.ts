import { isLive } from "@/lib/site";

/**
 * Resume content (Figma "Resume" page, 189:2).
 *
 * ⚠️ PLACEHOLDER: this text comes from the Figma resume template and does not match the
 * About page (different companies, education and years). The route is only shown for
 * review until you replace every entry and clear the placeholder flag.
 */
export const resumePlaceholder = true;
export const isResumeAvailable = !isLive || !resumePlaceholder;

export const resumeIntro =
  "Product designer with 6+ years shaping B2B SaaS and fintech products from research to release. I turn complex workflows into clear, measurable interfaces and build systems that help teams ship faster.";

export type ResumeJob = {
  title: string;
  company: string;
  dates: string;
  highlights: string[];
};

export const resumeExperience: ResumeJob[] = [
  {
    title: "Senior Product Designer",
    company: "Fieldnote · B2B analytics SaaS · Remote",
    dates: "Jan 2023 – Present",
    highlights: [
      "Led the end-to-end redesign of the analytics dashboard used by 40,000+ weekly users, cutting average time-to-insight by 32%.",
      "Built a 180-component Figma design system and linked it to Claude Code via Figma MCP, doubling delivery speed across three squads.",
      "Ran 30+ usability sessions a quarter, using AI to synthesise findings in hours, and shaped a roadmap that lifted activation from 41% to 58%.",
    ],
  },
  {
    title: "Product Designer",
    company: "Orbitly · Fintech mobile app · Hybrid",
    dates: "Mar 2021 – Dec 2022",
    highlights: [
      "Redesigned the onboarding and KYC flow for a 200k-user mobile banking app, raising day‑7 retention by 18%.",
      "Partnered with PMs and engineers in two-week sprints to ship 25+ features on web and mobile.",
      "Introduced WCAG 2.1 AA standards and an accessibility review step, resolving 120+ issues before launch.",
    ],
  },
  {
    title: "UI/UX Designer",
    company: "Parcel Studio · Digital product agency · On-site",
    dates: "Jun 2019 – Feb 2021",
    highlights: [
      "Designed websites and product UI for 20+ clients across SaaS, e-commerce and real estate.",
      "Produced wireframes, interactive prototypes and developer handoff specs, reducing revision rounds by about 40%.",
    ],
  },
];

export const resumeSkills: { group: string; items: string[] }[] = [
  {
    group: "Product Strategy",
    items: ["Problem framing", "Design thinking", "Data-informed design"],
  },
  { group: "UX Research", items: ["User interviews", "Usability testing", "Journey mapping"] },
  { group: "UI & Interaction", items: ["Interaction design", "Prototyping", "Design systems"] },
];

export const resumeTools = [
  "Figma",
  "FigJam",
  "Framer",
  "Adobe Illustrator",
  "Adobe Photoshop",
  "Maze",
  "Notion",
  "Jira",
  "Webflow",
];

export const resumeEducation: { qualification: string; institution: string; dates: string }[] = [
  {
    qualification: "B.Sc. in Computer Science and Engineering",
    institution: "State University of Technology",
    dates: "2015 – 2019",
  },
  {
    qualification: "Google UX Design Professional Certificate",
    institution: "Coursera",
    dates: "2020",
  },
];
