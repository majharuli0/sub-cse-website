"use client"

import { useRef, useState } from "react"
import { AnimatePresence, m } from "motion/react"
import { Tabs } from "radix-ui"

import { Reveal } from "@/components/shared/reveal"
import { useScrollBelowBars } from "@/components/shared/sticky-bar"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { areaIcons } from "@/features/courses/icons"
import { toneStyle } from "@/features/courses/tones"
import type { Course, Specialization } from "@/features/courses/types"
import { cn } from "@/lib/utils"
import { programCopy } from "@/features/courses/copy"
import { CmsRichText } from "@/components/shared/cms-rich-text"

type AreasProps = { areas: Specialization[]; note?: string; copy?: Course["copy"] }

/**
 * The electives: specialization areas, or a plain list of options. Several areas show as
 * an accordion (one open at a time) on phones and tablets and a tab list with a detail
 * panel from `lg`; a single area shows just its panel.
 */
export function Specializations({
  electives,
  copy,
}: {
  electives: NonNullable<Course["electives"]>
  copy?: Course["copy"]
}) {
  if (electives.options) return <OptionCards options={electives.options} />

  const { areas, note } = electives
  if (areas.length === 1)
    return (
      <Reveal>
        <div
          style={toneStyle(areas[0].tone)}
          className="overflow-hidden rounded-[14px] border border-t-4 border-line border-t-(--tone) bg-card"
        >
          <AreaPanel area={areas[0]} note={note} wide copy={copy} />
        </div>
      </Reveal>
    )

  return (
    <>
      <div className="lg:hidden">
        <AreaAccordion areas={areas} note={note} copy={copy} />
      </div>
      <div className="hidden lg:block">
        <AreaTabs areas={areas} note={note} copy={copy} />
      </div>
    </>
  )
}

function AreaIcon({ area, className }: { area: Specialization; className?: string }) {
  const Icon = areaIcons[area.icon]
  return <Icon aria-hidden className={className} />
}

/** Options to pick one of, e.g. capstone topics. */
function OptionCards({ options }: { options: { code: string; title: string }[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {options.map((option, i) => (
        <Reveal as="li" key={option.code} index={i}>
          <div className="flex h-full flex-col gap-1.5 rounded-[10px] border border-line bg-card p-[18px]">
            <span className="text-xs font-medium text-brand-ink">{option.code}</span>
            <span className="text-[17px] leading-[1.4] font-semibold text-heading">{option.title}</span>
          </div>
        </Reveal>
      ))}
    </ul>
  )
}

/** Narrow screens: one area open at a time, like an FAQ. */
function AreaAccordion({ areas, note, copy }: AreasProps) {
  const scrollBelowBars = useScrollBelowBars()
  const items = useRef(new Map<string, HTMLElement>())

  // Opening an area closes the one above it, which can push the new header off-screen.
  // Once the panels have settled, bring it back into view (only if it went above the bars).
  const onOpen = (key: string) => {
    if (!key) return
    setTimeout(() => scrollBelowBars(items.current.get(key) ?? null), 260)
  }

  return (
    <Accordion type="single" collapsible defaultValue={areas[0].key} onValueChange={onOpen} className="gap-2.5">
      {areas.map((area, i) => (
        <Reveal key={area.key} index={i}>
          <AccordionItem
            value={area.key}
            ref={(el) => {
              if (el) items.current.set(area.key, el)
            }}
            style={toneStyle(area.tone)}
            className="overflow-hidden rounded-xl border border-line bg-card transition-[border-color] duration-300 data-[state=open]:border-(color:--tone)/30"
          >
            <AccordionTrigger className="items-center gap-3 rounded-none px-3.5 py-3 hover:no-underline focus-visible:ring-inset [&>svg]:size-5 [&>svg]:text-muted-foreground">
              <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-(color:--tone)/12 text-(--tone)">
                <AreaIcon area={area} className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-base leading-snug font-semibold text-heading">{area.name}</span>
                <span className="block text-[13px] font-normal text-muted-foreground">
                  {programCopy(copy).course_count.replace("{count}", String(area.courses.length))}
                </span>
              </span>
            </AccordionTrigger>
            <AccordionContent className="px-3.5 pb-1">
              <CmsRichText html={area.descriptionHtml} fallback={area.description} className="text-[15px] text-ink-2" />
              {note && <div className="mt-1.5 text-[13px] text-subtle">{note}</div>}
              <ul className="mt-2.5 border-t border-line-soft sm:grid sm:grid-cols-2 sm:gap-x-6">
                {area.courses.map((course) => (
                  <li key={course.code} className="flex flex-col border-b border-line-soft py-2.5 last:border-b-0">
                    <span className="text-xs font-medium text-(--tone)">{course.code}</span>
                    <span className="text-[15px] leading-[1.4] font-medium text-foreground">{course.title}</span>
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Reveal>
      ))}
    </Accordion>
  )
}

/** `lg` and up: area list on the left, the chosen area's electives on the right. */
function AreaTabs({ areas, note, copy }: AreasProps) {
  const [value, setValue] = useState(areas[0].key)
  const area = areas.find((a) => a.key === value) ?? areas[0]

  return (
    <Tabs.Root
      value={value}
      onValueChange={setValue}
      orientation="vertical"
      className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] items-start gap-6"
    >
      <Reveal>
        <Tabs.List
          aria-label="Specialization areas"
          className="flex flex-col gap-1.5 rounded-[14px] border border-line bg-card p-2"
        >
          {areas.map((a) => (
            <Tabs.Trigger
              key={a.key}
              value={a.key}
              style={toneStyle(a.tone)}
              className="relative flex min-h-12 w-full items-center gap-3 rounded-lg border border-transparent py-2 pr-3 pl-2 text-left text-[15px] font-medium text-foreground transition-colors hover:bg-surface data-[state=active]:border-(color:--tone)/25 data-[state=active]:bg-(color:--tone)/8"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-[9px] bg-(color:--tone)/12 text-(--tone)">
                <AreaIcon area={a} className="size-5" />
              </span>
              <span className="min-w-0 flex-1">{a.name}</span>
              <span className="rounded-full border border-line bg-card px-[9px] py-0.5 text-xs font-semibold text-muted-foreground">
                <span className="sr-only">, </span>
                {a.courses.length}
                <span className="sr-only"> {programCopy(copy).course_count.replace("{count}", "")}</span>
              </span>
            </Tabs.Trigger>
          ))}
        </Tabs.List>
      </Reveal>

      <Reveal index={1}>
        <Tabs.Content
          value={area.key}
          style={toneStyle(area.tone)}
          className="overflow-hidden rounded-[14px] border border-t-4 border-line border-t-(--tone) bg-card transition-[border-color] duration-300"
        >
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={area.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              <AreaPanel area={area} note={note} copy={copy} />
            </m.div>
          </AnimatePresence>
        </Tabs.Content>
      </Reveal>
    </Tabs.Root>
  )
}

/** One area's header and electives. Expects `--tone` to be set by a parent. `wide`: the panel spans the page. */
function AreaPanel({
  area,
  note,
  wide,
  copy,
}: {
  area: Specialization
  note?: string
  wide?: boolean
  copy?: Course["copy"]
}) {
  return (
    <>
      <div className="flex items-center gap-4 bg-linear-to-r from-(color:--tone)/8 to-transparent p-[18px] sm:px-6 sm:py-[22px]">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-(--tone) text-background sm:size-[52px]">
          <AreaIcon area={area} className="size-6 sm:size-7" />
        </span>
        <div>
          <h3 className="text-[19px] leading-tight font-semibold text-heading sm:text-[22px]">{area.name}</h3>
          <CmsRichText
            html={area.descriptionHtml}
            fallback={area.description}
            className="mt-1 text-[15px] text-ink-2"
          />
        </div>
      </div>
      <p className="flex flex-wrap justify-between gap-3 border-t border-line-soft px-[18px] pt-3 pb-2 text-[13px] font-semibold text-muted-foreground sm:px-6 sm:pt-3.5 sm:pb-2.5">
        <span>{programCopy(copy).area_count.replace("{count}", String(area.courses.length))}</span>
        {note && <span className="font-medium text-subtle">{note}</span>}
      </p>
      <ul
        className={cn(
          "grid gap-3 px-[18px] pb-[18px] sm:px-6 sm:pb-6",
          wide ? "sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-2"
        )}
      >
        {area.courses.map((course) => (
          <li
            key={course.code}
            className="flex flex-col gap-0.5 rounded-lg border border-line bg-card px-4 py-3.5 transition-[border-color,translate] duration-200 hover:-translate-y-0.5 hover:border-line-strong"
          >
            <span className="text-xs font-medium text-(--tone)">{course.code}</span>
            <span className="text-[15px] leading-[1.4] font-medium text-foreground">{course.title}</span>
          </li>
        ))}
      </ul>
    </>
  )
}
