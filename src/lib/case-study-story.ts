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
  | {
      kind: "impact";
      stats: Omit<CaseStudyStat, "source">[];
      /** Where the figures come from, shown under them with links to check. */
      note?: string;
      links?: CaseStudySource[];
    }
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
    /** Day the case study first went live (YYYY-MM-DD). */
    date: string;
    /** Day its text or media last changed. Search engines read it, so keep it true. */
    updated: string;
    clientUrl: string;
    shareCover: boolean;
    /** What the case study is about: an organization (default) or an app. */
    aboutType?: "Organization" | "SoftwareApplication";
    /** schema.org category when aboutType is SoftwareApplication. */
    applicationCategory?: "BusinessApplication" | "DeveloperApplication";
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

export type StoryVideo = {
  name: string;
  description: string;
  file: string;
  durationSeconds: number;
};

/** Every video in the story, named by its heading and described by its paragraph. */
export function storyVideos(story: CaseStudyStory): StoryVideo[] {
  return story.sections.flatMap(({ title, paragraphs, blocks }) =>
    blocks.flatMap((block, index) => {
      const figure = block.kind === "split" ? block.figure : block;
      if (figure.kind !== "motion" || !figure.durationSeconds) return [];
      const context = block.kind === "split" ? block : blocks[index - 1];
      const heading = context?.kind === "text" || context?.kind === "split" ? context : undefined;
      return [
        {
          name: heading?.title ?? title,
          description: heading?.body ?? paragraphs[0] ?? figure.alt,
          file: `${story.mediaDirectory}/${figure.file}`,
          durationSeconds: figure.durationSeconds,
        },
      ];
    }),
  );
}

/** Every still mockup in the story, for the image entries in the sitemap. */
export function storyImages(story: CaseStudyStory): string[] {
  return story.sections.flatMap(({ blocks }) =>
    blocks.flatMap((block) => {
      const figure = block.kind === "split" ? block.figure : block;
      if (figure.kind !== "images") return [];
      return figure.images.map(({ file }) => `${story.mediaDirectory}/${file}`);
    }),
  );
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
          return [
            block.stats.map(({ value, label }) => `- ${value}: ${label}`).join("\n"),
            ...(block.note ? [block.note] : []),
            ...(block.links
              ? [block.links.map(({ label, url }) => `- [${label}](${url})`).join("\n")]
              : []),
          ];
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
