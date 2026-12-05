import { ArrowRight, ArrowUpRight, Ban, CalendarDays, Check, FileText, GraduationCap } from "lucide-react"

import { MoreLink } from "@/components/shared/more-link"
import { Reveal } from "@/components/shared/reveal"
import { AnchorSection, SectionHeader } from "@/components/shared/section"
import { Button } from "@/components/ui/button"
import type { AdmissionPage } from "@/features/admission/types"
import { cn } from "@/lib/utils"

const card = "rounded-[14px] border border-line bg-card p-5 sm:p-6"
const cardTitle = "flex items-center gap-2.5 text-lg font-semibold text-heading"
const cardIcon = "grid size-9 shrink-0 place-items-center rounded-lg bg-tint-accent text-brand-ink [&_svg]:size-[18px]"

type RequirementsProps = { id: string; requirements: AdmissionPage["requirements"]; applyUrl: string }

/** Who can apply to the CSE programs, the documents to bring and the admission test. */
export function AdmissionRequirements({ id, requirements, applyUrl }: RequirementsProps) {
  const { eligibility, documents, test } = requirements

  return (
    <AnchorSection id={id}>
      <SectionHeader title={requirements.title} subtitle={requirements.subtitle} />

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <Reveal className={card}>
          <h3 className={cardTitle}>
            <span className={cardIcon}>
              <GraduationCap aria-hidden />
            </span>
            {eligibility.title}
          </h3>

          <div className="mt-5 grid gap-3">
            {eligibility.groups.map((group) => (
              <section
                key={group.title}
                aria-label={group.title}
                className="rounded-xl border border-line-soft bg-surface-2 p-4"
              >
                <h4 className="text-[15px] font-semibold text-heading">{group.title}</h4>
                <ul className="mt-2 space-y-1.5">
                  {group.rules.map((rule) => (
                    <li key={rule} className="flex gap-2 text-[15px] leading-[1.55] text-ink-2">
                      <Check aria-hidden className="mt-[4px] size-3.5 shrink-0 text-brand-ink" strokeWidth={2.75} />
                      {rule}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <p className="mt-4 flex gap-2.5 rounded-xl bg-tint-warm px-4 py-3 text-[15px] font-medium text-warm-ink">
            <Ban aria-hidden className="mt-[3px] size-4 shrink-0" />
            {eligibility.notEligible}
          </p>
        </Reveal>

        <div className="grid gap-5">
          <Reveal index={1} className={card}>
            <h3 className={cardTitle}>
              <span className={cardIcon}>
                <FileText aria-hidden />
              </span>
              {documents.title}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {documents.items.map((item) => (
                <li key={item} className="flex gap-2.5 text-[15px] leading-[1.55] text-ink-2">
                  <span
                    aria-hidden
                    className="mt-[3px] grid size-[18px] shrink-0 place-items-center rounded-[5px] border-[1.5px] border-brand text-brand-ink"
                  >
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Button asChild variant="brand" size="brand" className="mt-6 w-full sm:w-auto">
              <a href={applyUrl}>
                Apply online
                <ArrowUpRight aria-hidden />
              </a>
            </Button>
          </Reveal>

          <Reveal index={2} className={cn(card, "bg-surface-2")}>
            <h3 className={cardTitle}>
              <span className={cardIcon}>
                <CalendarDays aria-hidden />
              </span>
              {test.title}
            </h3>
            {test.rows.length > 0 && (
              <dl className="mt-4 divide-y divide-line-soft">
                {test.rows.map((item) => (
                  <div key={item.label} className="flex flex-wrap justify-between gap-x-4 gap-y-0.5 py-2.5">
                    <dt className="text-sm text-muted-foreground">{item.label}</dt>
                    <dd className="text-[15px] font-semibold text-heading">{item.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <p className="mt-3 rounded-lg bg-tint-accent px-3.5 py-2.5 text-[15px] font-medium text-brand-ink">
              {test.note}
            </p>
            <MoreLink href={test.link.href} className="mt-4 inline-flex items-center gap-1.5 text-[15px]">
              {test.link.label}
              <ArrowRight aria-hidden className="size-4" />
            </MoreLink>
          </Reveal>
        </div>
      </div>
    </AnchorSection>
  )
}
