import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react"

import { Reveal } from "@/components/shared/reveal"
import { AnchorSection, SectionHeader } from "@/components/shared/section"
import { SmartLink } from "@/components/shared/smart-link"
import { Button } from "@/components/ui/button"
import { MediaFrame } from "@/features/about/components/feature-split"
import type { AboutPage, ContactIcon } from "@/features/about/types"

const icons: Record<ContactIcon, LucideIcon> = { mail: Mail, phone: Phone, pin: MapPin, clock: Clock }

/** Contact details and directions beside a map (or campus photo). */
export function ContactVisit({ id, contact }: { id: string; contact: NonNullable<AboutPage["contact"]> }) {
  return (
    <AnchorSection id={id}>
      <SectionHeader title={contact.title} subtitle={contact.subtitle} />

      <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <Reveal className="flex flex-col gap-1.5 rounded-[14px] border border-line px-6 py-[22px]">
          <address className="not-italic">
            {contact.rows.map((row) => {
              const Icon = icons[row.icon]
              return (
                <div key={row.label} className="flex items-start gap-3.5 border-b border-line-soft py-3">
                  <Icon aria-hidden className="mt-[3px] size-5 shrink-0 text-heading" />
                  <div className="flex min-w-0 flex-col text-[15px] [overflow-wrap:anywhere]">
                    <b className="font-semibold text-heading">{row.label}</b>
                    {row.lines.map((line) =>
                      line.href ? (
                        <SmartLink key={line.text} href={line.href} className="text-ink-2 hover:underline">
                          {line.text}
                        </SmartLink>
                      ) : (
                        <span key={line.text} className="text-ink-2">
                          {line.text}
                        </span>
                      )
                    )}
                  </div>
                </div>
              )
            })}
          </address>
          <Button asChild size="brand" className="mt-2 self-start">
            <SmartLink href={contact.directions.href}>{contact.directions.label}</SmartLink>
          </Button>
        </Reveal>

        <MediaFrame media={contact.map} index={1} className="min-h-[360px]" sizes="(min-width: 861px) 640px, 100vw" />
      </div>
    </AnchorSection>
  )
}
