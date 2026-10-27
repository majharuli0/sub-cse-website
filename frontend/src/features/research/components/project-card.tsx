import Image from "next/image"
import { FileText } from "lucide-react"

import { ToneBadge } from "@/components/shared/tone-badge"
import type { ProjectLink, StudentProject } from "@/features/research/types"
import { cn } from "@/lib/utils"

type ProjectCardProps = {
  project: StudentProject
  typeLabel: string
  /** Contest and paper projects get the warm badge. */
  highlight: boolean
  areaLabel: string
}

/** A student project: type, area and year, what it is, who made it, and links to the paper, code or demo. */
export function ProjectCard({ project, typeLabel, highlight, areaLabel }: ProjectCardProps) {
  const rows = [
    { label: "Team", value: project.team },
    { label: "Supervisor", value: project.supervisor },
    ...(project.presentedAt ? [{ label: "Presented at", value: project.presentedAt }] : []),
  ]

  return (
    <article
      className={cn(
        "grid overflow-hidden rounded-md border border-line bg-card",
        project.image && "lg:grid-cols-[minmax(0,1fr)_300px]"
      )}
    >
      <div className="flex min-w-0 flex-col gap-3.5 p-[18px] sm:px-7 sm:py-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
          <ToneBadge tone={highlight ? "warm" : "primary"}>{typeLabel}</ToneBadge>
          <ToneBadge className="bg-surface text-ink-2">{areaLabel}</ToneBadge>
          <span>{project.year}</span>
        </div>
        <h2 className="text-[19px] leading-[1.3] font-semibold break-words text-heading sm:text-[22px]">
          {project.title}
        </h2>
        <p className="max-w-[820px] text-base leading-[1.65] text-ink-2">{project.summary}</p>
        <dl className="grid gap-x-4 text-[15px] sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-y-2.5">
          {rows.map((row) => (
            <div key={row.label} className="contents">
              <dt className="font-medium text-muted-foreground">{row.label}</dt>
              <dd className="mb-2.5 font-medium break-words text-foreground sm:mb-0">{row.value}</dd>
            </div>
          ))}
        </dl>
        {project.links && project.links.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {project.links.map((link) => (
              <ProjectLinkChip key={link.label} {...link} />
            ))}
          </div>
        )}
      </div>
      {project.image && (
        <div className="relative -order-1 aspect-video lg:order-none lg:aspect-auto lg:min-h-[200px]">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 861px) 300px, 100vw"
            className="object-cover"
            style={{ objectPosition: project.image.position }}
          />
        </div>
      )}
    </article>
  )
}

const chip =
  "inline-flex h-10 items-center gap-1.5 rounded-sm border border-line-strong bg-card px-3.5 text-sm font-semibold"

/** A link to the paper, code or demo; greyed out until there is one. */
function ProjectLinkChip({ label, href }: ProjectLink) {
  const icon = <FileText aria-hidden className="size-4" />
  if (!href) {
    return (
      <span className={cn(chip, "text-muted-foreground")} title="Link not added yet">
        {icon}
        {label}
      </span>
    )
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className={cn(chip, "text-heading transition-colors hover:border-heading")}
    >
      {icon}
      {label}
    </a>
  )
}
