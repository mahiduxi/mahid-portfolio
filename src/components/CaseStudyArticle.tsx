import type { Route } from "next";
import Image from "next/image";
import { ButtonPill } from "@/components/ButtonPill";
import { CaseStudyMedia } from "@/components/CaseStudyMedia";
import { CaseStudyNavigation } from "@/components/CaseStudyNavigation";
import { LoopVideo } from "@/components/LoopVideo";
import { ScrollMotion } from "@/components/ScrollMotion";
import { SumivyCostMap } from "@/components/SumivyCostMap";
import { storyNavigation, type CaseStudyStory } from "@/lib/case-study-story";
import { getPortfolioCaseStudies, type CaseStudy } from "@/lib/case-studies";

const anchorStyle = "scroll-mt-36 xl:scroll-mt-28";

export function CaseStudyArticle({ study, story }: { study: CaseStudy; story: CaseStudyStory }) {
  const wideLayout = story.layout === "wide";
  const isNiceCloud = study.slug === "nicecloud";
  const studies = getPortfolioCaseStudies().filter(({ draft }) => !draft);
  // The last case study points back to the first, so every page ends on "View next case study".
  const index = studies.findIndex(({ slug }) => slug === study.slug);
  const next = studies.length > 1 ? studies[(index + 1) % studies.length] : undefined;
  const [titleStart, titleEnd] =
    study.slug === "apione" ? study.title.split(/ (?=AI model$)/) : [study.title];
  const details = [
    ["Role", study.role],
    ...(story.collaborators ? [["Collaborators", story.collaborators]] : []),
    ["Timeline", study.timeline],
    ["Platform", study.platform],
  ];

  return (
    <div data-case-study className="grid grid-cols-1 gap-y-7 pb-section xl:pt-17">
      <CaseStudyNavigation links={storyNavigation(story)} size={story.outlineSize} />
      <div className="container-page xl:col-start-1 xl:row-start-1 xl:grid xl:grid-cols-[10.75rem_minmax(0,var(--container-reading))] xl:gap-x-12 2xl:gap-x-18.75">
        <article className="mx-auto w-full max-w-reading min-w-0 xl:col-start-2">
          <header className="flex flex-col items-center gap-5 sm:gap-10">
            <div className="flex w-full max-w-prose min-w-0 flex-col gap-2.5 text-center">
              <p className="load-rise text-body text-ink/70">
                {study.client} – {study.status} • {study.year}
              </p>
              <h1 data-split className="text-heading font-medium text-balance sm:text-heading-md">
                {titleStart}
                {titleEnd && (
                  <>
                    {" "}
                    <br className="hidden md:inline" />
                    {titleEnd}
                  </>
                )}
              </h1>
            </div>
            <figure
              className="relative isolate w-full video-frame overflow-hidden rounded-card bg-ink-soft"
              style={{
                aspectRatio: isNiceCloud
                  ? `${study.cover.width} / ${study.cover.height}`
                  : (story.coverAspect ?? (wideLayout ? "900 / 506" : "3 / 2")),
              }}
            >
              <div className="media-bleed load-settle">
                <Image
                  src={study.cover.image}
                  alt={study.cover.alt}
                  fill
                  preload
                  sizes="(min-width: 1024px) 900px, 100vw"
                  quality={90}
                  className={isNiceCloud ? "object-contain" : "object-cover"}
                  placeholder={study.cover.blurDataURL ? "blur" : "empty"}
                  blurDataURL={study.cover.blurDataURL}
                />
                {study.cover.video && (
                  <LoopVideo
                    mp4={study.cover.video}
                    webm={study.cover.videoWebm}
                    focus={study.cover.focus}
                    fit={isNiceCloud ? "contain" : "cover"}
                  />
                )}
              </div>
            </figure>
          </header>

          <dl
            data-reveal="stagger"
            className="mt-6 grid grid-cols-2 gap-x-5 gap-y-4 text-body sm:flex sm:flex-wrap sm:justify-between"
          >
            {details.map(([label, value]) => (
              <div key={label}>
                <dt className="text-ink/70">{label}</dt>
                <dd className="mt-1 font-medium">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-(--section-gap) flex flex-col gap-section sm:gap-16 lg:gap-30">
            {story.sections.map(({ anchor, label, title, paragraphs, blocks }) => (
              <section
                key={anchor}
                id={anchor}
                aria-labelledby={`${anchor}-heading`}
                className={`${anchorStyle} flex flex-col gap-5 sm:gap-10`}
              >
                <div
                  data-reveal
                  className={
                    wideLayout ? "flex max-w-220 flex-col" : "flex max-w-220 flex-col gap-3"
                  }
                >
                  <p className="text-body text-ink/70">{label}</p>
                  <h2
                    id={`${anchor}-heading`}
                    className={
                      wideLayout
                        ? "mt-3 text-2xl leading-tight font-medium tracking-tight text-pretty sm:text-3xl"
                        : "text-2xl leading-tight font-medium tracking-tight text-pretty sm:text-3xl"
                    }
                  >
                    {title}
                  </h2>
                  {paragraphs.length > 0 && (
                    <div className={wideLayout ? "mt-5 flex flex-col gap-4" : "contents"}>
                      {paragraphs.map((paragraph) => (
                        <p className="text-body" key={paragraph}>
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
                {blocks.map((block, index) => {
                  const key = `${anchor}-${index}`;
                  if (block.kind === "points") {
                    return (
                      <ul
                        key={key}
                        data-reveal="stagger"
                        className="grid gap-4 text-body sm:grid-cols-3 sm:gap-6"
                      >
                        {block.points.map(({ title, body }) => (
                          <li key={title} className="border-t border-line pt-4">
                            <strong className="font-semibold">{title}</strong>
                            <p className="mt-1 text-ink/70">{body}</p>
                          </li>
                        ))}
                      </ul>
                    );
                  }
                  if (block.kind === "stats") {
                    return (
                      <div key={key}>
                        <ul data-reveal="stagger" className="grid gap-4 sm:grid-cols-3 sm:gap-6">
                          {block.stats.map(({ value, label, source }) => (
                            <li key={value} className="border-t border-line pt-4">
                              <p
                                data-count
                                className="text-2xl leading-tight font-medium tracking-tight tabular-nums sm:text-3xl"
                              >
                                {value}
                              </p>
                              <p className="mt-1 text-body text-ink/70">
                                {label}
                                <sup className="ml-0.5">
                                  <a
                                    href={`#${anchor}-source-${source + 1}`}
                                    aria-label={`Source ${source + 1}`}
                                    className="underline-offset-2 hover:underline"
                                  >
                                    {source + 1}
                                  </a>
                                </sup>
                              </p>
                            </li>
                          ))}
                        </ul>
                        <ol
                          data-reveal
                          className="mt-6 flex flex-col gap-1 text-caption text-ink/70"
                        >
                          {block.sources.map(({ label, url }, sourceIndex) => (
                            <li key={url} id={`${anchor}-source-${sourceIndex + 1}`}>
                              {sourceIndex + 1}.{" "}
                              <a
                                href={url}
                                target="_blank"
                                rel="noopener"
                                className="underline underline-offset-2 hover:text-ink"
                              >
                                {label}
                              </a>
                            </li>
                          ))}
                        </ol>
                      </div>
                    );
                  }
                  if (block.kind === "visual") {
                    return (
                      <div key={key} data-reveal="media">
                        <SumivyCostMap />
                      </div>
                    );
                  }
                  if (block.kind === "text" || block.kind === "split") {
                    const text = (
                      <div
                        data-reveal={block.kind === "split" ? "" : undefined}
                        data-reveal-delay={block.kind === "split" ? "0.1" : undefined}
                        className={`max-w-220 ${wideLayout ? "space-y-3" : "space-y-2"}`}
                      >
                        <h3 className="text-xl leading-7 font-medium tracking-tight">
                          {block.title}
                        </h3>
                        <p className="text-body">{block.body}</p>
                      </div>
                    );
                    if (block.kind === "text") {
                      return (
                        <div
                          key={key}
                          id={block.anchor}
                          data-reveal
                          className={`${anchorStyle} sm:pt-4`}
                        >
                          {text}
                        </div>
                      );
                    }
                    return (
                      <div
                        key={key}
                        id={block.anchor}
                        className={`${anchorStyle} grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,440fr)_minmax(0,420fr)] md:items-center md:gap-10`}
                      >
                        <CaseStudyMedia
                          directory={story.mediaDirectory}
                          figure={block.figure}
                          split
                        />
                        {text}
                      </div>
                    );
                  }
                  return (
                    <CaseStudyMedia key={key} directory={story.mediaDirectory} figure={block} />
                  );
                })}
              </section>
            ))}
          </div>

          <div data-reveal="pop" className="mt-(--section-gap) text-center">
            <ButtonPill
              href={next ? (`/work/${next.slug}` as Route) : "/work"}
              variant="accent"
              className="min-h-16 w-full max-w-112.5 sm:min-h-30"
            >
              <span className="text-2xl whitespace-normal sm:text-3xl">
                {next ? "View next case study" : "View all work"}
              </span>
            </ButtonPill>
          </div>
        </article>
      </div>
      <ScrollMotion />
    </div>
  );
}
