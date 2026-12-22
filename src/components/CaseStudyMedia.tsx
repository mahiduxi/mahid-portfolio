import Image from "next/image";
import { LoopVideo } from "@/components/LoopVideo";
import type { CaseStudyFigure, CaseStudyStill } from "@/lib/case-study-story";
import { requireMedia } from "@/lib/media";

const stillStyles: Record<
  CaseStudyStill["style"],
  { panel: string; image: string; sizes: string }
> = {
  inset: { panel: "p-3 sm:p-6", image: "w-full", sizes: "(min-width: 1024px) 852px, 90vw" },
  desktop: {
    panel: "aspect-[45/28] p-3 sm:p-6",
    image: "w-[66%]",
    sizes: "(min-width: 1024px) 561px, 64vw",
  },
  tablet: {
    panel: "aspect-[289/280] p-3 sm:p-6",
    image: "w-[94%]",
    sizes: "(min-width: 1024px) 500px, 90vw",
  },
  phone: {
    panel: "aspect-[149/280] p-3 sm:p-6",
    image: "w-full",
    sizes: "(min-width: 768px) 250px, 90vw",
  },
  menu: {
    panel: "aspect-square items-center p-[7%]",
    image: "w-full rounded-media",
    sizes: "(min-width: 768px) 380px, 90vw",
  },
  "sign-in": {
    panel: "aspect-square items-center p-[7%]",
    image: "w-[91%] rounded-media",
    sizes: "(min-width: 768px) 345px, 90vw",
  },
};

function StillImage({
  src,
  alt,
  sizes,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  className: string;
}) {
  const { width, height, blurDataURL } = requireMedia(src);
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      className={className}
      // UI mockups carry small text, which the default quality (75) visibly softens.
      quality={90}
      placeholder={blurDataURL ? "blur" : "empty"}
      blurDataURL={blurDataURL}
    />
  );
}

export function CaseStudyMedia({
  figure,
  directory,
  split = false,
}: {
  figure: CaseStudyFigure;
  directory: string;
  split?: boolean;
}) {
  if (figure.kind === "motion") {
    const src = `${directory}/${figure.file}-opening.jpg`;
    const { width, height, blurDataURL } = requireMedia(src);
    return (
      <figure
        data-reveal="media"
        className={`relative isolate video-frame overflow-hidden rounded-card bg-ink-soft ${figure.square ? "aspect-square" : "aspect-[8/5]"}`}
        style={figure.nativeAspect ? { aspectRatio: `${width} / ${height}` } : undefined}
      >
        <div data-reveal-inner className="media-bleed">
          <Image
            src={src}
            alt={figure.alt}
            fill
            sizes={split ? "(min-width: 768px) 440px, 100vw" : "(min-width: 1024px) 900px, 100vw"}
            quality={90}
            className="object-cover"
            placeholder={blurDataURL ? "blur" : "empty"}
            blurDataURL={blurDataURL}
          />
          <LoopVideo
            mp4={`${directory}/${figure.file}.mp4`}
            webm={figure.webm ? `${directory}/${figure.file}.webm` : undefined}
          />
        </div>
      </figure>
    );
  }

  if (figure.style === "states") {
    return (
      <figure
        data-reveal="media"
        className="grid justify-items-center gap-5 rounded-card bg-ink-soft p-3 sm:grid-cols-3 sm:gap-7.5 sm:p-6 md:px-10"
      >
        {figure.images.map(({ file, alt }) => (
          <StillImage
            key={file}
            src={`${directory}/${file}`}
            alt={alt}
            sizes="(min-width: 640px) 250px, 80vw"
            className="h-auto w-full max-w-62.5"
          />
        ))}
      </figure>
    );
  }

  return (
    <figure
      data-reveal="media"
      className={
        figure.style === "responsive" ? "grid gap-6 sm:grid-cols-[578fr_298fr]" : undefined
      }
    >
      {figure.images.map(({ file, alt, style, frame }) => {
        const { panel, image, sizes } = stillStyles[style];
        if (frame) {
          return (
            <div
              key={file}
              className="flex items-center justify-center overflow-hidden rounded-card bg-ink-soft"
              style={{
                aspectRatio: `${frame.width} / ${frame.height}`,
                paddingInline: `${(100 * frame.inset) / frame.width}%`,
              }}
            >
              <div
                className="w-full overflow-hidden"
                style={
                  frame.crop
                    ? {
                        aspectRatio: `${frame.width - 2 * frame.inset} / ${frame.height - 2 * frame.inset}`,
                      }
                    : undefined
                }
              >
                <StillImage
                  src={`${directory}/${file}`}
                  alt={alt}
                  sizes={
                    split
                      ? `(min-width: 768px) ${frame.width === 440 ? 440 : 404}px, 100vw`
                      : frame.inset === 0
                        ? "(min-width: 1024px) 900px, 100vw"
                        : sizes
                  }
                  className="h-auto w-full"
                />
              </div>
            </div>
          );
        }
        return (
          <div
            key={file}
            className={`flex justify-center overflow-hidden rounded-card bg-ink-soft ${panel}`}
          >
            <StillImage
              src={`${directory}/${file}`}
              alt={alt}
              sizes={sizes}
              className={`h-auto max-w-none self-start object-contain ${image} ${style === "menu" || style === "sign-in" ? "self-center" : ""}`}
            />
          </div>
        );
      })}
    </figure>
  );
}
