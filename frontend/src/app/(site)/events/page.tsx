import { getCachedEvents, withPageHeader } from "@/api/cached"
import { AdmissionCta } from "@/components/shared/admission-cta"
import { JsonLd } from "@/components/shared/json-ld"
import type { Crumb } from "@/components/shared/page-breadcrumbs"
import { PanelHero } from "@/components/shared/panel-hero"
import { updateLinks } from "@/config/site"
import { EventDirectory } from "@/features/updates/components/event-directory"
import { eventsPage } from "@/features/updates/data/events"
import { getToday } from "@/features/updates/data/today"
import { breadcrumbJsonLd, eventsJsonLd, pageJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"

export const ensureStatic = "navigation"

const path = updateLinks.events
// The events come from Laravel; the page's text around them stays in the static file.
const { intro: baseIntro, cta: baseCta } = eventsPage
const crumbs: Crumb[] = [{ name: "Home", path: "/" }, { name: "Updates" }, { name: "Events", path }]

export async function generateMetadata() {
  const { intro } = await withPageHeader("events", baseIntro)
  return buildMetadata({ title: intro.title, description: intro.summary, path, image: intro.image?.src })
}

export default async function EventsPage() {
  const { intro, cta } = await withPageHeader("events", baseIntro, baseCta)
  const [today, { events, types }] = await Promise.all([getToday(), getCachedEvents()])

  return (
    <>
      <JsonLd
        data={[
          pageJsonLd({
            type: "CollectionPage",
            path,
            title: intro.title,
            description: intro.summary,
            image: intro.image?.src,
          }),
          // Only events with a date can be an Event in search results.
          eventsJsonLd({
            path,
            title: intro.title,
            events: events.flatMap((event) =>
              event.date
                ? [
                    {
                      name: event.title,
                      description: event.text,
                      startDate: event.date,
                      endDate: event.endDate,
                      venue: event.venue,
                      url: event.action?.href,
                    },
                  ]
                : []
            ),
          }),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <PanelHero titleId="events-title" crumbs={crumbs} {...intro} />
      <EventDirectory types={types} events={events} today={today} />

      <AdmissionCta className="mt-16 sm:mt-24" copy={cta} primary={cta.primary} />
    </>
  )
}
