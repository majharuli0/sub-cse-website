import { notFound } from "next/navigation"

import { getCachedNews, getCachedNewsStory } from "@/api/cached"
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
import { StoryGallery } from "@/features/updates/components/story-gallery"
import { UpdateDate, UpdateMeta } from "@/features/updates/components/update-meta"
import { newsPage } from "@/features/updates/data/news"
import type { NewsCategory, NewsStory } from "@/features/updates/types"
import { absoluteUrl, breadcrumbJsonLd, newsArticleJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"

export const ensureStatic = "navigation"

const { cta } = newsPage
/** Stands in for the story list while there are no stories, which a build with Cache Components needs. */
const NO_STORIES = "__no-stories__"

const categoryOf = (categories: NewsCategory[], story: NewsStory): NewsCategory =>
  categories.find(({ key }) => key === story.category) ?? { key: story.category, label: "", tone: "primary" }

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

/** Stories published later are rendered on their first visit, then cached like the rest. */
export async function generateStaticParams() {
  const { stories } = await getCachedNews()
  return stories.length > 0 ? stories.map((story) => ({ slug: story.slug })) : [{ slug: NO_STORIES }]
}

async function storyFor(slug: string) {
  return slug === NO_STORIES ? null : getCachedNewsStory(slug)
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">) {
  const story = await storyFor((await params).slug)
  if (!story) return buildMetadata({ title: "Story not found", noIndex: true })

  return buildMetadata({
    title: story.title,
    description: story.excerpt,
    path: storyPath(story),
    image: story.image?.src,
  })
}

export default async function NewsStoryPage({ params }: PageProps<"/news/[slug]">) {
  const [story, { stories, categories }] = await Promise.all([storyFor((await params).slug), getCachedNews()])
  if (!story) notFound()

  const path = storyPath(story)
  const category = categoryOf(categories, story)
  const body = story.body ?? []
  const gallery = story.gallery ?? []
  // Up to 3 other stories, newest first.
  const more = stories.filter((other) => other.slug !== story.slug).slice(0, 3)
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
                {(category.badge || category.label) && (
                  <ToneBadge tone={category.tone}>{category.badge ?? category.label}</ToneBadge>
                )}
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
          {story.image && (
            <Reveal className="mt-6 sm:mt-9">
              <StoryPhoto
                image={story.image}
                priority
                sizes="(min-width: 881px) 800px, 100vw"
                className="aspect-video rounded-md"
              />
            </Reveal>
          )}

          {body.length > 0 && (
            <Reveal className="mt-8">
              {body.map((paragraph, i) => (
                <p key={i} className="mb-5 text-base leading-[1.8] text-foreground sm:text-lg">
                  {paragraph}
                </p>
              ))}
            </Reveal>
          )}

          {gallery.length > 0 && (
            <Reveal>
              <StoryGallery
                photos={gallery}
                tag={category.badge ?? category.label}
                className={body.length > 0 ? "mt-3" : "mt-8"}
              />
            </Reveal>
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
                <NewsCard story={other} category={categoryOf(categories, other)} excerpt={false} />
              </Reveal>
            ))}
          </ul>
        </Section>
      )}

      <AdmissionCta className="mt-16 sm:mt-24" copy={cta} primary={cta.primary} />
    </>
  )
}
