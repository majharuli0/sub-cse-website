"use client"

import { useRef, useState } from "react"
import { useLenis } from "lenis/react"
import { Brain, ChartColumn, Code, Cpu, Gamepad2, Glasses, Network, ShieldCheck, type LucideIcon } from "lucide-react"
import { AnimatePresence, m } from "motion/react"
import { Tabs } from "radix-ui"

import { Reveal } from "@/components/shared/reveal"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { toneStyle } from "@/features/courses/tones"
import type { Course, Specialization, SpecializationIcon } from "@/features/courses/types"

const icons: Record<SpecializationIcon, LucideIcon> = {
  ml: Brain,
  data: ChartColumn,
  security: ShieldCheck,
  software: Code,
  network: Network,
  iot: Cpu,
  games: Gamepad2,
  vr: Glasses,
}

type SpecializationsProps = { specializations: Course["specializations"] }

/**
 * Specialization areas and their electives: an accordion (one area open at a time)
 * on phones and tablets, a tab list with a detail panel from `lg`.
 */
export function Specializations({ specializations }: SpecializationsProps) {
  return (
    <>
      <div className="lg:hidden">
        <AreaAccordion {...specializations} />
      </div>
      <div className="hidden lg:block">
        <AreaTabs {...specializations} />
      </div>
    </>
  )
}

function AreaIcon({ area, className }: { area: Specialization; className?: string }) {
  const Icon = icons[area.icon]
  return <Icon aria-hidden className={className} />
}

/** Narrow screens: one area open at a time, like an FAQ. */
function AreaAccordion({ areas, startNote }: Course["specializations"]) {
  const lenis = useLenis()
  const items = useRef(new Map<string, HTMLElement>())

  // Opening an area closes the one above it, which can push the new header off-screen.
  // Once the panels have settled, bring it back into view (only if it went above the bars).
  const onOpen = (key: string) => {
    if (!key) return
    setTimeout(() => {
      const el = items.current.get(key)
      if (!el || el.getBoundingClientRect().top >= 130) return
      if (lenis) lenis.scrollTo(el)
      else el.scrollIntoView({ behavior: "smooth" })
    }, 260)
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
            className="scroll-mt-[calc(var(--header-h)+64px)] overflow-hidden rounded-xl border border-line bg-card transition-[border-color,box-shadow] duration-300 data-[state=open]:border-(color:--tone)/30 data-[state=open]:shadow-[inset_3px_0_0_var(--tone)]"
          >
            <AccordionTrigger className="items-center gap-3 rounded-none px-3.5 py-3 hover:no-underline focus-visible:ring-inset [&>svg]:size-5 [&>svg]:text-muted-foreground">
              <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-(color:--tone)/12 text-(--tone)">
                <AreaIcon area={area} className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-base leading-snug font-semibold text-heading">{area.name}</span>
                <span className="block text-[13px] font-normal text-muted-foreground">
                  {area.courses.length} courses
                </span>
              </span>
            </AccordionTrigger>
            <AccordionContent className="px-3.5 pb-1">
              <div className="text-[15px] text-ink-2">{area.description}</div>
              <div className="mt-1.5 text-[13px] text-subtle">{startNote}</div>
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
function AreaTabs({ areas, startNote }: Course["specializations"]) {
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
              className="relative flex min-h-12 w-full items-center gap-3 rounded-lg border border-transparent py-2 pr-3 pl-2 text-left text-[15px] font-medium text-foreground transition-colors hover:bg-surface data-[state=active]:border-(color:--tone)/25 data-[state=active]:bg-(color:--tone)/8 data-[state=active]:shadow-[inset_3px_0_0_var(--tone)]"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-[9px] bg-(color:--tone)/12 text-(--tone)">
                <AreaIcon area={a} className="size-5" />
              </span>
              <span className="min-w-0 flex-1">{a.name}</span>
              <span className="rounded-full border border-line bg-card px-[9px] py-0.5 text-xs font-semibold text-muted-foreground">
                <span className="sr-only">, </span>
                {a.courses.length}
                <span className="sr-only"> courses</span>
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
              <div className="flex items-center gap-4 bg-linear-to-r from-(color:--tone)/8 to-transparent px-6 py-[22px]">
                <span className="grid size-[52px] shrink-0 place-items-center rounded-xl bg-(--tone) text-background">
                  <AreaIcon area={area} className="size-7" />
                </span>
                <div>
                  <h3 className="text-[22px] leading-tight font-semibold text-heading">{area.name}</h3>
                  <p className="mt-1 text-[15px] text-ink-2">{area.description}</p>
                </div>
              </div>
              <p className="flex flex-wrap justify-between gap-3 border-t border-line-soft px-6 pt-3.5 pb-2.5 text-[13px] font-semibold text-muted-foreground">
                <span>{area.courses.length} courses in this area</span>
                <span className="font-medium text-subtle">{startNote}</span>
              </p>
              <ul className="grid grid-cols-2 gap-3 px-6 pb-6">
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
            </m.div>
          </AnimatePresence>
        </Tabs.Content>
      </Reveal>
    </Tabs.Root>
  )
}
