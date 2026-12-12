/** About page content (Figma "About me", 190:246). Edit text here, not in the page. */

export const aboutStatement =
  "Mahid is a product designer who loves making complex products feel easy to use.";

export const aboutBio = [
  "I’m a Product Designer who enjoys making complex products feel simple. I’m interested in the space where user needs, business goals, and technology come together - and I design experiences that make sense across all three.",
  "Most of my work revolves around SaaS and data-driven products, often in complex domains where there’s a lot of information, workflows, and decisions to consider. I like getting into the details, understanding how a product actually works, and turning that complexity into clear, intuitive experiences.",
  "For me, good design isn’t just about making interfaces look polished. It’s about solving the right problem, making the experience easier to navigate, and creating something that works in the real world. That mindset shapes how I approach every product I design.",
];

export type TimelineEntry = { title: string; place: string; years: string };

export const experience: TimelineEntry[] = [
  { title: "Product Designer", place: "AegisAI • Remote", years: "2026 - Present" },
  { title: "Product Designer", place: "My145 • Freelance", years: "2024 - 2026" },
  { title: "UI/UX Designer", place: "Trameter • Freelance", years: "2023 - 2024" },
];

export const education: TimelineEntry[] = [
  {
    title: "United International University",
    place: "BBA in Business Analytics",
    years: "2022 - 2026",
  },
  {
    title: "Creative IT Institute",
    place: "Professional UI/UX Design Course",
    years: "2021 - 2021",
  },
  { title: "Solimuddin Chowdhury College", place: "Humanities (HSC)", years: "2018 - 2020" },
];

/**
 * FAQ on the About page (PLAN.md 7.4). Written from the facts above so answer engines
 * can quote it. Keep answers short, factual and in the third person (they're read out of context).
 * TODO: add "Is Mahid available for new work?" once availability is decided.
 */
export const aboutFaq: { question: string; answer: string }[] = [
  {
    question: "What does Mahid Mia do?",
    answer:
      "Mahid Mia is a product designer specializing in SaaS and data-driven products. Mahid designs experiences where user needs, business goals and technology come together, and turns complex products into clear, intuitive interfaces.",
  },
  {
    question: "What kind of products does Mahid design?",
    answer:
      "Mostly SaaS and data-driven products in complex domains: products with a lot of information, workflows and decisions to consider.",
  },
  {
    question: "Where has Mahid worked?",
    answer:
      "Mahid is a Product Designer at AegisAI (remote, since 2026). Before that, Mahid worked as a freelance Product Designer for My145 (2024–2026) and a freelance UI/UX Designer for Trameter (2023–2024).",
  },
  {
    question: "How does Mahid approach design?",
    answer:
      "By solving the right problem first. Mahid gets into the details of how a product actually works, then designs experiences that are easier to navigate and work in the real world, not just interfaces that look polished.",
  },
  {
    question: "How can I contact Mahid?",
    answer:
      "Email Mahid at mahid.uxi@gmail.com. The address is also in the “Let’s Chat!” section of the home page.",
  },
];
