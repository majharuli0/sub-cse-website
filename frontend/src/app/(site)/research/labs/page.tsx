import Link from "next/link"
import { ArrowRight, BookOpen, ExternalLink, MessageSquareText, MousePointer2, Search } from "lucide-react"

import { Container } from "@/components/layout/container"
import { AdmissionCta } from "@/components/shared/admission-cta"
import { JsonLd } from "@/components/shared/json-ld"
import type { Crumb } from "@/components/shared/page-breadcrumbs"
import { Reveal } from "@/components/shared/reveal"
import { researchLinks } from "@/config/site"
import { LabCard, labCounts, labPeople, labSearchText } from "@/features/research/components/lab-parts"
import { LabsExplorer } from "@/features/research/components/labs-explorer"
import { getCachedFaculty, getCachedResearchLabs, withPageHeader } from "@/api/cached"
import { labPath, labsPage } from "@/features/research/data/labs"
import { breadcrumbJsonLd, itemListJsonLd, pageJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"
import { cn } from "@/lib/utils"

export const ensureStatic = "navigation"

const path = researchLinks.labs
const { intro: baseIntro, themes, join, journal, projects, cta: baseCta } = labsPage
// "Research" has no page of its own (like "People" on the faculty page).
const crumbs: Crumb[] = [{ name: "Home", path: "/" }, { name: "Research" }, { name: baseIntro.title, path }]

export async function generateMetadata() {
  const { intro } = await withPageHeader("research_labs", baseIntro)
  return buildMetadata({ title: intro.title, description: intro.summary, path, image: intro.image?.src })
}

const stepIcons = [Search, MousePointer2, BookOpen, MessageSquareText]

export default async function ResearchLabsPage() {
  const { intro, cta } = await withPageHeader("research_labs", baseIntro, baseCta)
  const [labs, { members }] = await Promise.all([getCachedResearchLabs(), getCachedFaculty()])
  const counts = labs.map((lab) => labCounts(lab, members))
  const researchers = new Set(
    labs.flatMap((lab) => {
      const { head, faculty } = labPeople(lab, members)
      return [head, ...faculty].flatMap((member) => member?.id ?? [])
    })
  )
  const sum = (key: keyof (typeof counts)[number]) => counts.reduce((total, count) => total + count[key], 0)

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
          itemListJsonLd({
            path,
            title: intro.title,
            items: labs.map((lab) => ({ name: lab.name, path: labPath(lab) })),
          }),
          breadcrumbJsonLd(crumbs),
        ]}
      />

      <LabsExplorer
        crumbs={crumbs}
        intro={intro}
        themes={themes}
        stats={[
          { value: labs.length, label: "research labs" },
          { value: researchers.size, label: "faculty researchers" },
          { value: sum("papers"), label: "publications" },
          { value: sum("projects"), label: "projects" },
        ]}
        items={labs.map((lab) => ({
          key: lab.slug,
          themes: lab.themes,
          text: labSearchText(lab, members),
          card: <LabCard lab={lab} members={members} />,
        }))}
      />

      <section aria-labelledby="join-title" className="mt-[72px] bg-surface py-14 sm:mt-24 sm:py-20">
        <Container>
          <Reveal>
            <h2
              id="join-title"
              className="text-[29px] leading-[1.15] font-semibold tracking-[-0.015em] text-heading sm:text-[34px]"
            >
              {join.title}
            </h2>
            <p className="mt-2 text-muted-foreground">{join.text}</p>
          </Reveal>
          <ol className="mt-7 grid gap-3 sm:mt-9 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">
            {join.steps.map((step, i) => {
              const Icon = stepIcons[i % stepIcons.length]
              return (
                <Reveal
                  as="li"
                  key={step.title}
                  index={i}
                  className={cn(
                    "relative grid grid-cols-[48px_minmax(0,1fr)] gap-x-4 rounded-[12px] border border-line bg-card p-5 sm:block sm:p-[26px]",
                    // Arrow to the next step, in the gap (4 in a row only).
                    i < join.steps.length - 1 &&
                      "xl:after:absolute xl:after:top-[52px] xl:after:-right-[19px] xl:after:size-2.5 xl:after:rotate-45 xl:after:border-t-2 xl:after:border-r-2 xl:after:border-line-strong xl:after:content-['']"
                  )}
                >
                  <span
                    aria-hidden
                    className="row-span-3 grid size-12 place-items-center rounded-full bg-primary text-primary-foreground sm:size-14"
                  >
                    <Icon strokeWidth={2} className="size-6" />
                  </span>
                  <span className="block text-[13px] font-semibold tracking-[0.06em] text-brand-ink uppercase sm:mt-[18px]">
                    Step {i + 1}
                  </span>
                  <span className="mt-0.5 mb-1.5 block text-[19px] font-semibold text-heading sm:text-[21px]">
                    {step.title}
                  </span>
                  <span className="block text-[15px] leading-[1.55] text-ink-2">{step.text}</span>
                </Reveal>
              )
            })}
          </ol>
        </Container>
      </section>

      <Container>
        <div className="mt-7 grid gap-3.5 sm:grid-cols-2 sm:gap-5">
          <Reveal className="min-w-0">
            <a
              href={journal.link.href}
              target="_blank"
              rel="noopener"
              className="group flex h-full flex-col items-start gap-3.5 rounded-md border border-panel bg-panel p-5 text-white sm:p-7"
            >
              <span className="rounded-full bg-white/14 px-3 py-[5px] text-[13px] font-semibold">{journal.label}</span>
              <h2 className="mt-1 text-xl leading-[1.3] font-semibold group-hover:underline group-hover:underline-offset-4 sm:text-[22px]">
                {journal.title}
              </h2>
              <p className="text-base leading-[1.6] text-on-panel">{journal.text}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 text-[15px] font-semibold">
                {journal.link.label}
                <ExternalLink aria-hidden strokeWidth={2.2} className="size-[18px]" />
              </span>
            </a>
          </Reveal>
          <Reveal index={1} className="min-w-0">
            <Link
              href={projects.link.href}
              className="group flex h-full flex-col items-start gap-3.5 rounded-md border border-line bg-card p-5 transition-[border-color,box-shadow] duration-200 hover:border-line-strong hover:shadow-[0_12px_28px_rgb(var(--shadow-color)/0.1)] sm:p-7"
            >
              <span className="rounded-full bg-tint-accent px-3 py-[5px] text-[13px] font-semibold text-brand-ink">
                {projects.label}
              </span>
              <h2 className="mt-1 text-xl leading-[1.3] font-semibold text-heading group-hover:underline group-hover:underline-offset-4 sm:text-[22px]">
                {projects.title}
              </h2>
              <p className="text-base leading-[1.6] text-ink-2">{projects.text}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 text-[15px] font-semibold text-heading">
                {projects.link.label}
                <ArrowRight aria-hidden strokeWidth={2.2} className="size-[18px]" />
              </span>
            </Link>
          </Reveal>
        </div>
      </Container>

      <AdmissionCta className="mt-16 sm:mt-24" copy={cta} />
    </>
  )
}
