import { Fragment } from "react"

import { AdmissionCta } from "@/components/shared/admission-cta"
import { JsonLd } from "@/components/shared/json-ld"
import { PageHero, type Crumb } from "@/components/shared/page-hero"
import { SectionNav } from "@/components/shared/section-nav"
import { aboutLinks } from "@/config/site"
import { AboutOverview } from "@/features/about/components/about-overview"
import { ChairmanMessage } from "@/features/about/components/chairman-message"
import { ContactVisit } from "@/features/about/components/contact-visit"
import { HistoryTimeline } from "@/features/about/components/history-timeline"
import { VisionMission } from "@/features/about/components/vision-mission"
import { aboutPage } from "@/features/about/data/about"
import { breadcrumbJsonLd, pageJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"

export const ensureStatic = "navigation"

const path = aboutLinks.about
const { intro } = aboutPage
const crumbs: Crumb[] = [{ name: "Home", path: "/" }, { name: "About" }, { name: "About CSE", path }]

const { overview, mission, chairman, history, contact } = aboutPage

/** The page's sections in order. A section, and its section nav link, only appears when it has content. */
const sections = [
  overview && { id: "overview", label: "Overview", content: <AboutOverview id="overview" overview={overview} /> },
  mission && { id: "mission", label: "Mission and vision", content: <VisionMission id="mission" mission={mission} /> },
  chairman && {
    id: "chairman",
    label: "Chairman's message",
    content: <ChairmanMessage id="chairman" chairman={chairman} />,
  },
  history && { id: "history", label: "History", content: <HistoryTimeline id="history" history={history} /> },
  contact && { id: "contact", label: "Contact", content: <ContactVisit id="contact" contact={contact} /> },
].filter((section) => section !== undefined)

export const metadata = buildMetadata({ title: "About CSE", description: intro.summary, path, image: intro.image?.src })

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          pageJsonLd({
            type: "AboutPage",
            path,
            title: intro.title,
            description: intro.summary,
            image: intro.image?.src,
          }),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <PageHero titleId="about-title" crumbs={crumbs} {...intro} />
      {sections.length > 0 && (
        <SectionNav sections={sections.map(({ id, label }) => ({ id, label }))} apply={aboutPage.apply} />
      )}

      {sections.map((section) => (
        <Fragment key={section.id}>{section.content}</Fragment>
      ))}

      <AdmissionCta className="mt-16 sm:mt-24" />
    </>
  )
}
