/** About page content (Figma "About me", 190:246). Edit text here, not in the page. */

export const aboutStatement =
  "Mahid is a product designer who loves making complex products feel easy to use.";

export const aboutBio = [
  "I’m a product designer who enjoys making complex products feel simple. For more than 4 years I’ve designed AI SaaS and fintech products, from landing pages to the analytics and admin dashboards. These products carry a lot of data and decisions, so I learn how they actually work first, then make the important things obvious.",
  "Lately I build what I design. I coded this site myself, and I’m building Sumivy, a cost ledger that shows small agencies what each client really costs them. Shipping my own products keeps my design grounded, because every screen has to work in the browser, not just in Figma.",
  "Alongside design, I am a Business Analytics graduate from United International University. It taught me to read a product through its numbers, so I design around what the user needs to see and what the business needs them to do next.",
];

export type TimelineEntry = { title: string; place: string; years: string };

export const experience: TimelineEntry[] = [
  { title: "Product Designer", place: "My145 • Freelance", years: "2024 - 2026" },
  { title: "Product Designer", place: "Apione • Remote", years: "2026 - 2026" },
  { title: "Product Designer", place: "NiceCloud • Freelance", years: "2025 - 2025" },
  { title: "UI/UX Designer", place: "Trameter • Freelance", years: "2023 - 2024" },
];

export const education: TimelineEntry[] = [
  {
    title: "United International University",
    place: "BBA in Business Analytics",
    years: "2022 - 2026 • CGPA - 3.72",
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
      "Mahid designs AI SaaS and fintech products, including landing pages, analytics dashboards, and admin dashboards.",
  },
  {
    question: "Where has Mahid worked?",
    answer:
      "Mahid worked as a freelance Product Designer for My145 (2024–2026) and NiceCloud (2025), a remote Product Designer for Apione (2026), and a freelance UI/UX Designer for Trameter (2023–2024).",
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
