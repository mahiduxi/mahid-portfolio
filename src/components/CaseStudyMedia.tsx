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
    const src = `${directory}/${figure.file}.jpg`;
    const { blurDataURL } = requireMedia(src);
    return (
      <figure
        className={`relative isolate overflow-hidden rounded-card bg-ink-soft ${figure.square ? "aspect-square" : "aspect-[8/5]"}`}
      >
        <Image
          src={src}
          alt={figure.alt}
          fill
          sizes={split ? "(min-width: 768px) 440px, 94vw" : "(min-width: 1024px) 900px, 94vw"}
          className="object-cover"
          placeholder={blurDataURL ? "blur" : "empty"}
          blurDataURL={blurDataURL}
        />
        <LoopVideo mp4={`${directory}/${figure.file}.mp4`} />
        <figcaption className="absolute top-2 left-2 inline-flex max-w-[calc(100%-1rem)] items-center gap-1.5 rounded-full bg-black px-2.5 py-1 text-xs text-white sm:top-4 sm:left-4">
          <Image src={`${directory}/play.svg`} alt="" width={10} height={10} unoptimized />
          Motion · {figure.label}
        </figcaption>
      </figure>
    );
  }

  if (figure.style === "states") {
    return (
      <figure className="grid justify-items-center gap-5 rounded-card bg-ink-soft p-3 sm:grid-cols-3 sm:gap-7.5 sm:p-6 md:px-10">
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
      className={
        figure.style === "responsive" ? "grid gap-6 sm:grid-cols-[578fr_298fr]" : undefined
      }
    >
      {figure.images.map(({ file, alt, style }) => {
        const { panel, image, sizes } = stillStyles[style];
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
