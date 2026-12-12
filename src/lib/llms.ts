import { aboutBio, aboutFaq, education, experience } from "@/content/about";
import { resumePlaceholder } from "@/content/resume";
import { getCaseStudies } from "@/lib/case-studies";
import { absoluteUrl } from "@/lib/seo";
import { site } from "@/lib/site";

/**
 * llms.txt and llms-full.txt (PLAN.md 7.3): plain markdown summaries for AI tools,
 * generated from the same content as the site so they never go stale.
 */
function header() {
  return [`# ${site.name}`, "", `> ${site.tagline}`, ""];
}

function contactLines() {
  return [
    "## Contact",
    "",
    `- Email: ${site.email}`,
    `- Website: ${absoluteUrl("/")}`,
    ...Object.entries(site.social)
      .filter(([, url]) => new URL(url).pathname.replace(/\/$/, "") !== "")
      .map(
        ([name, url]) => `- ${name === "x" ? "X" : name[0].toUpperCase() + name.slice(1)}: ${url}`,
      ),
    "",
  ];
}

export function llmsTxt() {
  const studies = getCaseStudies();
  return [
    ...header(),
    aboutBio[0],
    "",
    "## Case studies",
    "",
    ...(studies.length
      ? studies.map(
          (s) =>
            `- [${s.title}](${absoluteUrl(`/work/${s.slug}`)}): ${s.client}, ${s.status} ${s.year}. ${s.summary}`,
        )
      : ["- New case studies are on the way."]),
    "",
    "## Pages",
    "",
    `- [About](${absoluteUrl("/about")}): background, experience, education and FAQ`,
    `- [Work](${absoluteUrl("/work")}): all case studies`,
    ...(resumePlaceholder ? [] : [`- [Resume](${absoluteUrl("/resume")})`]),
    `- [Full text for AI tools](${absoluteUrl("/llms-full.txt")})`,
    "",
    ...contactLines(),
  ].join("\n");
}

export function llmsFullTxt() {
  const studies = getCaseStudies();
  return [
    ...header(),
    "## About",
    "",
    ...aboutBio.flatMap((p) => [p, ""]),
    "## Experience",
    "",
    ...experience.map((e) => `- ${e.title}, ${e.place} (${e.years})`),
    "",
    "## Education",
    "",
    ...education.map((e) => `- ${e.title}: ${e.place} (${e.years})`),
    "",
    "## FAQ",
    "",
    ...aboutFaq.flatMap(({ question, answer }) => [`### ${question}`, "", answer, ""]),
    "## Case studies",
    "",
    ...studies.flatMap((s) => [
      `### ${s.title}`,
      "",
      `- URL: ${absoluteUrl(`/work/${s.slug}`)}`,
      `- Client: ${s.client}`,
      `- Role: ${s.role}`,
      `- Timeline: ${s.timeline}`,
      `- Platform: ${s.platform}`,
      `- Status: ${s.status} (${s.year})`,
      ...(s.outcomes.length ? [`- Outcomes: ${s.outcomes.join("; ")}`] : []),
      "",
      s.summary,
      "",
      // Demote the case study's own headings so they nest under this one.
      s.body.replace(/^(#{1,4}) /gm, "$1## "),
      "",
    ]),
    ...contactLines(),
  ].join("\n");
}
