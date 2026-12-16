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
    title: "BBA in Business Analytics",
    place: "United International University",
    years: "2022 - 2026 • CGPA - 3.72",
  },
  {
    title: "Professional UI/UX Design Course",
    place: "Creative IT Institute",
    years: "2021 - 2021",
  },
  { title: "Humanities (HSC)", place: "Solimuddin Chowdhury College", years: "2018 - 2020" },
];
