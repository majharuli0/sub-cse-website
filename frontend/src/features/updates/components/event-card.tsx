import { ArrowRight, Calendar, FileText, MapPin } from "lucide-react"

import { SmartLink } from "@/components/shared/smart-link"
import { Button } from "@/components/ui/button"
import { ToneBadge } from "@/components/shared/tone-badge"
import { UpdateDate, UpdateMeta } from "@/features/updates/components/update-meta"
import { dateTile, formatDate } from "@/features/updates/dates"
import type { EventDate, UpdateEvent } from "@/features/updates/types"
import { cn } from "@/lib/utils"

type EventCardProps = { event: UpdateEvent; typeLabel: string; upcoming: boolean }

/** Links that leave the site (register on another site, a form) open in a new tab. */
const isExternal = (href: string) => /^https?:\/\//i.test(href)

/**
 * An event: a date tile, what and where, its dates and attachments, and a button when it has an
 * action (register, the course page). Without an action it shows information only.
 */
export function EventCard({ event, typeLabel, upcoming }: EventCardProps) {
  const tile = dateTile(event)
  const open = upcoming && event.registrationOpen
  // A past event shows when it was held instead of its upcoming dates.
  const dates: EventDate[] = upcoming
    ? event.dates
    : [
        {
          label: "Held on",
          text: event.endDate ? `${formatDate(event.date)} to ${formatDate(event.endDate)}` : undefined,
          date: event.date,
        },
      ]

  return (
    <article
      className={cn(
        "grid grid-cols-[72px_minmax(0,1fr)] items-start gap-3.5 rounded-md border border-line bg-card p-4 sm:grid-cols-[96px_minmax(0,1fr)] sm:gap-[18px] sm:p-6",
        event.action
          ? "lg:grid-cols-[112px_minmax(0,1fr)_auto] lg:gap-6"
          : "lg:grid-cols-[112px_minmax(0,1fr)] lg:gap-6"
      )}
    >
      <div
        className={cn(
          "flex h-[76px] flex-col items-center justify-center gap-1 rounded-md text-center sm:h-24 lg:h-28",
          open ? "bg-brand text-brand-foreground" : upcoming ? "bg-panel text-white" : "bg-tint-primary text-heading"
        )}
      >
        <b className="text-2xl leading-none font-semibold tracking-[-0.02em] sm:text-[28px] lg:text-[34px]">
          {tile.day}
        </b>
        <span className="text-xs font-medium sm:text-sm">{tile.month}</span>
      </div>

      <div className="flex min-w-0 flex-col gap-2">
        <UpdateMeta>
          {typeLabel && <ToneBadge>{typeLabel}</ToneBadge>}
          {open && <ToneBadge className="bg-brand text-brand-foreground">Open now</ToneBadge>}
        </UpdateMeta>
        <h2 className="text-lg leading-[1.3] font-semibold break-words text-heading sm:text-[22px]">{event.title}</h2>
        {event.text && (
          <p className="text-[15px] leading-[1.55] whitespace-pre-line text-ink-2 sm:text-base">{event.text}</p>
        )}
        <ul className="mt-0.5 flex flex-col gap-1.5 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-5 sm:gap-y-2">
          {event.venue && (
            <li className="flex items-center gap-1.5">
              <MapPin aria-hidden className="size-4 shrink-0 text-subtle" />
              {event.venue}
            </li>
          )}
          {dates.map((row, index) => (
            <li key={`${index}-${row.label}`} className="flex items-center gap-1.5">
              <Calendar aria-hidden className="size-4 shrink-0 text-subtle" />
              <span>
                <b className="mr-1 font-semibold text-foreground">{row.label}</b>
                {row.text ?? <UpdateDate date={row.date ?? null} />}
              </span>
            </li>
          ))}
        </ul>
        {event.attachments && event.attachments.length > 0 && (
          <div className="mt-1 flex flex-wrap items-center gap-2 border-t border-line-soft pt-3.5 sm:mt-1.5">
            <span className="mr-1 text-[13px] font-semibold text-muted-foreground">Attachments</span>
            {event.attachments.map((file) => (
              <Attachment key={file.name} {...file} />
            ))}
          </div>
        )}
      </div>

      {event.action && (
        <Button
          asChild
          variant={open ? "brand" : "outline"}
          size="brand"
          className={cn(
            "col-span-full w-full sm:col-span-1 sm:col-start-2 sm:w-auto sm:justify-self-start lg:col-start-3 lg:self-center",
            !open &&
              "border-heading bg-card text-heading hover:bg-tint-primary hover:text-heading dark:border-line-strong dark:bg-card"
          )}
        >
          <SmartLink
            href={event.action.href}
            {...(isExternal(event.action.href) && { target: "_blank", rel: "noopener noreferrer" })}
          >
            {event.action.label}
            <ArrowRight aria-hidden strokeWidth={2.2} className="size-[18px]" />
          </SmartLink>
        </Button>
      )}
    </article>
  )
}

const chip =
  "inline-flex h-10 items-center gap-1.5 rounded-sm border border-line bg-card px-3 text-sm font-semibold text-heading"

/** A file attached to an event; shown greyed out until the file is uploaded. */
function Attachment({ name, href }: { name: string; href: string | null }) {
  const icon = <FileText aria-hidden className="size-4" />
  if (!href) {
    return (
      <span className={cn(chip, "text-muted-foreground")} title="File not uploaded yet">
        {icon}
        {name}
      </span>
    )
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(chip, "transition-colors hover:border-heading")}
    >
      {icon}
      {name}
    </a>
  )
}
