import Image from "next/image"

import { getCachedEvents, getCachedNotices } from "@/api/cached"
import { MoreLink } from "@/components/shared/more-link"
import { ParallaxImage } from "@/components/shared/parallax"
import { Reveal } from "@/components/shared/reveal"
import { Section, SectionHeader } from "@/components/shared/section"
import { SmartLink } from "@/components/shared/smart-link"
import { updateLinks } from "@/config/site"
import { homeNews } from "@/features/home/data/news"
import { StoryPhoto, storyPath } from "@/features/updates/components/news-card"
import { dateTile, formatDate, sortNotices, upcomingEvents } from "@/features/updates/dates"
import { newsPage } from "@/features/updates/data/news"
import { getToday } from "@/features/updates/data/today"
import type { UpdateEvent } from "@/features/updates/types"

type Item = { type: "News" | "Event"; date: string; title: string; href: string }

const story = (slug: string) => newsPage.stories.find((item) => item.slug === slug)
/** An event links out (register, course page) when it can, else to the events page. */
const eventHref = (event: UpdateEvent) => event.action?.href ?? updateLinks.events

/** The picks in features/home/data/news.ts, from the Updates lists. Picks that no longer exist are skipped. */
function homeItems(today: string, events: UpdateEvent[]) {
  const featured = story(homeNews.featured)
  const latest = homeNews.latest.flatMap((pick): Item[] => {
    if ("story" in pick) {
      const item = story(pick.story)
      return item ? [{ type: "News", date: formatDate(item.date), title: item.title, href: storyPath(item) }] : []
    }
    const event = events.find((item) => item.id === pick.event)
    if (!event) return []
    const date = event.registrationOpen ? "Registration open" : event.date ? formatDate(event.date) : "Date TBA"
    return [{ type: "Event", date, title: event.title, href: eventHref(event) }]
  })
  const upcoming = upcomingEvents(events, today).slice(0, homeNews.upcoming)
  return { featured, latest, upcoming }
}

/** The first notices from the notices page's list (pinned first). */
async function homeNotices() {
  const { notices, categories } = await getCachedNotices()
  return sortNotices(notices)
    .slice(0, homeNews.notices)
    .map((notice) => ({
      id: notice.id,
      category: categories.find(({ key }) => key === notice.category)?.label ?? notice.category,
      title: notice.title,
      // A notice with a web page links there; the others scroll to it on the notices page.
      href: notice.link ?? `${updateLinks.notices}#${notice.id}`,
    }))
}

export async function NewsEvents() {
  const [today, { events }, notices] = await Promise.all([getToday(), getCachedEvents(), homeNotices()])
  const { featured, latest, upcoming } = homeItems(today, events)

  return (
    <Section id="news" className="sm:pt-[88px] lg:pt-28">
      <SectionHeader
        title="News and events"
        subtitle="Latest stories, upcoming events and notices."
        actions={<MoreLink href={updateLinks.news}>See all updates</MoreLink>}
      />

      <div className="grid items-start gap-9 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
        {/* Stories */}
        <div>
          {featured && (
            <Reveal>
              <SmartLink
                href={storyPath(featured)}
                className="group grid items-center gap-4 border-b border-line pb-6 md:grid-cols-2 md:gap-6"
              >
                {featured.image ? (
                  <Reveal
                    variant="image"
                    className="relative aspect-[16/10] overflow-hidden rounded-xl md:aspect-[4/3]"
                  >
                    <ParallaxImage>
                      <Image
                        src={featured.image.src}
                        alt={featured.image.alt}
                        fill
                        sizes="(min-width: 861px) 30vw, (min-width: 681px) 45vw, 100vw"
                        className="object-cover"
                        style={{ objectPosition: featured.image.position }}
                      />
                    </ParallaxImage>
                  </Reveal>
                ) : (
                  <StoryPhoto className="aspect-[16/10] rounded-xl md:aspect-[4/3]" />
                )}
                <span>
                  <NewsMeta item={{ type: "News", date: formatDate(featured.date) }} />
                  <span className="my-2 line-clamp-3 block text-[19px] leading-[1.3] font-semibold text-heading transition-colors group-hover:text-brand-ink sm:text-[22px]">
                    {featured.title}
                  </span>
                  <span className="line-clamp-3 block text-[15px] leading-relaxed text-muted-foreground">
                    {featured.excerpt}
                  </span>
                </span>
              </SmartLink>
            </Reveal>
          )}

          <ul>
            {latest.map((item, i) => (
              <Reveal as="li" key={item.href + item.title} index={i}>
                <SmartLink href={item.href} className="group block border-b border-line py-4">
                  <NewsMeta item={item} />
                  <span className="mt-1 line-clamp-2 block text-base leading-snug font-semibold text-foreground transition-colors group-hover:text-brand-ink sm:text-[17px]">
                    {item.title}
                  </span>
                </SmartLink>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* Upcoming events + notices */}
        <aside
          id="upcoming"
          className="scroll-mt-24 md:grid md:grid-cols-2 md:gap-8 lg:block lg:border-l lg:border-line lg:pl-10"
        >
          <div>
            <AsideHeading>Upcoming events</AsideHeading>
            {upcoming.length > 0 ? (
              <ul>
                {upcoming.map((event, i) => {
                  const tile = dateTile(event)
                  return (
                    <Reveal as="li" key={event.id} index={i}>
                      <SmartLink href={eventHref(event)} className="group flex gap-3.5 border-b border-line py-3.5">
                        <span className="grid size-[52px] shrink-0 place-content-center rounded-lg border border-line-strong text-center text-heading">
                          <span className="text-base leading-tight font-semibold">{tile.day}</span>
                          <span className="text-[11px] text-muted-foreground">{tile.month}</span>
                        </span>
                        <span className="min-w-0">
                          <span className="line-clamp-2 block text-[15px] font-semibold text-foreground group-hover:text-brand-ink">
                            {event.title}
                          </span>
                          {event.venue && <span className="block text-[13px] text-subtle">{event.venue}</span>}
                        </span>
                      </SmartLink>
                    </Reveal>
                  )
                })}
              </ul>
            ) : (
              <p className="border-b border-line py-3.5 text-[15px] text-muted-foreground">
                No upcoming events right now.{" "}
                <MoreLink href={updateLinks.events} className="text-[15px]">
                  See past events
                </MoreLink>
              </p>
            )}
          </div>

          <div>
            <AsideHeading className="mt-7 md:mt-0 lg:mt-7">Notices</AsideHeading>
            <ul>
              {notices.map((notice, i) => (
                <Reveal as="li" key={notice.id} index={i}>
                  <SmartLink href={notice.href} className="group flex flex-col gap-0.5 border-b border-line py-3">
                    <span className="text-[13px] font-semibold text-brand-ink">{notice.category}</span>
                    <span className="line-clamp-2 text-[15px] font-medium text-foreground group-hover:underline">
                      {notice.title}
                    </span>
                  </SmartLink>
                </Reveal>
              ))}
            </ul>
            <MoreLink href={updateLinks.notices} className="mt-3.5 inline-block text-sm">
              All notices
            </MoreLink>
          </div>
        </aside>
      </div>
    </Section>
  )
}

function NewsMeta({ item }: { item: Pick<Item, "type" | "date"> }) {
  return (
    <span className="flex gap-2.5 text-[13px] text-subtle">
      <span className="font-semibold text-brand-ink">{item.type}</span>
      <span>{item.date}</span>
    </span>
  )
}

function AsideHeading({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <h3 className={`border-b-2 border-heading pb-2.5 text-[15px] font-semibold text-heading ${className ?? ""}`}>
      {children}
    </h3>
  )
}
