import Image from "next/image"

import { Eyebrow } from "@/components/shared/eyebrow"
import { ParallaxImage } from "@/components/shared/parallax"
import { PhotoPlaceholder } from "@/components/shared/photo-placeholder"
import { Reveal } from "@/components/shared/reveal"
import type { Feature, Media } from "@/features/about/types"
import { cn } from "@/lib/utils"

type MediaFrameProps = {
  media: Media
  /** Size of the photo frame, e.g. "aspect-[4/3]" or "h-[190px]". */
  className?: string
  /** Size of the "Photo needed" slot, e.g. "min-h-[360px]". Defaults to `className`. */
  placeholderClassName?: string
  sizes?: string
  index?: number
}

/** A photo (wiped in once loaded, drifting slightly on scroll) or a "Photo needed" slot. */
export function MediaFrame({
  media,
  className,
  placeholderClassName = className,
  sizes = "(min-width: 861px) 600px, 100vw",
  index = 0,
}: MediaFrameProps) {
  if (!media.image) {
    return (
      <Reveal index={index} className="flex">
        <PhotoPlaceholder caption={media.placeholder} className={placeholderClassName} />
      </Reveal>
    )
  }

  return (
    <Reveal variant="image" index={index} className={cn("overflow-hidden rounded-[14px] bg-placeholder", className)}>
      <ParallaxImage strength={5}>
        <Image
          src={media.image.src}
          alt={media.image.alt}
          fill
          sizes={sizes}
          className="object-cover"
          style={{ objectPosition: media.image.position }}
        />
      </ParallaxImage>
    </Reveal>
  )
}

export const featureTitle = "text-[29px] leading-[1.15] font-semibold tracking-[-0.015em] text-heading sm:text-[34px]"
export const featureBody = "mt-3.5 text-[17px] leading-[1.75] text-ink-2"

/** Eyebrow, heading and paragraphs of a feature. */
export function FeatureText({
  id,
  feature,
}: {
  id: string
  feature: Pick<Feature, "eyebrow" | "title" | "paragraphs">
}) {
  return (
    <>
      <Eyebrow className="mb-3">{feature.eyebrow}</Eyebrow>
      <h2 id={id} className={featureTitle}>
        {feature.title}
      </h2>
      {feature.paragraphs.map((paragraph) => (
        <p key={paragraph} className={featureBody}>
          {paragraph}
        </p>
      ))}
    </>
  )
}

type FeatureSplitProps = {
  media: Media
  /** Photo on the left on large screens (it always comes after the text on phones). */
  reverse?: boolean
  mediaClassName?: string
  placeholderClassName?: string
  children: React.ReactNode
}

/** Text beside a photo, two columns from `lg`, stacked below. */
export function FeatureSplit({ media, reverse, mediaClassName, placeholderClassName, children }: FeatureSplitProps) {
  return (
    <div className="grid items-center gap-7 lg:grid-cols-2 lg:gap-14">
      <Reveal className={cn(reverse && "lg:order-2")}>{children}</Reveal>
      <MediaFrame
        media={media}
        index={1}
        className={mediaClassName ?? "aspect-[4/3]"}
        placeholderClassName={placeholderClassName}
      />
    </div>
  )
}
