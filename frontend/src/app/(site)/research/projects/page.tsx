import Link from "next/link"

import { Container } from "@/components/layout/container"
import { AdmissionCta } from "@/components/shared/admission-cta"
import { Directory } from "@/components/shared/directory"
import { JsonLd } from "@/components/shared/json-ld"
import type { Crumb } from "@/components/shared/page-breadcrumbs"
import { PanelHero } from "@/components/shared/panel-hero"
import { Reveal } from "@/components/shared/reveal"
import { Button } from "@/components/ui/button"
import { researchLinks } from "@/config/site"
import { ProjectCard } from "@/features/research/components/project-card"
import { getCachedResearchAreas, getCachedStudentProjects, withPageHeader } from "@/api/cached"
import { projectsPage } from "@/features/research/data/projects"
import { breadcrumbJsonLd, pageJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"

export const ensureStatic = "navigation"

const path = researchLinks.projects
const { intro: baseIntro, types, submit, cta: baseCta } = projectsPage
const crumbs: Crumb[] = [{ name: "Home", path: "/" }, { name: "Research" }, { name: "Student projects", path }]

export async function generateMetadata() {
  const { intro } = await withPageHeader("research_projects", baseIntro)
  return buildMetadata({ title: intro.title, description: intro.summary, path, image: intro.image?.src })
}

export default async function ProjectsPage() {
  const { intro, cta } = await withPageHeader("research_projects", baseIntro, baseCta)
  const [areas, projects] = await Promise.all([getCachedResearchAreas(), getCachedStudentProjects()])
  return (
    <>
      {/* No list of projects in the structured data yet: every project is still a placeholder. */}
      <JsonLd
        data={[
          pageJsonLd({
            type: "CollectionPage",
            path,
            title: intro.title,
            description: intro.summary,
            image: intro.image?.src,
          }),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <PanelHero titleId="projects-title" crumbs={crumbs} {...intro} />
      <Directory
        copy={{
          search: { label: "Search projects", placeholder: "Search projects" },
          noun: "projects",
          empty: {
            hint: "Try another word or filter, or clear the search.",
            reset: "Show all projects",
            noMatch: "No projects match",
          },
        }}
        filters={[
          {
            key: "type",
            label: "Type",
            all: "All types",
            ariaLabel: "Filter projects by type",
            options: types.map((type) => ({ value: type.key, label: type.label })),
          },
          {
            key: "area",
            label: "Area",
            all: "All areas",
            ariaLabel: "Filter projects by area",
            options: areas.map((area) => ({ value: area.slug, label: area.shortName ?? area.name })),
          },
        ]}
        items={projects.map((project) => {
          const type = types.find(({ key }) => key === project.type)
          const area = areas.find(({ slug }) => slug === project.area)
          return {
            key: project.id,
            groups: { type: project.type, area: project.area },
            text: `${project.title} ${project.summary} ${project.team} ${project.supervisor}`,
            card: (
              <ProjectCard
                project={project}
                typeLabel={type?.label ?? project.type}
                highlight={!!type?.highlight}
                areaLabel={area ? (area.shortName ?? area.name) : project.area}
              />
            ),
          }
        })}
        gridClassName="grid-cols-1 gap-4"
      />

      <Container>
        <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-6 rounded-md bg-surface p-5 sm:mt-14 sm:p-8">
          <div>
            <h2 className="text-2xl leading-[1.2] font-semibold tracking-[-0.01em] text-heading sm:text-[30px]">
              {submit.title}
            </h2>
            <p className="mt-2 max-w-[760px] text-base leading-[1.65] text-ink-2 sm:text-[17px]">{submit.text}</p>
          </div>
          <div className="flex w-full flex-wrap gap-2.5 sm:w-auto">
            <Button asChild variant="brand" size="brand" className="w-full sm:w-auto">
              <a href={submit.link.href}>{submit.link.label}</a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="brand"
              className="w-full border-heading bg-card text-heading hover:bg-tint-primary hover:text-heading sm:w-auto dark:border-line-strong dark:bg-card"
            >
              <Link href={researchLinks.areas}>Research areas</Link>
            </Button>
          </div>
        </Reveal>
      </Container>

      <AdmissionCta className="mt-16 sm:mt-24" copy={cta} />
    </>
  )
}
