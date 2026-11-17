import { JsonLd } from "@/components/shared/json-ld"
import type { Crumb } from "@/components/shared/page-breadcrumbs"
import { updateLinks } from "@/config/site"
import { AuthorGuide } from "@/features/conference/components/author-guide"
import { ConferenceHero } from "@/features/conference/components/conference-hero"
import { ConferenceNav } from "@/features/conference/components/conference-nav"
import {
  ConferenceAbout,
  ConferenceCommittees,
  ConferenceContact,
  ConferenceDates,
  ConferenceProgram,
  ConferenceRegistration,
  ConferenceSpeakers,
  ConferenceSponsors,
  ConferenceTracks,
  ConferenceVenue,
} from "@/features/conference/components/conference-sections"
import { conferencePage as page } from "@/features/conference/data/conference"
import { eventFonts } from "@/lib/event-fonts"
import { breadcrumbJsonLd, pageJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"
import { cn } from "@/lib/utils"

export const ensureStatic = "navigation"

const path = updateLinks.conference
const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Updates", path: updateLinks.news },
  { name: "Conference 2027", path },
]

export const metadata = buildMetadata({ title: page.meta.title, description: page.meta.description, path })

export default function ConferencePage() {
  return (
    <div className={cn("conf", eventFonts)}>
      <JsonLd
        data={[
          pageJsonLd({ type: "WebPage", path, title: page.meta.title, description: page.meta.description }),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <ConferenceNav sections={page.sections} aliases={{ about: "overview" }} cta={page.hero.actions.primary} />
      <ConferenceHero titleId="conference-title" crumbs={crumbs} hero={page.hero} quickLinks={page.quickLinks} />
      <ConferenceAbout about={page.about} />
      <ConferenceTracks cfp={page.cfp} />
      <ConferenceDates dates={page.dates} />
      <ConferenceSpeakers speakers={page.speakers} />
      <AuthorGuide authors={page.authors} />
      <ConferenceProgram program={page.program} />
      <ConferenceRegistration registration={page.registration} />
      <ConferenceVenue venue={page.venue} />
      <ConferenceCommittees committees={page.committees} />
      <ConferenceSponsors sponsors={page.sponsors} />
      <ConferenceContact contact={page.contact} />
    </div>
  )
}
