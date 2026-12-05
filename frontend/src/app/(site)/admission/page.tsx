import { ArrowDown, ArrowUpRight } from "lucide-react"

import { AdmissionCta } from "@/components/shared/admission-cta"
import { JsonLd } from "@/components/shared/json-ld"
import { type Crumb } from "@/components/shared/page-breadcrumbs"
import { PanelHero } from "@/components/shared/panel-hero"
import { Reveal } from "@/components/shared/reveal"
import { SectionNav } from "@/components/shared/section-nav"
import { Button } from "@/components/ui/button"
import { links } from "@/config/site"
import { AdmissionFaq } from "@/features/admission/components/admission-faq"
import { AdmissionPrograms } from "@/features/admission/components/admission-programs"
import { AdmissionRequirements } from "@/features/admission/components/admission-requirements"
import { AdmissionRoadmap } from "@/features/admission/components/admission-roadmap"
import { ChairmanWelcome } from "@/features/admission/components/chairman-welcome"
import { admissionPage } from "@/features/admission/data/admission"
import { getCachedAboutContent, getCachedProgramCards, getCachedSiteSettings } from "@/api/cached"
import { withoutPlaceholders } from "@/lib/placeholders"
import { breadcrumbJsonLd, pageJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"

export const ensureStatic = "navigation"

const path = links.admission
const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Admission", path },
]
const page = withoutPlaceholders(admissionPage)

const sections = [
  { id: "welcome", label: "Welcome" },
  { id: "programs", label: "Programs" },
  { id: "roadmap", label: "Roadmap" },
  { id: "requirements", label: "Requirements" },
  { id: "faq", label: "FAQ" },
]

export function generateMetadata() {
  return buildMetadata({
    title: "Admission",
    description: page.intro.summary,
    path,
    image: "/images/campus.jpg",
  })
}

export default async function AdmissionPage() {
  const [settings, { page: about }, programs] = await Promise.all([
    getCachedSiteSettings(),
    getCachedAboutContent(),
    getCachedProgramCards(),
  ])
  const { intro } = page
  const apply = settings.applyUrl
  const facts = settings.hotline
    ? [...intro.facts, { label: "Admission hotline", value: settings.hotline.number }]
    : intro.facts

  return (
    <>
      <JsonLd
        data={[
          pageJsonLd({ type: "WebPage", path, title: intro.title, description: intro.summary }),
          breadcrumbJsonLd(crumbs),
        ]}
      />

      <PanelHero
        titleId="admission-title"
        crumbs={crumbs}
        eyebrow={intro.eyebrow}
        title={intro.title}
        summary={intro.summary}
        image={{ src: "/images/campus.jpg" }}
      >
        {settings.banner.visible && (
          <Reveal index={3} className="mt-5">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-white ring-1 ring-white/20">
              <span aria-hidden className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-highlight opacity-75 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-highlight" />
              </span>
              {settings.banner.title}
            </p>
          </Reveal>
        )}

        <Reveal index={4} className="mt-7 flex flex-wrap gap-2.5">
          <Button asChild variant="white" size="brand" className="flex-1 sm:flex-none">
            <a href={apply}>
              Apply online
              <ArrowUpRight aria-hidden />
            </a>
          </Button>
          <Button asChild variant="outline-light" size="brand" className="flex-1 sm:flex-none">
            <a href="#roadmap">
              See the steps
              <ArrowDown aria-hidden />
            </a>
          </Button>
        </Reveal>

        <Reveal index={5} className="mt-9 sm:mt-12">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-white/10 ring-1 ring-white/15 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="flex flex-col gap-1 bg-panel/60 px-4 py-3.5 backdrop-blur-sm sm:px-5 sm:py-4"
              >
                <dt className="text-[13px] text-on-panel-muted">{fact.label}</dt>
                <dd className="text-[15px] font-semibold text-white sm:text-[17px]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </PanelHero>

      <SectionNav sections={sections} apply={{ label: "Apply online", href: apply }} />

      <ChairmanWelcome id="welcome" welcome={page.welcome} chairman={about.chairman} />
      <AdmissionPrograms id="programs" copy={page.programs} programs={programs} />
      <AdmissionRoadmap id="roadmap" roadmap={page.roadmap} applyUrl={apply} />
      <AdmissionRequirements id="requirements" requirements={page.requirements} applyUrl={apply} />
      <AdmissionFaq id="faq" faq={page.faq} contact={settings} />

      <AdmissionCta className="mt-16 sm:mt-24" primary={{ label: "Apply online", href: apply }} />
    </>
  )
}
