import Image from "next/image"
import { MapPin } from "lucide-react"

import type { Alumnus } from "@/features/people/types"
import { cn } from "@/lib/utils"

// Avatar backgrounds cycle through these (initials until photos exist).
const avatarGradients = [
  "bg-[linear-gradient(135deg,var(--brand-primary),var(--brand-accent))]",
  "bg-[linear-gradient(135deg,var(--brand-accent),color-mix(in_oklab,var(--brand-accent)_75%,white))]",
  "bg-[linear-gradient(135deg,color-mix(in_oklab,var(--indigo)_60%,black),var(--indigo))]",
  "bg-[linear-gradient(135deg,color-mix(in_oklab,var(--brand-warm)_70%,black),var(--brand-warm))]",
]

type AlumniCardProps = {
  person: Alumnus
  /** Position in the list; picks the avatar color. */
  index: number
  /** "grid": the alumni page (smaller on phones, lifts on hover). "carousel": the home page. */
  layout: "grid" | "carousel"
}

/** Employer logo (or name), avatar, name, role, batch and country. */
export function AlumniCard({ person, index, layout }: AlumniCardProps) {
  const grid = layout === "grid"
  return (
    <article
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card shadow-soft",
        grid && "transition-[translate,box-shadow] duration-300 ease-soft hover:-translate-y-1.5 hover:shadow-lift"
      )}
    >
      <div
        className={cn(
          "border-b border-line-soft",
          grid ? "h-[76px] px-3.5 py-3 sm:h-[104px] sm:px-[22px] sm:py-4" : "h-[92px] px-[22px] py-4 sm:h-[104px]"
        )}
      >
        {person.logo ? (
          // Logos are dark-on-light artwork, so they sit on a white plate in both themes.
          <div className="relative size-full rounded-lg bg-white">
            <Image src={person.logo} alt={person.company} fill sizes="240px" className="object-contain px-2.5 py-1" />
          </div>
        ) : (
          <div className="grid size-full place-items-center rounded-lg bg-surface-2 px-3 text-center">
            <span className="line-clamp-2 text-sm leading-[1.15] font-semibold text-subtle">{person.company}</span>
          </div>
        )}
      </div>

      <div
        className={cn(
          "flex flex-1 flex-col items-center bg-[linear-gradient(var(--surface-2),var(--card)_70%)] text-center",
          grid ? "px-3 pb-4 sm:px-[18px] sm:pb-[22px]" : "px-[18px] pb-[22px]"
        )}
      >
        <span
          aria-hidden
          className={cn(
            "mt-[18px] grid shrink-0 place-items-center rounded-full border-4 border-card font-semibold text-white shadow-[0_6px_18px_rgb(var(--shadow-color)/0.16)]",
            grid ? "size-16 text-xl sm:size-[84px] sm:text-[26px]" : "size-[76px] text-[26px] sm:size-[84px]",
            avatarGradients[index % avatarGradients.length]
          )}
        >
          {person.initials}
        </span>
        <h3
          className={cn(
            "mt-3.5 line-clamp-3 leading-[1.3] font-semibold break-words text-heading",
            grid ? "text-[15px] sm:text-[17px]" : "text-[17px]"
          )}
        >
          {person.name}
        </h3>
        <p className={cn("mt-0.5 line-clamp-3 text-ink-2", grid ? "text-[13px] sm:text-sm" : "text-sm")}>
          {person.role}
          {!person.logo && <span className="sr-only"> at {person.company}</span>}
        </p>
        <div className="mt-auto flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 pt-3.5">
          {person.batch && (
            <span className="rounded-full bg-brand px-2.5 py-1 text-xs font-semibold text-brand-foreground">
              {person.batch} batch
            </span>
          )}
          {person.location && (
            <span className="flex items-center gap-1 text-xs font-medium text-subtle">
              <MapPin aria-hidden className="size-[13px]" />
              {person.location}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
