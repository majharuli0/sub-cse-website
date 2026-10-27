import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ExternalLink } from "lucide-react"

import { Button } from "@/components/ui/button"
import { researchLinks } from "@/config/site"
import { areaIcons } from "@/features/courses/icons"
import { toneStyle } from "@/features/courses/tones"
import type { FacultyMember } from "@/features/people/types"
import type { ResearchArea, ResearchAreasPage } from "@/features/research/types"
import { cn } from "@/lib/utils"

export const areaPath = (area: ResearchArea) => `${researchLinks.areas}/${area.slug}`

/** The area's icon on a tile in its color: tinted (cards) or solid (the area page). */
export function AreaTile({ area, solid, className }: { area: ResearchArea; solid?: boolean; className?: string }) {
  const Icon = areaIcons[area.icon]
  return (
    <span
      aria-hidden
      style={toneStyle(area.tone)}
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-xl sm:size-[52px]",
        solid ? "bg-(--tone) text-white" : "bg-(color:--tone)/12 text-(--tone)",
        className
      )}
    >
      <Icon strokeWidth={1.9} className="size-6 sm:size-7" />
    </span>
  )
}

/** A faculty member's photo, or their initials until there is one. */
export function FacultyAvatar({ member, className }: { member: FacultyMember; className?: string }) {
  return (
    <span
      className={cn(
        "relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-tint-primary text-xs font-semibold text-heading",
        className
      )}
    >
      {member.photo ? (
        <Image src={member.photo.src} alt="" fill sizes="48px" className="object-cover" />
      ) : (
        <span aria-hidden>{member.initials}</span>
      )}
    </span>
  )
}

/** Small rounded label: a topic of an area. */
export function TopicTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-line bg-surface px-3 py-[5px] text-sm font-medium text-heading">
      {children}
    </span>
  )
}

/**
 * One avatar in a card's stack. On hover it lifts above its neighbours and a tooltip shows `label`
 * (a name, or the rest of the names for "+N"). The tooltip opens from the avatar's left edge and
 * wraps at 220px, so it stays inside the card on phones. The names are also in the card's
 * screen-reader text, so the stack itself is hidden from screen readers.
 */
function Face({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <span aria-hidden className={cn("group/face relative hover:z-10", className)}>
      <span className="block transition-transform duration-200 ease-soft group-hover/face:-translate-y-1 group-hover/face:scale-110">
        {children}
      </span>
      <span className="pointer-events-none absolute bottom-full left-0 mb-2.5 w-max max-w-[220px] translate-y-1 rounded-sm bg-panel px-2.5 py-1.5 text-[13px] leading-snug font-medium text-white opacity-0 shadow-card transition-[opacity,translate] duration-200 ease-soft group-hover/face:translate-y-0 group-hover/face:opacity-100 dark:ring-1 dark:ring-white/15">
        {label}
        {/* Arrow, under the avatar's centre (avatars are 36px). */}
        <span className="absolute top-full left-[13px] size-2.5 -translate-y-1/2 rotate-45 bg-panel" />
      </span>
    </span>
  )
}

type AreaCardProps = { area: ResearchArea; faculty: FacultyMember[] }

/** An area on /research: what it covers, its topics and the first faculty members, linking to its page. */
export function AreaCard({ area, faculty }: AreaCardProps) {
  const [first, second, ...rest] = faculty
  const faces = [first, second].filter(Boolean)
  return (
    <Link
      href={areaPath(area)}
      className="group flex h-full flex-col items-start gap-3.5 rounded-md border border-line bg-card p-5 transition-[border-color,box-shadow] duration-200 hover:border-line-strong hover:shadow-[0_12px_28px_rgb(var(--shadow-color)/0.1)] sm:p-7"
    >
      <AreaTile area={area} />
      <h2 className="mt-1 text-xl leading-[1.3] font-semibold text-heading group-hover:underline group-hover:underline-offset-4 sm:text-[22px]">
        {area.name}
      </h2>
      <p className="text-base leading-[1.6] text-ink-2">{area.summary}</p>
      <span className="flex flex-wrap gap-2">
        {area.topics.map((topic) => (
          <TopicTag key={topic}>{topic}</TopicTag>
        ))}
      </span>
      <span className="mt-auto flex w-full items-center justify-between gap-3 border-t border-line-soft pt-4">
        <span className="flex">
          <span className="sr-only">
            {faculty.length} faculty members: {faculty.map((member) => member.name).join(", ")}
          </span>
          {faces.map((member, i) => (
            <Face key={member.id} label={member.name} className={cn(i > 0 && "-ml-2")}>
              <FacultyAvatar member={member} className="border-2 border-card" />
            </Face>
          ))}
          {rest.length > 0 && (
            <Face label={rest.map((member) => member.name).join(", ")} className="-ml-2">
              <span className="grid size-9 place-items-center rounded-full border-2 border-card bg-primary text-[13px] font-semibold text-primary-foreground">
                +{rest.length}
              </span>
            </Face>
          )}
        </span>
        <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-heading">
          View
          <ArrowRight aria-hidden strokeWidth={2.2} className="size-[18px]" />
        </span>
      </span>
    </Link>
  )
}

/** The dark card after the areas, linking to the Journal of SUB. */
export function JournalCard({ journal }: { journal: ResearchAreasPage["journal"] }) {
  return (
    <article className="flex h-full flex-col items-start gap-3.5 rounded-md border border-panel bg-panel p-5 text-white sm:p-7">
      <span className="rounded-full bg-white/14 px-3 py-[5px] text-[13px] font-semibold">{journal.label}</span>
      <h2 className="mt-1 text-xl leading-[1.3] font-semibold sm:text-[22px]">{journal.title}</h2>
      <p className="text-base leading-[1.6] text-on-panel">{journal.text}</p>
      <Button asChild variant="white" size="brand" className="mt-auto">
        <a href={journal.link.href} target="_blank" rel="noopener">
          <ExternalLink aria-hidden />
          {journal.link.label}
        </a>
      </Button>
    </article>
  )
}
