import Link from "next/link"
import { notFound } from "next/navigation"
import {
  Clock,
  Compass,
  ExternalLink,
  GraduationCap,
  Lightbulb,
  Mail,
  MapPin,
  Target,
  UserRound,
  type LucideIcon,
} from "lucide-react"

import { Container } from "@/components/layout/container"
import { AdmissionCta } from "@/components/shared/admission-cta"
import { ClampedText } from "@/components/shared/clamped-text"
import { LinkedReference } from "@/components/shared/linked-reference"
import { JsonLd } from "@/components/shared/json-ld"
import { Kicker } from "@/components/shared/kicker"
import { PageBreadcrumbs, type Crumb } from "@/components/shared/page-breadcrumbs"
import { Reveal } from "@/components/shared/reveal"
import { Button } from "@/components/ui/button"
import { links, peopleLinks, researchLinks } from "@/config/site"
import { toneStyle } from "@/features/courses/tones"
import { facultyProfileUrl } from "@/features/people/data/faculty"
import { publicationCategories, type FacultyMember } from "@/features/people/types"
import { FacultyAvatar } from "@/features/research/components/area-card"
import { LabContactForm } from "@/features/research/components/lab-contact-form"
import {
  LabCover,
  labCounts,
  LabIconTile,
  labPeople,
  SdgChip,
  SdgChips,
  StatusBadge,
} from "@/features/research/components/lab-parts"
import { LabTabs } from "@/features/research/components/lab-tabs"
import { SdgMap, type SdgWork } from "@/features/research/components/sdg-map"
import { isPlaceholder } from "@/features/research/data/areas"
import { getCachedFaculty, getCachedResearchLabs } from "@/api/cached"
import { labPath, labsPage, realPapers } from "@/features/research/data/labs"
import { labIcons } from "@/features/research/lab-icons"
import type { LabStudent } from "@/features/research/types"
import { absoluteUrl, breadcrumbJsonLd, pageJsonLd, peopleJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"
import { cn } from "@/lib/utils"

export const ensureStatic = "navigation"

const { cta } = labsPage
const NO_LABS = "__no-labs__"

const findLab = async (slug: string) => (await getCachedResearchLabs()).find((lab) => lab.slug === slug)

const sections = [
  { id: "lab-about", label: "About" },
  { id: "lab-areas", label: "Research areas" },
  { id: "lab-team", label: "Team" },
  { id: "lab-projects", label: "Projects" },
  { id: "lab-pubs", label: "Publications" },
  { id: "lab-resources", label: "Resources" },
  { id: "lab-sdg", label: "SDGs" },
  { id: "lab-contact", label: "Contact" },
]

const facultyHref = (member: FacultyMember) => `${peopleLinks.faculty}/${member.slug}`

/** One section of the lab page, with its heading and (optionally) a line under it. */
function LabSection({
  id,
  title,
  sub,
  children,
}: {
  id?: string
  title: string
  sub?: string
  children: React.ReactNode
}) {
  const headingId = `${id ?? "lab-other"}-title`
  return (
    <section id={id} aria-labelledby={headingId} className="scroll-mt-36 pt-14 sm:pt-20">
      <Reveal className="mb-7">
        <h2
          id={headingId}
          className="text-[29px] leading-[1.15] font-semibold tracking-[-0.015em] text-heading sm:text-[34px]"
        >
          {title}
        </h2>
        {sub && <p className="mt-2 text-muted-foreground">{sub}</p>}
      </Reveal>
      {children}
    </section>
  )
}

/** A student or previous researcher: a generic avatar, their name and a line about them. */
function StudentRow({ student, previous }: { student: LabStudent; previous?: boolean }) {
  const Icon = previous ? GraduationCap : UserRound
  return (
    <div className="flex min-h-11 items-center gap-3.5 rounded-sm border border-line px-4 py-3.5">
      <span
        aria-hidden
        className="grid size-12 shrink-0 place-items-center rounded-full bg-surface text-muted-foreground"
      >
        <Icon strokeWidth={2} className="size-5" />
      </span>
      <span className="min-w-0">
        <b className="block text-base leading-[1.3] font-semibold text-heading">{student.name}</b>
        <span className="mt-0.5 block text-sm text-muted-foreground">{student.meta}</span>
        {student.now && <span className="block text-sm font-medium text-brand-ink">{student.now}</span>}
      </span>
    </div>
  )
}

function ContactRow({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3.5 border-t border-line py-3.5 first:border-t-0 first:pt-0">
      <Icon aria-hidden strokeWidth={2} className="mt-0.5 size-5 shrink-0 text-heading" />
      <div className="min-w-0">
        <b className="block text-[13px] font-semibold tracking-[0.05em] text-muted-foreground uppercase">{label}</b>
        <span className="text-base font-medium break-words text-foreground">{children}</span>
      </div>
    </div>
  )
}

export async function generateStaticParams() {
  const labs = await getCachedResearchLabs()
  // At least one param is needed to build; this slug finds no lab, so it 404s.
  return labs.length > 0 ? labs.map((lab) => ({ slug: lab.slug })) : [{ slug: NO_LABS }]
}

export async function generateMetadata({ params }: PageProps<"/research/labs/[slug]">) {
  const lab = await findLab((await params).slug)
  if (!lab) return buildMetadata({ title: "Research lab not found", noIndex: true })

  return buildMetadata({
    title: lab.name,
    description: `${lab.summary} ${lab.areas.map((area) => area.title).join(", ")}.`,
    path: labPath(lab),
    image: lab.cover?.src,
  })
}

export default async function ResearchLabPage({ params }: PageProps<"/research/labs/[slug]">) {
  const { slug } = await params
  const [labs, { members }] = await Promise.all([getCachedResearchLabs(), getCachedFaculty()])
  const lab = labs.find((item) => item.slug === slug)
  if (!lab) notFound()

  const path = labPath(lab)
  const { head, faculty } = labPeople(lab, members)
  const counts = labCounts(lab, members)
  const headName = head?.name ?? "The lab head"
  const others = labs.filter((other) => other.slug !== lab.slug)
  // Papers under Journal, Conference, Book/Book Chapters and Others, in the lab's own order within each.
  const paperGroups = publicationCategories
    .map((category) => ({
      ...category,
      papers: lab.papers.filter((paper) => (paper.type ?? "others") === category.key),
    }))
    .filter((group) => group.papers.length > 0)
  const work: SdgWork[] = [
    ...realPapers(lab).map((paper) => ({ kind: "Paper" as const, title: paper.title, sdgs: paper.sdgs })),
    ...lab.projects.map((project) => ({ kind: "Project" as const, title: project.title, sdgs: project.sdgs })),
  ]
  const email = /^[^\s@[\]]+@[^\s@]+$/.test(lab.email) ? lab.email : undefined
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Research labs", path: researchLinks.labs },
    { name: lab.name, path },
  ]
  const team = [head, ...faculty].filter((member): member is FacultyMember => !!member)

  return (
    <>
      <JsonLd
        data={[
          pageJsonLd({ type: "WebPage", path, title: lab.name, description: lab.summary, image: lab.cover?.src }),
          peopleJsonLd({
            path,
            title: `${lab.name}: faculty members`,
            people: team.map((member) => ({
              name: member.name,
              role: member.role,
              url: absoluteUrl(facultyHref(member)),
              sameAs: facultyProfileUrl(member.id),
              image: member.photo?.src,
            })),
          }),
          breadcrumbJsonLd(crumbs),
        ]}
      />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section
        aria-labelledby="lab-title"
        style={toneStyle(lab.tone)}
        className="lab-hero relative overflow-hidden pt-5 pb-10 text-white sm:pt-7 sm:pb-14"
      >
        <Container>
          <Reveal>
            <PageBreadcrumbs crumbs={crumbs} tone="panel" />
          </Reveal>
          <div className="mt-6 grid items-center gap-7 sm:mt-9 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-9 xl:gap-14">
            <div>
              <Reveal index={1}>
                <Kicker className="mb-0">Research lab</Kicker>
              </Reveal>
              <Reveal index={2}>
                <h1
                  id="lab-title"
                  className="my-3.5 text-[32px] leading-[1.1] font-semibold tracking-[-0.02em] sm:text-[42px] xl:text-[50px]"
                >
                  {lab.name}
                </h1>
                <p className="max-w-[560px] text-base text-on-panel sm:text-lg">{lab.summary}</p>
              </Reveal>
              <Reveal index={3}>
                {head && (
                  <a
                    href="#lab-team"
                    className="mt-[26px] inline-flex max-w-full items-center gap-3 rounded-full border border-white/18 bg-white/8 py-[7px] pr-[18px] pl-[7px] transition-colors hover:bg-white/14"
                  >
                    <FacultyAvatar member={head} className="size-[42px] bg-white text-[13px] text-panel" />
                    <span className="min-w-0">
                      <b className="block text-[15px] leading-[1.3] font-semibold">{head.name}</b>
                      <span className="block text-[13px] leading-[1.35] text-on-panel">Lab head, {head.role}</span>
                    </span>
                  </a>
                )}
                <div className="mt-7 flex flex-wrap gap-2.5">
                  <Button asChild variant="brand" size="brand" className="flex-1 sm:flex-none">
                    <a href="#lab-contact">{lab.recruiting ? "Join the lab" : "Contact the lab"}</a>
                  </Button>
                  <Button asChild variant="outline-faint" size="brand" className="flex-1 border-white/50 sm:flex-none">
                    <a href="#lab-pubs">See publications</a>
                  </Button>
                </div>
              </Reveal>
            </div>
            <Reveal index={2}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/20 shadow-[0_24px_50px_rgb(4_10_30/0.35)] lg:aspect-[4/3]">
                <LabCover lab={lab} large sizes="(min-width: 861px) 45vw, 100vw">
                  <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-1.5">
                    {lab.areas.slice(0, 3).map((area) => (
                      <span
                        key={area.title}
                        className="rounded-full border border-white/22 bg-[rgb(11_26_61/0.6)] px-[11px] py-1 text-[13px] font-medium"
                      >
                        {area.title}
                      </span>
                    ))}
                  </div>
                </LabCover>
              </div>
            </Reveal>
          </div>
          <Reveal index={3} className="mt-7 grid grid-cols-2 gap-2 sm:mt-11 sm:gap-3 xl:grid-cols-4">
            {[
              { value: counts.faculty, label: "Faculty members" },
              { value: counts.students, label: "Student researchers" },
              { value: counts.papers, label: "Publications" },
              { value: counts.projects, label: "Projects" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-[12px] border border-white/18 bg-white/6 px-3.5 py-3 sm:px-[18px] sm:py-3.5"
              >
                <b className="block text-[22px] leading-[1.2] font-semibold sm:text-[26px]">{stat.value}</b>
                <span className="text-[13px] text-on-panel sm:text-sm">{stat.label}</span>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      <LabTabs sections={sections} />

      <Container style={toneStyle(lab.tone)}>
        {/* ── About ──────────────────────────────────────────────────────── */}
        <section id="lab-about" aria-labelledby="lab-about-title" className="scroll-mt-36 pt-14 sm:pt-20">
          <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-12">
            <Reveal>
              <h2
                id="lab-about-title"
                className="text-[29px] leading-[1.15] font-semibold tracking-[-0.015em] text-heading sm:text-[34px]"
              >
                About the lab
              </h2>
              <ClampedText
                text={lab.overview}
                clamp="line-clamp-8"
                className="mt-4 text-base leading-[1.7] text-ink-2 sm:text-lg"
              />
            </Reveal>
            <Reveal as="aside" index={1} className="rounded-[12px] border border-line bg-surface p-5 sm:p-6">
              <p className="mb-3.5 text-base font-semibold text-heading">At a glance</p>
              <dl className="grid gap-x-4 gap-y-0.5 text-[15px] sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-y-2.5">
                {[
                  ["Lab head", headName],
                  ["Established", lab.established],
                  ["Location", lab.room],
                  ["Members", `${counts.people} people`],
                  ["New members", lab.recruiting ? "Open to new members" : "Not taking new members now"],
                ].map(([term, value]) => (
                  <div key={term} className="contents">
                    <dt className="font-medium text-muted-foreground">{term}</dt>
                    <dd className="mb-2.5 font-medium text-foreground sm:mb-0">{value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
          <div className="mt-7 grid gap-3.5 sm:mt-10 sm:gap-5 lg:grid-cols-3">
            {[
              { title: "Our mission", text: lab.mission, icon: Target },
              { title: "Our vision", text: lab.vision, icon: Lightbulb },
              { title: "Our approach", text: lab.approach, icon: Compass },
            ].map((card, i) => (
              <Reveal
                key={card.title}
                index={i}
                className="rounded-[12px] border border-line bg-card p-5 shadow-[0_1px_2px_rgb(var(--shadow-color)/0.04)] sm:p-[26px]"
              >
                <span
                  aria-hidden
                  className="grid size-[50px] place-items-center rounded-xl bg-(color:--tone)/12 text-(--tone)"
                >
                  <card.icon strokeWidth={1.9} className="size-[26px]" />
                </span>
                <h3 className="mt-[18px] mb-1.5 text-[19px] font-semibold text-heading">{card.title}</h3>
                <ClampedText text={card.text} className="text-base leading-[1.6] text-ink-2" />
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── Research areas ─────────────────────────────────────────────── */}
        <LabSection id="lab-areas" title="Research areas" sub="The questions this lab works on.">
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
            {lab.areas.map((area, i) => (
              <Reveal
                key={area.title}
                index={i}
                className="rounded-[12px] border border-line bg-card p-5 shadow-[0_1px_2px_rgb(var(--shadow-color)/0.04)] sm:p-6"
              >
                <LabIconTile icon={area.icon} />
                <h3 className="mt-4 mb-1.5 text-[17px] leading-[1.35] font-semibold text-heading">{area.title}</h3>
                <p className="text-[15px] leading-[1.55] text-ink-2">{area.text}</p>
              </Reveal>
            ))}
          </div>
        </LabSection>

        {/* ── Team ───────────────────────────────────────────────────────── */}
        <LabSection id="lab-team" title="Meet the team" sub="The faculty and students who do the lab's research.">
          <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
            {head && (
              <Reveal className="flex flex-col items-start gap-[18px] rounded-[14px] bg-panel p-5 text-white sm:p-7">
                <FacultyAvatar
                  member={head}
                  className="size-[84px] bg-white text-2xl text-panel shadow-[0_0_0_6px_rgb(255_255_255/0.12)] sm:size-[104px] sm:text-[30px]"
                />
                <div>
                  <span className="inline-block rounded-full bg-highlight px-3 py-1 text-[13px] font-semibold text-panel">
                    Lab head
                  </span>
                  <div className="mt-2.5 text-[21px] leading-[1.25] font-semibold sm:text-2xl">{head.name}</div>
                  <div className="mt-0.5 text-[15px] text-on-panel">{head.role}</div>
                </div>
                {lab.headInterests && (
                  <div className="w-full border-t border-white/16 pt-4 text-[15px] leading-[1.55] text-white/90">
                    <b className="mb-1 block text-[13px] font-semibold tracking-[0.05em] text-on-panel uppercase">
                      Research interests
                    </b>
                    {lab.headInterests}
                  </div>
                )}
                <div className="flex w-full flex-wrap gap-2.5">
                  <Button asChild variant="white" size="brand" className="flex-1 sm:flex-none">
                    <Link href={facultyHref(head)}>View profile</Link>
                  </Button>
                  <Button asChild variant="outline-faint" size="brand" className="flex-1 sm:flex-none">
                    <a href="#lab-contact">Contact</a>
                  </Button>
                </div>
              </Reveal>
            )}
            <div>
              {faculty.length > 0 && (
                <>
                  <h3 className="mb-3 text-[17px] font-semibold text-heading">Faculty members</h3>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {faculty.map((member, i) => (
                      <Reveal as="li" key={member.id} index={i} className="min-w-0">
                        <Link
                          href={facultyHref(member)}
                          className="group flex min-h-11 items-center gap-3.5 rounded-sm border border-line bg-card px-4 py-3.5 transition-colors hover:border-heading"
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
                </>
              )}
              {lab.students.length > 0 && (
                <>
                  <h3 className={cn("mb-3 text-[17px] font-semibold text-heading", faculty.length > 0 && "mt-[30px]")}>
                    Student researchers
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {lab.students.map((student, i) => (
                      <StudentRow key={i} student={student} />
                    ))}
                  </div>
                </>
              )}
              {lab.alumni.length > 0 && (
                <>
                  <h3 className="mt-[30px] mb-3 text-[17px] font-semibold text-heading">Previous researchers</h3>
                  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {lab.alumni.map((student, i) => (
                      <StudentRow key={i} student={student} previous />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </LabSection>

        {/* ── Projects ───────────────────────────────────────────────────── */}
        <LabSection
          id="lab-projects"
          title="Projects"
          sub="Current and past work, including thesis and capstone projects."
        >
          <div className="grid gap-3.5 lg:grid-cols-2 lg:gap-5">
            {lab.projects.map((project, i) => (
              <Reveal
                as="article"
                key={`${project.title}-${i}`}
                index={i}
                className="flex flex-col items-start gap-2.5 rounded-[12px] border border-line bg-card p-5 sm:p-6"
              >
                <StatusBadge status={project.status} />
                <h3 className="text-[17px] leading-[1.35] font-semibold text-heading sm:text-[19px]">
                  {project.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-ink-2">{project.summary}</p>
                <SdgChips goals={project.sdgs} />
                <div className="mt-auto flex w-full flex-wrap items-center justify-between gap-3 border-t border-line-soft pt-3.5 text-sm text-muted-foreground">
                  <span>{project.team}</span>
                  {project.link && (
                    <a href={project.link.href} className="font-semibold text-heading underline underline-offset-4">
                      {project.link.label}
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </LabSection>

        {/* ── Publications ───────────────────────────────────────────────── */}
        <LabSection id="lab-pubs" title="Publications" sub="Papers by lab members, by type.">
          <div className="flex flex-col gap-8">
            {paperGroups.map((group) => (
              <section key={group.key} aria-labelledby={`lab-pubs-${group.key}`}>
                <h3
                  id={`lab-pubs-${group.key}`}
                  className="mb-3.5 flex items-baseline gap-2 text-xl font-semibold text-heading sm:text-[22px]"
                >
                  {group.label}
                  <span className="text-sm font-medium text-muted-foreground">({group.papers.length})</span>
                </h3>
                <ol className="flex flex-col gap-3">
                  {group.papers.map((paper, i) => (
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
                      {paper.reference ? (
                        <p className="text-[15px] leading-[1.6] break-words text-ink-2 sm:text-base">
                          <LinkedReference text={paper.reference} fallbackHref={paper.link} />
                        </p>
                      ) : (
                        <>
                          {paper.link && !isPlaceholder(paper.title) ? (
                            <a
                              href={paper.link}
                              className="text-base leading-[1.45] font-medium break-words text-heading underline-offset-4 hover:underline sm:text-[17px]"
                            >
                              {paper.title}
                            </a>
                          ) : (
                            <span className="text-base leading-[1.45] font-medium break-words text-heading sm:text-[17px]">
                              {paper.title}
                            </span>
                          )}
                          <span className="text-sm text-muted-foreground">{paper.cite}</span>
                        </>
                      )}
                      {(paper.category || paper.sdgs.length > 0) && (
                        <span className="mt-2 flex flex-wrap gap-x-2 gap-y-1.5">
                          {paper.category && (
                            <span className="inline-flex items-center gap-1.5 rounded-sm bg-tint-primary px-2.5 py-1 text-[13px] font-medium text-heading">
                              <b className="font-semibold text-ink-2">Indexing</b>
                              {paper.category}
                            </span>
                          )}
                          {paper.sdgs.map((n) => (
                            <SdgChip key={n} n={n} />
                          ))}
                        </span>
                      )}
                    </Reveal>
                  ))}
                </ol>
              </section>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {lab.scholar && (
              <a
                href={lab.scholar}
                target="_blank"
                rel="noopener"
                className="inline-flex h-10 items-center gap-1.5 rounded-sm border border-line-strong bg-card px-3.5 text-sm font-semibold text-heading transition-colors hover:border-heading"
              >
                Google Scholar profile
                <ExternalLink aria-hidden strokeWidth={2} className="size-4" />
              </a>
            )}
            <a
              href={links.journal}
              target="_blank"
              rel="noopener"
              className="inline-flex h-10 items-center gap-1.5 rounded-sm border border-line-strong bg-card px-3.5 text-sm font-semibold text-heading transition-colors hover:border-heading"
            >
              Journal of SUB
              <ExternalLink aria-hidden strokeWidth={2} className="size-4" />
            </a>
          </div>
        </LabSection>

        {/* ── Resources ──────────────────────────────────────────────────── */}
        <LabSection id="lab-resources" title="Resources" sub="Datasets, code, equipment and guides the lab shares.">
          <div className="grid gap-3.5 lg:grid-cols-2">
            {lab.resources.map((resource, i) => {
              const Icon = labIcons[resource.icon]
              return (
                <Reveal
                  key={`${resource.title}-${i}`}
                  index={i}
                  className="grid grid-cols-[44px_minmax(0,1fr)] items-center gap-3.5 rounded-[12px] border border-line p-4 sm:grid-cols-[48px_minmax(0,1fr)_auto] sm:gap-4 sm:px-5 sm:py-[18px]"
                >
                  <span
                    aria-hidden
                    className="grid size-11 place-items-center rounded-[12px] bg-surface text-heading sm:size-12"
                  >
                    <Icon strokeWidth={1.9} className="size-6" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold tracking-[0.06em] text-muted-foreground uppercase">
                      {resource.type}
                    </span>
                    <span className="mt-0.5 block text-base leading-[1.35] font-semibold text-heading">
                      {resource.title}
                    </span>
                    <span className="mt-0.5 block text-sm leading-normal text-muted-foreground">{resource.text}</span>
                  </span>
                  <a
                    href={resource.action.href}
                    className="col-start-2 inline-flex h-10 items-center justify-self-start rounded-sm border border-line-strong bg-card px-3.5 text-sm font-semibold whitespace-nowrap text-heading transition-colors hover:border-heading sm:col-start-auto"
                  >
                    {resource.action.label}
                  </a>
                </Reveal>
              )
            })}
          </div>
        </LabSection>

        {/* ── SDG mapping ────────────────────────────────────────────────── */}
        <LabSection
          id="lab-sdg"
          title="Expertise related to UN Sustainable Development Goals"
          sub="The goals this lab's papers and projects contribute to."
        >
          <Reveal>
            <SdgMap work={work} />
          </Reveal>
        </LabSection>

        {/* ── Contact ────────────────────────────────────────────────────── */}
        <LabSection
          id="lab-contact"
          title="Contact and join"
          sub={
            lab.recruiting
              ? "The lab is open to new members. Send the lab head a short note about your interests."
              : "The lab is not taking new members now, but the lab head is happy to talk about collaboration."
          }
        >
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
            <Reveal className="rounded-[12px] border border-line bg-surface p-5 sm:p-7">
              <ContactRow icon={MapPin} label="Location">
                {lab.room}
              </ContactRow>
              <ContactRow icon={Mail} label="Email">
                {email ? (
                  <a href={`mailto:${email}`} className="underline-offset-4 hover:underline">
                    {email}
                  </a>
                ) : (
                  lab.email
                )}
              </ContactRow>
              <ContactRow icon={UserRound} label="Lab head">
                {headName}
              </ContactRow>
              <ContactRow icon={Clock} label="Office hours">
                {lab.hours}
              </ContactRow>
              <p className="mt-[18px] border-t border-dashed border-line-strong pt-4 text-sm leading-[1.55] text-muted-foreground">
                This page is managed by {headName}, lab head. Last updated {lab.updated}.
              </p>
            </Reveal>
            <Reveal index={1}>
              <LabContactForm headName={headName} slug={lab.slug} email={lab.email} />
            </Reveal>
          </div>
        </LabSection>

        {/* ── Other labs ─────────────────────────────────────────────────── */}
        {others.length > 0 && (
          <LabSection title="Explore other labs">
            <ul className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
              {others.map((other, i) => {
                const Icon = labIcons[other.icon]
                return (
                  <Reveal as="li" key={other.slug} index={i} className="min-w-0">
                    <Link
                      href={labPath(other)}
                      style={toneStyle(other.tone)}
                      className="group flex h-full min-h-11 items-center gap-3 rounded-[12px] border border-line px-4 py-3.5 transition-colors hover:border-heading"
                    >
                      <span
                        aria-hidden
                        className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-(color:--tone)/12 text-(--tone)"
                      >
                        <Icon strokeWidth={1.9} className="size-[22px]" />
                      </span>
                      <span className="text-[15px] leading-[1.3] font-semibold text-heading group-hover:underline group-hover:underline-offset-4">
                        {other.name}
                      </span>
                    </Link>
                  </Reveal>
                )
              })}
            </ul>
          </LabSection>
        )}
      </Container>

      <AdmissionCta className="mt-16 sm:mt-24" copy={cta} />
    </>
  )
}
