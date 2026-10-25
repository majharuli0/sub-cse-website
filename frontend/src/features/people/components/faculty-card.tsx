import Image from "next/image"
import Link from "next/link"

import { peopleLinks } from "@/config/site"
import type { FacultyMember } from "@/features/people/types"
import { cn } from "@/lib/utils"

type FacultyCardProps = {
  member: FacultyMember
  /**
   * "grid": the faculty page (smaller text on phones, the photo lifts on hover).
   * "carousel": the home page (the photo tints on hover; a lift would be clipped by the carousel).
   */
  layout: "grid" | "carousel"
}

/** Portrait (or initials), name, role and a research tag, linking to the member's profile page. */
export function FacultyCard({ member, layout }: FacultyCardProps) {
  const grid = layout === "grid"
  return (
    <Link href={`${peopleLinks.faculty}/${member.slug}`} className="group block min-w-0">
      <span
        className={cn(
          "relative grid aspect-[4/5] place-items-center overflow-hidden rounded-md bg-surface font-bold text-line-strong",
          grid
            ? "text-[40px] transition-[translate,box-shadow] duration-300 ease-out group-hover:-translate-y-[3px] group-hover:shadow-[0_14px_28px_rgb(var(--shadow-color)/0.14)] sm:text-[56px]"
            : "text-[56px] transition-colors group-hover:bg-tint-primary"
        )}
      >
        {member.photo ? (
          // The name follows as text, so the portrait itself needs no alt.
          <Image
            src={member.photo.src}
            alt=""
            fill
            sizes="(min-width: 1101px) 280px, (min-width: 561px) 33vw, 50vw"
            className="object-cover"
            style={{ objectPosition: member.photo.position }}
          />
        ) : (
          <span aria-hidden>{member.initials}</span>
        )}
      </span>
      <span
        className={cn(
          "mt-3 line-clamp-2 leading-[1.3] font-semibold text-heading group-hover:underline group-hover:underline-offset-4",
          grid ? "text-base sm:text-[19px]" : "text-[19px]"
        )}
      >
        {member.name}
      </span>
      <span className={cn("line-clamp-2 text-muted-foreground", grid ? "text-sm sm:text-[15px]" : "text-[15px]")}>
        {member.role}
      </span>
      <span
        title={member.tag}
        className="mt-2 inline-block max-w-full truncate rounded-full bg-tint-primary px-2.5 py-1 text-[13px] font-semibold text-heading"
      >
        {member.tag}
      </span>
    </Link>
  )
}
