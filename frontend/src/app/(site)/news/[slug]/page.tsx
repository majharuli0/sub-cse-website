import { notFound } from "next/navigation"

import { Container } from "@/components/layout/container"
import { AdmissionCta } from "@/components/shared/admission-cta"
import { JsonLd } from "@/components/shared/json-ld"
import { PageBreadcrumbs, type Crumb } from "@/components/shared/page-breadcrumbs"
import { Reveal } from "@/components/shared/reveal"
import { Section, SectionHeader } from "@/components/shared/section"
import { FacebookIcon, LinkedinIcon } from "@/components/shared/social-icons"
import { ToneBadge } from "@/components/shared/tone-badge"
import { updateLinks } from "@/config/site"
import { NewsCard, StoryPhoto, storyPath } from "@/features/updates/components/news-card"
import { UpdateDate, UpdateMeta } from "@/features/updates/components/update-meta"
import { getNewsStory, newsPage } from "@/features/updates/data/news"
import type { NewsStory } from "@/features/updates/types"
import { absoluteUrl, breadcrumbJsonLd, newsArticleJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"
import { cn } from "@/lib/utils"

export const ensureStatic = "navigation"

const { categories, stories, placeholders: ph, cta } = newsPage
const categoryOf = (story: NewsStory) => categories.find(({ key }) => key === story.category) ?? categories[0]

/** Up to 3 other stories, newest first. Placeholder stories (no source yet) are left out. */
function moreStories(story: NewsStory) {
  return stories.filter((other) => other.slug !== story.slug && other.source).slice(0, 3)
}

function shareLinks(url: string) {
  const encoded = encodeURIComponent(url)
  return [
    { label: "Share on Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encoded}`, icon: FacebookIcon },
    {
      label: "Share on LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`,
      icon: LinkedinIcon,
    },
  ]
}

export function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }))
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">) {
  const story = getNewsStory((await params).slug)
  if (!story) return buildMetadata({ title: "Story not found", noIndex: true })

  return buildMetadata({
    title: story.title,
    description: story.excerpt,
    path: storyPath(story),
    image: story.image?.src,
  })
}

export default async function NewsStoryPage({ params }: PageProps<"/news/[slug]">) {
  const story = getNewsStory((await params).slug)
  if (!story) notFound()

  const path = storyPath(story)
  const category = categoryOf(story)
  const body = story.body ?? ph.body
  // Real photos, else the design's empty slots.
  const gallery = story.gallery ?? Array.from({ length: ph.gallery }, () => undefined)
  const more = moreStories(story)
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "News", path: updateLinks.news },
    { name: story.title, path },
  ]

  return (
    <>
      <JsonLd
        data={[
          newsArticleJsonLd({
            path,
            title: story.title,
            description: story.excerpt,
            image: story.image?.src,
            datePublished: story.date,
            sameAs: story.source,
          }),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <article aria-labelledby="story-title">
        <header className="border-b border-line bg-surface pt-[18px] pb-7 sm:pt-7 sm:pb-10">
          <Container className="max-w-[880px]">
            <PageBreadcrumbs crumbs={crumbs} />
            <Reveal className="mt-7">
              <UpdateMeta>
                <ToneBadge tone={category.tone}>{category.badge ?? category.label}</ToneBadge>
                <UpdateDate date={story.date} />
              </UpdateMeta>
            </Reveal>
            <Reveal index={1}>
              <h1
                id="story-title"
                className="my-3.5 text-[28px] leading-[1.15] font-semibold tracking-[-0.02em] break-words text-heading sm:text-[44px]"
              >
                {story.title}
              </h1>
            </Reveal>
            <Reveal index={2}>
              <p className="text-[17px] leading-[1.6] text-ink-2 sm:text-xl">{story.excerpt}</p>
            </Reveal>
          </Container>
        </header>

        <Container className="max-w-[880px]">
          <Reveal className="mt-6 sm:mt-9">
            <StoryPhoto
              image={story.image}
              priority
              sizes="(min-width: 881px) 800px, 100vw"
              className="aspect-video rounded-md"
            />
          </Reveal>

          <Reveal className="mt-8">
            {body.map((paragraph) => (
              <p key={paragraph} className="mb-5 text-base leading-[1.8] text-foreground sm:text-lg">
                {paragraph}
              </p>
            ))}
          </Reveal>

          {gallery.length > 0 && (
            <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {gallery.map((photo, i) => {
                // On phones (2 per row) an odd last photo takes the whole row.
                const wide = gallery.length % 2 === 1 && i === gallery.length - 1
                return (
                  <Reveal
                    as="li"
                    key={photo?.src ?? i}
                    index={i}
                    className={cn("min-w-0", wide && "max-sm:col-span-2")}
                  >
                    <StoryPhoto
                      image={photo}
                      sizes={wide ? "(min-width: 561px) 260px, 100vw" : "(min-width: 561px) 260px, 50vw"}
                      className={cn("aspect-[4/3] rounded-md", wide && "max-sm:aspect-[8/3]")}
                    />
                  </Reveal>
                )
              })}
            </ul>
          )}

          <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <div className="flex items-center gap-2.5 text-[15px] font-semibold text-ink-2">
              <span>Share</span>
              {shareLinks(absoluteUrl(path)).map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener"
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-sm border border-line-strong text-heading transition-colors hover:border-heading"
                >
                  <Icon className="size-[18px]" />
                </a>
              ))}
            </div>
          </div>
        </Container>
      </article>

      {more.length > 0 && (
        <Section className="pt-14 sm:pt-20">
          <SectionHeader title="More stories" className="mb-5" />
          <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
            {more.map((other, i) => (
              <Reveal as="li" key={other.slug} index={i} className="min-w-0">
                <NewsCard story={other} category={categoryOf(other)} excerpt={false} />
              </Reveal>
            ))}
          </ul>
        </Section>
      )}

      <AdmissionCta className="mt-16 sm:mt-24" copy={cta} primary={cta.primary} />
    </>
  )
}
