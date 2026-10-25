import { AdmissionCta } from "@/components/shared/admission-cta"
import { JsonLd } from "@/components/shared/json-ld"
import { PageHero, type Crumb } from "@/components/shared/page-hero"
import { SectionNav } from "@/components/shared/section-nav"
import { AboutOverview } from "@/features/about/components/about-overview"
import { ChairmanMessage } from "@/features/about/components/chairman-message"
import { ContactVisit } from "@/features/about/components/contact-visit"
import { HistoryTimeline } from "@/features/about/components/history-timeline"
import { VisionMission } from "@/features/about/components/vision-mission"
import { aboutPage } from "@/features/about/data/about"
import { breadcrumbJsonLd, pageJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"

export const ensureStatic = "navigation"

const path = "/about"
const { intro } = aboutPage
const crumbs: Crumb[] = [{ name: "Home", path: "/" }, { name: "About" }, { name: "About CSE", path }]

const sections = [
  { id: "overview", label: "Overview" },
  { id: "mission", label: "Mission and vision" },
  { id: "chairman", label: "Chairman's message" },
  { id: "history", label: "History" },
  { id: "contact", label: "Contact" },
]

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
      <SectionNav sections={sections} apply={aboutPage.apply} />

      <AboutOverview id="overview" overview={aboutPage.overview} />
      <VisionMission id="mission" mission={aboutPage.mission} />
      <ChairmanMessage id="chairman" chairman={aboutPage.chairman} />
      <HistoryTimeline id="history" history={aboutPage.history} />
      <ContactVisit id="contact" contact={aboutPage.contact} />

      <AdmissionCta className="mt-16 sm:mt-24" />
    </>
  )
}
