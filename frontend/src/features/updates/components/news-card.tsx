import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { ToneBadge } from "@/components/shared/tone-badge"
import { updateLinks } from "@/config/site"
import { UpdateDate, UpdateMeta } from "@/features/updates/components/update-meta"
import type { ImageRef, NewsCategory, NewsStory } from "@/features/updates/types"
import { cn } from "@/lib/utils"

export const storyPath = (story: NewsStory) => `${updateLinks.news}/${story.slug}`

type StoryPhotoProps = { image?: ImageRef; sizes?: string; priority?: boolean; className?: string }

/** A story's photo; nothing when the story has none. Size it with `className`. */
export function StoryPhoto({ image, sizes, priority, className }: StoryPhotoProps) {
  if (!image) return null
  return (
    <span className={cn("relative flex items-center justify-center overflow-hidden bg-placeholder", className)}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        {...(priority && { loading: "eager", fetchPriority: "high" })}
        className="object-cover"
        style={{ objectPosition: image.position }}
      />
    </span>
  )
}

function StoryMeta({ story, category }: { story: NewsStory; category: NewsCategory }) {
  return (
    <UpdateMeta>
      {(category.badge || category.label) && (
        <ToneBadge tone={category.tone}>{category.badge ?? category.label}</ToneBadge>
      )}
      <UpdateDate date={story.date} />
    </UpdateMeta>
  )
}

function MoreArrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-heading">
      {children}
      <ArrowRight aria-hidden strokeWidth={2.2} className="size-[18px]" />
    </span>
  )
}

type CardProps = { story: NewsStory; category: NewsCategory; className?: string }

/** The newest story that matches the filters: a wide card with the photo beside the text from `lg`. */
export function NewsFeature({ story, category, className }: CardProps) {
  return (
    <Link
      href={storyPath(story)}
      className={cn(
        "group grid overflow-hidden rounded-md border border-line bg-card transition-shadow duration-300 hover:shadow-[0_16px_36px_rgb(var(--shadow-color)/0.12)]",
        story.image && "lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]",
        className
      )}
    >
      <StoryPhoto
        image={story.image}
        priority
        sizes="(min-width: 1241px) 680px, (min-width: 861px) 55vw, 100vw"
        className="aspect-video lg:aspect-auto lg:min-h-[380px]"
      />
      <span className="flex min-w-0 flex-col justify-center gap-3.5 p-5 sm:p-7 xl:p-10">
        <span className="text-[13px] font-semibold tracking-[0.08em] text-warm uppercase">Latest story</span>
        <StoryMeta story={story} category={category} />
        <h2 className="line-clamp-4 text-[23px] leading-[1.2] font-semibold tracking-[-0.015em] break-words text-heading group-hover:underline group-hover:underline-offset-[5px] sm:text-[28px] xl:text-[32px]">
          {story.title}
        </h2>
        <p className="line-clamp-4 text-base leading-[1.65] text-ink-2 sm:text-[17px]">{story.excerpt}</p>
        <MoreArrow>Read the full story</MoreArrow>
      </span>
    </Link>
  )
}

/**
 * A story in the grid. `excerpt={false}` for the shorter cards under a story ("More stories").
 * Without a photo, the summary fills the photo's place (cut short when long), so the cards in a row
 * still line up, and it isn't repeated under the title.
 */
export function NewsCard({ story, category, excerpt = true, className }: CardProps & { excerpt?: boolean }) {
  const summaryPanel = !story.image && !!story.excerpt
  return (
    <Link
      href={storyPath(story)}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-md border border-line bg-card transition-[translate,box-shadow] duration-300 hover:-translate-y-[3px] hover:shadow-card",
        className
      )}
    >
      {summaryPanel ? (
        <span className="flex aspect-[16/10] items-center bg-tint-primary px-[18px] sm:px-[22px]">
          <span className="line-clamp-5 border-l-[3px] border-brand pl-3.5 text-[15px] leading-[1.6] break-words text-ink-2 sm:text-base">
            {story.excerpt}
          </span>
        </span>
      ) : (
        <StoryPhoto
          image={story.image}
          sizes="(min-width: 1101px) 400px, (min-width: 561px) 50vw, 100vw"
          className="aspect-[16/10]"
        />
      )}
      <span className="flex flex-1 flex-col gap-2.5 px-[18px] pt-4 pb-[18px] sm:px-[22px] sm:pt-5 sm:pb-[22px]">
        <StoryMeta story={story} category={category} />
        <h3 className="line-clamp-3 text-lg leading-[1.3] font-semibold break-words text-heading group-hover:underline group-hover:underline-offset-4 sm:text-xl">
          {story.title}
        </h3>
        {excerpt && !summaryPanel && (
          <p className="line-clamp-3 text-[15px] leading-[1.6] text-ink-2">{story.excerpt}</p>
        )}
        <span className="mt-auto pt-1">
          <MoreArrow>Read more</MoreArrow>
        </span>
      </span>
    </Link>
  )
}
