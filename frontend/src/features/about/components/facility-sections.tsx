import { Check } from "lucide-react"

import { MoreLink } from "@/components/shared/more-link"
import { AnchorSection } from "@/components/shared/section"
import { SmartLink } from "@/components/shared/smart-link"
import { FeatureSplit, FeatureText, MediaFrame } from "@/features/about/components/feature-split"
import type { FacilitiesPage, PageLink } from "@/features/about/types"

// The text-beside-photo sections of /facilities, in page order.

type SectionProps<K extends keyof FacilitiesPage> = { id: string; content: NonNullable<FacilitiesPage[K]> }

const list = "mt-[18px] grid gap-x-6 gap-y-2.5 sm:grid-cols-2"

/** A short line with a phone number, e.g. "Registration and questions: 017…". */
function Note({ text, link }: { text: string; link: PageLink }) {
  return (
    <p className="mt-4 text-sm text-muted-foreground">
      {text}{" "}
      <SmartLink href={link.href} className="font-semibold text-heading underline underline-offset-2">
        {link.label}
      </SmartLink>
    </p>
  )
}

export function LabsSection({ id, content }: SectionProps<"labs">) {
  return (
    <AnchorSection id={id} aria-labelledby={`${id}-heading`}>
      <FeatureSplit media={content.media}>
        <FeatureText id={`${id}-heading`} feature={content} />
        <ul className={list}>
          {content.labs.map((lab) => (
            <li key={lab} className="flex items-center gap-2.5 text-[15px] font-medium text-foreground">
              <span aria-hidden className="size-2 shrink-0 rounded-full bg-brand" />
              {lab}
            </li>
          ))}
        </ul>
      </FeatureSplit>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        {content.photos.map((photo, i) => (
          <MediaFrame
            key={photo.image?.src ?? photo.placeholder}
            media={photo}
            index={i}
            className="h-[240px]"
            placeholderClassName="min-h-[240px]"
            sizes="(min-width: 561px) 50vw, 100vw"
          />
        ))}
      </div>
    </AnchorSection>
  )
}

export function ClassroomsSection({ id, content }: SectionProps<"classrooms">) {
  return (
    <AnchorSection id={id} aria-labelledby={`${id}-heading`}>
      <FeatureSplit media={content.media} reverse placeholderClassName="min-h-[320px]">
        <FeatureText id={`${id}-heading`} feature={content} />
        <ul className="mt-[18px] flex flex-wrap gap-2">
          {content.features.map((feature) => (
            <li
              key={feature}
              className="rounded-full border border-line bg-card px-[13px] py-1.5 text-sm text-foreground"
            >
              {feature}
            </li>
          ))}
        </ul>
      </FeatureSplit>
    </AnchorSection>
  )
}

export function LibrarySection({ id, content }: SectionProps<"library">) {
  return (
    <AnchorSection id={id} aria-labelledby={`${id}-heading`}>
      <FeatureSplit media={content.media} placeholderClassName="min-h-[360px]">
        <FeatureText id={`${id}-heading`} feature={content} />
        <dl className="mt-[22px] grid grid-cols-2 gap-3 sm:grid-cols-4">
          {content.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col rounded-xl border border-line p-3.5">
              <dt className="order-last text-[13px] text-muted-foreground">{stat.label}</dt>
              <dd className="text-[22px] font-semibold text-heading">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <dl className="mt-4 divide-y divide-line overflow-hidden rounded-xl border border-line">
          {content.hours.map((row) => (
            <div
              key={row.days}
              className="flex flex-col gap-0.5 px-4 py-3 text-[15px] sm:flex-row sm:justify-between sm:gap-3"
            >
              <dt className="text-muted-foreground">{row.days}</dt>
              <dd className="font-semibold text-heading">{row.time}</dd>
            </div>
          ))}
        </dl>
        <MoreLink href={content.link.href} className="mt-4 inline-block">
          {content.link.label}
        </MoreLink>
      </FeatureSplit>
    </AnchorSection>
  )
}

export function TransportSection({ id, content }: SectionProps<"transport">) {
  return (
    <AnchorSection id={id} aria-labelledby={`${id}-heading`}>
      <FeatureSplit media={content.media} reverse placeholderClassName="min-h-[340px]">
        <FeatureText id={`${id}-heading`} feature={content} />
        <ol className="mt-[18px] grid grid-cols-2 gap-2 xl:grid-cols-3">
          {content.routes.map((route, i) => (
            <li
              key={route}
              className="flex items-center gap-2 rounded-[10px] border border-line bg-card px-2.5 py-2 text-sm text-foreground"
            >
              <b className="text-xs font-semibold text-brand-ink">{String(i + 1).padStart(2, "0")}</b>
              <span className="min-w-0 truncate" title={route}>
                {route}
              </span>
            </li>
          ))}
        </ol>
        <Note {...content.note} />
        <MoreLink href={content.link.href} className="mt-1.5 inline-block">
          {content.link.label}
        </MoreLink>
      </FeatureSplit>
    </AnchorSection>
  )
}

export function AccommodationSection({ id, content }: SectionProps<"accommodation">) {
  return (
    <AnchorSection id={id} aria-labelledby={`${id}-heading`}>
      <FeatureSplit media={content.media} placeholderClassName="min-h-[360px]">
        <FeatureText id={`${id}-heading`} feature={content} />
        <ul className="mt-[18px] grid gap-x-5 gap-y-2.5 sm:grid-cols-2">
          {content.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-[15px] text-foreground">
              <Check aria-hidden strokeWidth={2.4} className="mt-[3px] size-[18px] shrink-0 text-brand-ink" />
              {feature}
            </li>
          ))}
        </ul>
        <Note {...content.note} />
      </FeatureSplit>
    </AnchorSection>
  )
}
