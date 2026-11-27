import Link from "next/link"
import { notFound } from "next/navigation"

import { Container } from "@/components/layout/container"
import { AdmissionCta } from "@/components/shared/admission-cta"
import { JsonLd } from "@/components/shared/json-ld"
import { PageBreadcrumbs, type Crumb } from "@/components/shared/page-breadcrumbs"
import { Reveal } from "@/components/shared/reveal"
import { peopleLinks, researchLinks } from "@/config/site"
import { facultyProfileUrl } from "@/features/people/data/faculty"
import { AreaTile, areaPath, FacultyAvatar, TopicTag } from "@/features/research/components/area-card"
import { getCachedFaculty, getCachedResearchAreas } from "@/api/cached"
import { isPlaceholder, researchAreasPage } from "@/features/research/data/areas"
import { areaFaculty } from "@/features/research/faculty"
import { absoluteUrl, breadcrumbJsonLd, pageJsonLd, peopleJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"

export const ensureStatic = "navigation"

const { cta } = researchAreasPage

const findArea = async (slug: string) => (await getCachedResearchAreas()).find((area) => area.slug === slug)

const count = (n: number, noun: string) => (
  <span>
    <b className="mr-1 text-[22px] font-semibold text-heading">{n}</b>
    {n === 1 ? noun.replace(/s$/, "") : noun}
  </span>
)

function AreaSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10 border-b border-line pb-10 last:mb-0 last:border-b-0 last:pb-0">
      <h2 className="mb-5 text-[22px] font-semibold text-heading sm:text-[26px]">{title}</h2>
      {children}
    </section>
  )
}

export async function generateStaticParams() {
  return (await getCachedResearchAreas()).map((area) => ({ slug: area.slug }))
}

export async function generateMetadata({ params }: PageProps<"/research/[slug]">) {
  const area = await findArea((await params).slug)
  if (!area) return buildMetadata({ title: "Research area not found", noIndex: true })

  return buildMetadata({
    title: area.name,
    description: `${area.summary} ${area.topics.join(", ")}.`,
    path: areaPath(area),
  })
}

export default async function ResearchAreaPage({ params }: PageProps<"/research/[slug]">) {
  const { slug } = await params
  const [areas, { members }] = await Promise.all([getCachedResearchAreas(), getCachedFaculty()])
  const area = areas.find((item) => item.slug === slug)
  if (!area) notFound()

  const path = areaPath(area)
  const faculty = areaFaculty(area, members)
  const papers = area.papers.filter((paper) => !isPlaceholder(paper.title))
  const others = areas.filter((other) => other.slug !== area.slug)
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Research areas", path: researchLinks.areas },
    { name: area.name, path },
  ]

  return (
    <>
      <JsonLd
        data={[
          pageJsonLd({ type: "WebPage", path, title: area.name, description: area.summary }),
          peopleJsonLd({
            path,
            title: `${area.name}: faculty members`,
            people: faculty.map((member) => ({
              name: member.name,
              role: member.role,
              url: absoluteUrl(`${peopleLinks.faculty}/${member.slug}`),
              sameAs: facultyProfileUrl(member.id),
              image: member.photo?.src,
            })),
          }),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <section aria-labelledby="area-title" className="border-b border-line bg-surface pt-7 pb-9">
        <Container>
          <PageBreadcrumbs crumbs={crumbs} />
          <div className="mt-5 flex flex-col gap-3.5 sm:mt-7 sm:flex-row sm:gap-5">
            <Reveal>
              <AreaTile area={area} solid />
            </Reveal>
            <Reveal index={1} className="min-w-0">
              <h1
                id="area-title"
                className="text-[30px] leading-[1.12] font-semibold tracking-[-0.02em] break-words text-heading sm:text-[44px]"
              >
                {area.name}
              </h1>
              <p className="mt-2.5 mb-4 text-base text-ink-2 sm:text-lg">{area.summary}</p>
              <div className="flex flex-wrap gap-2">
                {area.topics.map((topic) => (
                  <TopicTag key={topic}>{topic}</TopicTag>
                ))}
              </div>
            </Reveal>
          </div>
          <Reveal
            index={2}
            className="mt-6 flex flex-wrap gap-x-7 gap-y-2 border-t border-line pt-5 text-[15px] text-muted-foreground"
          >
            {count(papers.length, "papers")}
            {count(faculty.length, "faculty members")}
          </Reveal>
        </Container>
      </section>

      <Container className="pt-12">
        {area.papers.length > 0 && (
          <AreaSection title="Papers">
            <ol className="flex flex-col gap-3">
              {area.papers.map((paper, i) => (
                <Reveal
                  as="li"
                  key={`${paper.title}-${i}`}
                  index={i}
                  className="relative flex flex-col gap-1 rounded-md border border-line bg-card py-4 pr-4 pl-14 sm:py-[18px] sm:pr-5 sm:pl-16"
                >
                  <span
                    aria-hidden
                    className="absolute top-4 left-4 grid size-7 place-items-center rounded-sm bg-tint-primary text-[13px] font-semibold text-heading sm:top-[18px] sm:left-5"
                  >
                    {i + 1}
                  </span>
                  <span className="text-base leading-[1.45] font-medium break-words text-heading sm:text-[17px]">
                    {paper.title}
                  </span>
                  <span className="text-sm text-muted-foreground">{paper.authors}</span>
                </Reveal>
              ))}
            </ol>
          </AreaSection>
        )}

        {faculty.length > 0 && (
          <AreaSection title="Faculty members">
            <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {faculty.map((member, i) => (
                <Reveal as="li" key={member.id} index={i} className="min-w-0">
                  <Link
                    href={`${peopleLinks.faculty}/${member.slug}`}
                    className="group flex min-h-11 items-center gap-3.5 rounded-md border border-line bg-card px-4 py-3.5 transition-colors hover:border-heading"
                  >
                    <FacultyAvatar member={member} className="size-12 text-[15px]" />
                    <span className="min-w-0">
                      <b className="block text-base leading-[1.3] font-semibold text-heading group-hover:underline group-hover:underline-offset-4">
                        {member.name}
                      </b>
                      <span className="mt-0.5 block text-sm text-muted-foreground">{member.role}</span>
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </AreaSection>
        )}

        {others.length > 0 && (
          <AreaSection title="Other research areas">
            <ul className="flex flex-wrap gap-2.5">
              {others.map((other) => (
                <li key={other.slug}>
                  <Link
                    href={areaPath(other)}
                    className="inline-flex h-10 items-center rounded-sm border border-line-strong bg-card px-3.5 text-sm font-semibold text-heading transition-colors hover:border-heading"
                  >
                    {other.name}
                  </Link>
                </li>
              ))}
            </ul>
          </AreaSection>
        )}
      </Container>

      <AdmissionCta className="mt-16 sm:mt-24" copy={cta} />
    </>
  )
}
