type Anchor = { anchor?: string; nav?: string };

export type CaseStudyStill = {
  file: string;
  alt: string;
  style: "inset" | "desktop" | "tablet" | "phone" | "menu" | "sign-in";
  frame?: { width: number; height: number; inset: number; crop?: boolean };
};

export type CaseStudyFigure =
  | { kind: "images"; style: "single" | "responsive" | "states"; images: CaseStudyStill[] }
  | {
      kind: "motion";
      file: string;
      alt: string;
      square?: boolean;
      nativeAspect?: boolean;
      webm?: boolean;
      durationSeconds?: number;
    };

export type CaseStudyStat = { value: string; label: string; source: number };
export type CaseStudySource = { label: string; url: string };

type CaseStudyBlock =
  | CaseStudyFigure
  /** Large figures with numbered sources, listed as footnotes under them. */
  | { kind: "stats"; stats: CaseStudyStat[]; sources: CaseStudySource[] }
  /** Outcome metrics on panels, reported by the project itself (no outside source). */
  | { kind: "impact"; stats: Omit<CaseStudyStat, "source">[] }
  /** A diagram built in HTML (real text, not an image). */
  | { kind: "visual"; name: "sumivy-cost-map" }
  | ({ kind: "text"; title: string; body: string } & Anchor)
  | ({ kind: "split"; title: string; body: string; figure: CaseStudyFigure } & Anchor)
  | { kind: "points"; title?: string; points: { title: string; body: string }[] };

export type CaseStudyStory = {
  mediaDirectory: string;
  collaborators?: string;
  layout?: "wide";
  /** Header cover shape, e.g. "3 / 2". Defaults depend on the layout. */
  coverAspect?: string;
  /** Length of the cover film, for its VideoObject. */
  coverDurationSeconds?: number;
  outlineSize?: "regular";
  publication?: {
    date: string;
    clientUrl: string;
    shareCover: boolean;
    /** What the case study is about: a client organization (default) or Mahid's own app. */
    aboutType?: "Organization" | "SoftwareApplication";
  };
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
          return [
            ...(block.title ? [`### ${block.title}`] : []),
            block.points.map(({ title, body }) => `- ${title}. ${body}`).join("\n"),
          ];
        }
        if (block.kind === "impact") {
          return [block.stats.map(({ value, label }) => `- ${value}: ${label}`).join("\n")];
        }
        if (block.kind === "stats") {
          return [
            block.stats
              .map(({ value, label, source }) => {
                const { label: name, url } = block.sources[source];
                return `- ${value}: ${label} (source: ${name}, ${url})`;
              })
              .join("\n"),
          ];
        }
        return [];
      }),
    ])
    .join("\n\n");
}
