import Image from "next/image"
import Link from "next/link"
import { UserRound } from "lucide-react"

import { peopleLinks } from "@/config/site"
import type { FacultyMember, ImageRef } from "@/features/people/types"
import { cn } from "@/lib/utils"

type PersonCardProps = {
  name: string
  /** Shown until there is a photo; a person icon when there are none either. */
  initials?: string
  role: string
  tag: string
  photo?: ImageRef
  /** The card links here (a faculty profile); without it the card is plain text. */
  href?: string
  /**
   * "grid": a People page (smaller text on phones; a linked photo lifts on hover).
   * "carousel": the home page (the photo tints on hover; a lift would be clipped by the carousel).
   */
  layout: "grid" | "carousel"
}

/** Grid of person cards: 2 columns on phones, 3 from `sm`, 4 from `xl`. */
export const personGrid = "grid-cols-2 gap-x-3.5 gap-y-6 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-8 xl:grid-cols-4"

/** Portrait (or initials), name, role and a tag: faculty and staff cards. */
export function PersonCard({ name, initials, role, tag, photo, href, layout }: PersonCardProps) {
  const grid = layout === "grid"
  const content = (
    <>
      <span
        className={cn(
          "relative grid aspect-[4/5] place-items-center overflow-hidden rounded-md bg-surface font-bold text-line-strong",
          grid ? "text-[40px] sm:text-[56px]" : "text-[56px]",
          href &&
            (grid
              ? "transition-[translate,box-shadow] duration-300 ease-out group-hover:-translate-y-[3px] group-hover:shadow-[0_14px_28px_rgb(var(--shadow-color)/0.14)]"
              : "transition-colors group-hover:bg-tint-primary")
        )}
      >
        {photo ? (
          // The name follows as text, so the portrait itself needs no alt.
          <Image
            src={photo.src}
            alt=""
            fill
            sizes="(min-width: 1101px) 280px, (min-width: 561px) 33vw, 50vw"
            className="object-cover"
            style={{ objectPosition: photo.position }}
          />
        ) : initials ? (
          <span aria-hidden>{initials}</span>
        ) : (
          <UserRound aria-hidden strokeWidth={1.4} className="size-1/3" />
        )}
      </span>
      <span
        className={cn(
          "mt-3 line-clamp-2 leading-[1.3] font-semibold text-heading",
          href && "group-hover:underline group-hover:underline-offset-4",
          grid ? "text-base sm:text-[19px]" : "text-[19px]"
        )}
      >
        {name}
      </span>
      <span className={cn("line-clamp-2 text-muted-foreground", grid ? "text-sm sm:text-[15px]" : "text-[15px]")}>
        {role}
      </span>
      <span
        title={tag}
        className="mt-2 inline-block max-w-full truncate rounded-full bg-tint-primary px-2.5 py-1 text-[13px] font-semibold text-heading"
      >
        {tag}
      </span>
    </>
  )

  return href ? (
    <Link href={href} className="group block min-w-0">
      {content}
    </Link>
  ) : (
    <div className="min-w-0">{content}</div>
  )
}

/** A faculty member's card, linking to their profile page. */
export function FacultyCard({ member, layout }: { member: FacultyMember; layout: PersonCardProps["layout"] }) {
  return <PersonCard {...member} href={`${peopleLinks.faculty}/${member.slug}`} layout={layout} />
}
