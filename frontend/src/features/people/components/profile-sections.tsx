import { GraduationCap } from "lucide-react"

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

export function PublicationList({ count, items }: { count: string; items: string[] }) {
  return (
    <>
      <p className="-mt-1.5 mb-4 text-[15px] text-muted-foreground">{count}</p>
      <ol className="flex list-decimal flex-col gap-3.5 pl-6 text-base leading-normal text-muted-foreground">
        {items.map((item, i) => (
          <li key={i} className="pl-1">
            <span className="font-medium text-heading">{item}</span>
          </li>
        ))}
      </ol>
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
