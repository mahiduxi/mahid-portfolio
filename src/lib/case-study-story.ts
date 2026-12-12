type Anchor = { anchor?: string; nav?: string };

export type CaseStudyStill = {
  file: string;
  alt: string;
  style: "inset" | "desktop" | "tablet" | "phone" | "menu" | "sign-in";
};

export type CaseStudyFigure =
  | { kind: "images"; style: "single" | "responsive" | "states"; images: CaseStudyStill[] }
  | { kind: "motion"; file: string; label: string; alt: string; square?: boolean };

type CaseStudyBlock =
  | CaseStudyFigure
  | ({ kind: "text"; title: string; body: string } & Anchor)
  | ({ kind: "split"; title: string; body: string; figure: CaseStudyFigure } & Anchor)
  | { kind: "points"; points: { title: string; body: string }[] };

export type CaseStudyStory = {
  mediaDirectory: string;
  collaborators: string;
  sections: {
    anchor: string;
    label: string;
    title: string;
    paragraphs: string[];
    nav?: string;
    blocks: CaseStudyBlock[];
  }[];
};

export function storyNavigation(story: CaseStudyStory) {
  return story.sections.flatMap((section) => {
    const links = section.nav ? [{ anchor: section.anchor, label: section.nav }] : [];
    for (const block of section.blocks) {
      if ((block.kind === "text" || block.kind === "split") && block.anchor && block.nav) {
        links.push({ anchor: block.anchor, label: block.nav });
      }
    }
    return links;
  });
}

export function storyMarkdown(story: CaseStudyStory) {
  return story.sections
    .flatMap((section) => [
      `## ${section.title}`,
      ...section.paragraphs,
      ...section.blocks.flatMap((block) => {
        if (block.kind === "text" || block.kind === "split") {
          return [`### ${block.title}`, block.body];
        }
        if (block.kind === "points") {
          return [block.points.map(({ title, body }) => `- ${title}. ${body}`).join("\n")];
        }
        return [];
      }),
    ])
    .join("\n\n");
}
