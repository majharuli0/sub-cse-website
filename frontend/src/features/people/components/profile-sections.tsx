import { BookOpen, Code, ExternalLink, Fingerprint, FlaskConical, Globe, GraduationCap } from "lucide-react"

import { LinkedReference } from "@/components/shared/linked-reference"
import { LinkedinIcon } from "@/components/shared/social-icons"
import { publicationCategories, type ProfileLink, type Publication } from "@/features/people/types"
import { cn } from "@/lib/utils"

const text = "text-base leading-[1.75] text-ink-2 sm:text-[17px]"

/** One block of a profile tab, ruled off from the next. */
export function ProfileSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-8 border-b border-line pb-8 last:mb-0 last:border-b-0">
      <h2 className="mb-4 text-[22px] font-semibold tracking-[-0.01em] text-heading sm:text-[26px]">{title}</h2>
      {children}
    </section>
  )
}

export function ProfileText({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn(text, className)}>{children}</p>
}

export function ExperienceList({ items }: { items: string[] }) {
  return (
    <ul className="flex list-disc flex-col gap-2.5 pl-5 text-base leading-[1.6] text-foreground sm:text-[17px]">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  )
}

export function EducationList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item, i) => (
        <li
          key={i}
          className="flex items-center gap-3.5 rounded-md border border-line p-3 text-base leading-normal text-foreground sm:px-4 sm:py-3.5 sm:text-[17px]"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-md bg-tint-primary text-heading">
            <GraduationCap aria-hidden strokeWidth={1.9} className="size-5" />
          </span>
          <span className="min-w-0 break-words">{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function ResearchTags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-line bg-surface px-4 py-2 text-[15px] font-medium text-heading"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

/**
 * One paper in the standard order: Authors, "Title," Journal, vol. Volume, Year, doi: DOI.
 * Parts the record doesn't have are left out; a title-only entry shows just the title.
 */
function Citation({ paper }: { paper: Publication }) {
  if (paper.reference) return <Reference paper={paper} />
  const { authors, journal, volume, year, doi, url } = paper
  const onlyTitle = !authors && !journal && !volume && !year && !doi
  const tail = [volume && `vol. ${volume}`, year].filter(Boolean).join(", ")
  const doiHref = doi && `https://doi.org/${doi}`

  if (onlyTitle) return <span className="font-medium text-heading">{paper.title}</span>
  return (
    <>
      {authors && <>{authors.join(", ")}, </>}
      <span className="font-medium text-heading">“{paper.title},”</span>
      {journal && (
        <>
          {" "}
          <em>{journal}</em>
        </>
      )}
      {tail && (
        <>
          {journal ? ", " : " "}
          {tail}
        </>
      )}
      {doiHref ? (
        <>
          , doi:{" "}
          <a
            href={doiHref}
            target="_blank"
            rel="noopener noreferrer"
            className="break-all text-primary underline-offset-2 hover:underline"
          >
            {doi}
          </a>
          .
        </>
      ) : url ? (
        <>
          .{" "}
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline-offset-2 hover:underline"
          >
            Link
          </a>
        </>
      ) : (
        "."
      )}
    </>
  )
}

/** The IEEE reference as entered, with its links and DOI made clickable. */
function Reference({ paper }: { paper: Publication }) {
  return (
    <LinkedReference
      text={paper.reference ?? ""}
      fallbackHref={paper.doi ? `https://doi.org/${paper.doi}` : paper.url}
    />
  )
}

function NumberedList({ items }: { items: Publication[] }) {
  return (
    <ol className="flex list-decimal flex-col gap-3.5 pl-6 text-base leading-normal text-muted-foreground">
      {items.map((item, i) => (
        <li key={i} className="pl-1">
          <Citation paper={item} />
        </li>
      ))}
    </ol>
  )
}

/** Publications under their category (Journal, Conference…), numbered within each; one list when none has a category. */
export function PublicationList({ count, items }: { count: string; items: Publication[] }) {
  const groups = publicationCategories
    .map((category) => ({ ...category, items: items.filter((item) => item.category === category.key) }))
    .filter((group) => group.items.length > 0)

  return (
    <>
      <p className="-mt-1.5 mb-4 text-[15px] text-muted-foreground">{count}</p>
      {groups.length === 0 ? (
        <NumberedList items={items} />
      ) : (
        <div className="flex flex-col gap-7">
          {groups.map((group) => (
            <section key={group.key} aria-labelledby={`publications-${group.key}`}>
              <h3
                id={`publications-${group.key}`}
                className="mb-3 flex items-baseline gap-2 text-lg font-semibold text-heading sm:text-xl"
              >
                {group.label}
                <span className="text-sm font-medium text-muted-foreground">({group.items.length})</span>
              </h3>
              <NumberedList items={group.items} />
            </section>
          ))}
        </div>
      )}
    </>
  )
}

export type ContactRow = { label: string; value: string; href?: string; wide?: boolean }

export function ContactGrid({ rows }: { rows: ContactRow[] }) {
  return (
    <dl className="grid gap-3 sm:grid-cols-2">
      {rows.map((row) => (
        <div
          key={row.label}
          className={cn(
            "flex flex-col gap-1 rounded-md border border-line px-5 py-[18px]",
            row.wide && "sm:col-span-2"
          )}
        >
          <dt className="text-[13px] font-medium text-muted-foreground">{row.label}</dt>
          <dd className="text-base font-semibold break-words text-foreground">
            {row.href ? (
              <a href={row.href} className="text-heading underline-offset-4 hover:underline">
                {row.value}
              </a>
            ) : (
              row.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}

/** An icon for each common link type; anything else gets a plain link icon. */
const LINK_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  website: Globe,
  linkedin: LinkedinIcon,
  google_scholar: GraduationCap,
  scholar: GraduationCap,
  orcid: Fingerprint,
  researchgate: FlaskConical,
  github: Code,
  publications: BookOpen,
}

/** Professional links (website, LinkedIn, Google Scholar…). Each opens in a new tab. */
export function ProfileLinks({ links }: { links: ProfileLink[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {links.map((link, i) => {
        const Icon = LINK_ICONS[link.type] ?? ExternalLink
        return (
          <li key={`${i}-${link.url}`} className="min-w-0">
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 rounded-md border border-line px-4 py-3.5 transition-colors hover:border-heading"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-md bg-tint-primary text-heading">
                <Icon className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-base font-semibold text-heading group-hover:underline group-hover:underline-offset-4">
                  {link.label}
                </span>
                <span className="block truncate text-[13px] text-muted-foreground">
                  {link.url.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "")}
                </span>
              </span>
              <ExternalLink aria-hidden className="size-4 shrink-0 text-subtle" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
