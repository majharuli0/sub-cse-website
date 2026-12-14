import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { toneStyle } from "@/features/courses/tones"
import { facultyPage } from "@/features/people/data/faculty"
import type { FacultyMember } from "@/features/people/types"
import { FacultyAvatar, TopicTag } from "@/features/research/components/area-card"
import { labPath, realPapers } from "@/features/research/data/labs"
import { labIcons } from "@/features/research/lab-icons"
import { sdgs, sdgStyle } from "@/features/research/sdg"
import type { LabIcon, ResearchLab, SdgNumber } from "@/features/research/types"
import { cn } from "@/lib/utils"

// ── Data helpers ────────────────────────────────────────────────────────────

/** The lab's people from the faculty list: its head and the other faculty (ids no longer listed are skipped). */
export function labPeople(lab: ResearchLab, members: FacultyMember[] = facultyPage.members) {
  const member = (id: number) => members.find((m) => m.id === id)
  return {
    head: member(lab.head),
    faculty: lab.faculty.flatMap((id) => member(id) ?? []),
  }
}

/** Counts shown on the card, the hero and the directory's stats. */
export function labCounts(lab: ResearchLab, members?: FacultyMember[]) {
  const { head, faculty } = labPeople(lab, members)
  const nFaculty = (head ? 1 : 0) + faculty.length
  return {
    faculty: nFaculty,
    students: lab.students.length,
    people: nFaculty + lab.students.length,
    papers: realPapers(lab).length,
    projects: lab.projects.length,
  }
}

/** Search text for the directory: name, summary, head, areas and faculty. */
export function labSearchText(lab: ResearchLab, members?: FacultyMember[]) {
  const { head, faculty } = labPeople(lab, members)
  return [lab.name, lab.summary, head?.name, ...lab.areas.map((a) => a.title), ...faculty.map((f) => f.name)]
    .filter(Boolean)
    .join(" ")
}

// ── Pieces ──────────────────────────────────────────────────────────────────

/** A lab icon on a tile tinted in the lab's color (areas, mission cards, other labs). */
export function LabIconTile({ icon, className }: { icon: LabIcon; className?: string }) {
  const Icon = labIcons[icon]
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-[50px] shrink-0 place-items-center rounded-xl bg-(color:--tone)/12 text-(--tone)",
        className
      )}
    >
      <Icon strokeWidth={1.9} className="size-[26px]" />
    </span>
  )
}

/**
 * The lab's cover: its photo, or (until there is one) its icon on a deep shade of its color with a
 * dot grid. Fills its parent, which sets the size and the corners.
 */
export function LabCover({
  lab,
  sizes,
  large,
  children,
}: {
  lab: ResearchLab
  sizes: string
  large?: boolean
  children?: React.ReactNode
}) {
  const Icon = labIcons[lab.icon]
  return (
    <div
      style={toneStyle(lab.tone)}
      className="relative flex size-full items-center justify-center overflow-hidden bg-[color-mix(in_oklab,var(--tone)_70%,black)]"
    >
      {lab.cover ? (
        <>
          {/* The whole image is always shown; a blurred copy of it fills the space around it. */}
          <Image
            src={lab.cover.src}
            alt=""
            aria-hidden
            fill
            sizes="96px"
            className="scale-125 object-cover opacity-80 blur-2xl saturate-150"
          />
          <span aria-hidden className="absolute inset-0 bg-black/15" />
          <Image
            src={lab.cover.src}
            alt={lab.cover.alt}
            fill
            sizes={sizes}
            className="object-contain"
            style={{ objectPosition: lab.cover.position }}
          />
        </>
      ) : (
        <>
          <span
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.16)_1.2px,transparent_1.3px)] bg-size-[18px_18px]"
          />
          <span
            aria-hidden
            className={cn(
              "relative grid place-items-center border border-white/30 bg-white/12 text-white",
              large
                ? "size-[88px] rounded-3xl shadow-[0_0_0_24px_rgb(255_255_255/0.05),0_0_0_52px_rgb(255_255_255/0.03)] sm:size-32 sm:rounded-[32px]"
                : "size-20 rounded-[20px] shadow-[0_0_0_14px_rgb(255_255_255/0.05),0_0_0_30px_rgb(255_255_255/0.03)]"
            )}
          >
            <Icon strokeWidth={1.6} className={large ? "size-11 sm:size-[60px]" : "size-10"} />
          </span>
        </>
      )}
      {children}
    </div>
  )
}

/** "Open to new members", on the card's cover. */
export function RecruitingBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-[7px] rounded-full bg-white py-[5px] pr-3 pl-2.5 text-[13px] font-semibold text-[#17524E]",
        className
      )}
    >
      <i aria-hidden className="size-2 rounded-full bg-[#1F8A5B]" />
      Open to new members
    </span>
  )
}

/** A goal a paper or project supports: its number on the goal's color, then its short name. */
export function SdgChip({ n }: { n: SdgNumber }) {
  const goal = sdgs[n - 1]
  if (!goal) return null
  return (
    <span className="inline-flex items-center gap-[7px] rounded-sm border border-line bg-card py-[3px] pr-2.5 pl-[3px] text-[13px] font-medium text-foreground">
      <i
        aria-hidden
        style={sdgStyle(goal)}
        className="grid h-[22px] min-w-[22px] place-items-center rounded-[4px] text-xs font-bold not-italic"
      >
        {goal.n}
      </i>
      <span className="sr-only">SDG {goal.n}: </span>
      {goal.short}
    </span>
  )
}

/** The SDG chips of a paper or project, or a dashed placeholder until the lab head picks them. */
export function SdgChips({ goals, children }: { goals: SdgNumber[]; children?: React.ReactNode }) {
  return (
    <span className="flex flex-wrap gap-x-2 gap-y-1.5">
      {children}
      {goals.length > 0 ? (
        goals.map((n) => <SdgChip key={n} n={n} />)
      ) : (
        <span className="inline-flex items-center rounded-sm border border-dashed border-line-strong px-2.5 py-[3px] text-[13px] font-medium text-muted-foreground">
          [SDG goals]
        </span>
      )}
    </span>
  )
}

const statusStyles: Record<string, string> = {
  Ongoing: "bg-tint-accent text-brand-ink",
  Published: "bg-tint-primary text-heading",
  Completed: "bg-surface text-ink-2",
}

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "rounded-full px-[11px] py-1 text-[13px] font-semibold",
        statusStyles[status] ?? "bg-tint-warm text-warm-ink"
      )}
    >
      {status}
    </span>
  )
}

// ── Directory card ──────────────────────────────────────────────────────────

/** A lab on /research/labs: cover, summary, areas, counts and head, opening the lab's page. */
export function LabCard({ lab, members }: { lab: ResearchLab; members?: FacultyMember[] }) {
  const { head } = labPeople(lab, members)
  const counts = labCounts(lab, members)
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[12px] border border-line bg-card transition-[border-color,box-shadow] duration-200 hover:border-line-strong hover:shadow-[0_14px_32px_rgb(var(--shadow-color)/0.12)]">
      <div className="h-[150px] sm:h-[180px]">
        <LabCover lab={lab} sizes="(min-width: 1101px) 400px, (min-width: 561px) 50vw, 100vw">
          {lab.recruiting && <RecruitingBadge className="absolute top-3.5 left-3.5" />}
        </LabCover>
      </div>
      <div className="flex flex-1 flex-col items-start gap-3 p-5 sm:p-[22px]">
        <h3 className="text-[19px] leading-[1.3] font-semibold tracking-[-0.01em] text-heading sm:text-xl">
          {lab.name}
        </h3>
        <p className="text-[15px] leading-[1.6] text-ink-2">{lab.summary}</p>
        <span className="flex flex-wrap gap-2">
          {lab.areas.slice(0, 3).map((area) => (
            <TopicTag key={area.title}>
              <span className="text-[13px]">{area.title}</span>
            </TopicTag>
          ))}
        </span>
        <span className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span>
            <b className="font-semibold text-heading">{counts.people}</b> members
          </span>
          <span>
            <b className="font-semibold text-heading">{counts.papers}</b> publications
          </span>
          <span>
            <b className="font-semibold text-heading">{counts.projects}</b> projects
          </span>
        </span>
        {head && (
          <span className="mt-auto flex w-full items-center gap-3 border-t border-line-soft pt-4">
            <FacultyAvatar member={head} className="size-[42px] text-[13px]" />
            <span className="min-w-0">
              <span className="block text-[15px] leading-[1.3] font-semibold text-foreground">{head.name}</span>
              <span className="block text-[13px] text-muted-foreground">Lab head</span>
            </span>
          </span>
        )}
        <Button asChild variant="default" size="brand" className={cn("w-full", !head && "mt-auto")}>
          <Link href={labPath(lab)} aria-label={`Explore the ${lab.name}`}>
            Explore laboratory
            <ArrowRight aria-hidden strokeWidth={2.2} className="size-[18px]" />
          </Link>
        </Button>
      </div>
    </article>
  )
}
