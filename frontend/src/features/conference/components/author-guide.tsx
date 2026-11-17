"use client"

import { EyeOff, FileText, Presentation, Ruler } from "lucide-react"
import { Tabs } from "radix-ui"

import { Reveal } from "@/components/shared/reveal"
import type { conferencePage } from "@/features/conference/data/conference"
import { cn } from "@/lib/utils"

import { ConfHeader, ConfSection, DateTag } from "./conference-ui"

type Authors = typeof conferencePage.authors

const ruleIcons = [
  { icon: EyeOff, tone: "tone-coral" },
  { icon: FileText, tone: "tone-sun" },
  { icon: Ruler, tone: "tone-mint" },
  { icon: Presentation, tone: "tone-violet" },
]

const tabs = [
  { value: "initial", label: "Initial submission" },
  { value: "camera", label: "Camera-ready" },
  { value: "presentation", label: "Presentation" },
]

const panel = "panel-in rounded-[20px] border border-(--cf-line) bg-(--cf-card) p-5 sm:p-7"

/** Guide for authors in three tabs, then the submission portal. */
export function AuthorGuide({ authors }: { authors: Authors }) {
  const { initial, cameraReady, presentation, submit } = authors

  return (
    <ConfSection id="authors">
      <ConfHeader eyebrow={authors.eyebrow} title={authors.title} subtitle={authors.subtitle} />

      <Tabs.Root defaultValue="initial">
        <Tabs.List
          aria-label="Author guide"
          className="mb-6 inline-flex flex-wrap gap-1.5 rounded-[28px] bg-(--cf-chip) p-1.5"
        >
          {tabs.map((tab) => (
            <Tabs.Trigger
              key={tab.value}
              value={tab.value}
              className="h-11 cursor-pointer rounded-full px-3.5 text-sm font-semibold text-(--cf-text) transition-colors hover:text-(--cf-heading) focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none data-[state=active]:bg-(--cf-solid) data-[state=active]:text-(--cf-on-solid) sm:px-5 sm:text-[15px]"
            >
              {tab.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        <Tabs.Content value="initial" className={panel}>
          <ul className="grid gap-4 sm:grid-cols-2 3xl:grid-cols-4">
            {initial.rules.map((rule, i) => {
              const { icon: Icon, tone } = ruleIcons[i % ruleIcons.length]
              return (
                <li key={rule.title} className="flex flex-col">
                  <span
                    className={cn(
                      tone,
                      "grid size-12 place-items-center rounded-[14px] bg-(--tone-bg) text-(--tone-ink)"
                    )}
                  >
                    <Icon aria-hidden className="size-6" />
                  </span>
                  <h3 className="mt-3.5 mb-1.5 text-lg font-semibold text-(--cf-heading)">{rule.title}</h3>
                  <p className="text-[15px] text-(--cf-muted)">{rule.text}</p>
                </li>
              )
            })}
          </ul>
          <dl className="mt-7 grid grid-cols-2 gap-y-4 border-t border-(--cf-line) pt-[22px] sm:grid-cols-3 3xl:grid-cols-6">
            {initial.specs.map((spec) => (
              <div key={spec.label} className="flex flex-col gap-0.5 pr-3">
                <dt className="text-[13px] text-(--cf-subtle)">{spec.label}</dt>
                <dd className="font-semibold text-(--cf-heading)">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </Tabs.Content>

        <Tabs.Content value="camera" className={panel}>
          <ol className="grid gap-3.5 sm:grid-cols-2 3xl:grid-cols-5">
            {cameraReady.steps.map((step, i) => (
              <li key={step.title} className="flex flex-col gap-1.5 rounded-[14px] bg-(--cf-alt) p-5">
                <span className="mb-1.5 flex size-9 items-center justify-center rounded-full bg-(--cf-solid) font-(family-name:--font-code) font-bold text-(--cf-on-solid)">
                  {i + 1}
                </span>
                <b className="text-(--cf-heading)">{step.title}</b>
                <span className="text-sm text-(--cf-muted)">{step.text}</span>
              </li>
            ))}
          </ol>
          <p className="mt-[18px] text-[15px] font-semibold text-[#9a3412] dark:text-(--cf-eyebrow)">
            {cameraReady.note}
          </p>
        </Tabs.Content>

        <Tabs.Content value="presentation" className={panel}>
          <ul className="grid list-disc gap-2.5 pl-5 text-base text-(--cf-text) marker:text-(--cf-coral)">
            {presentation.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Tabs.Content>
      </Tabs.Root>

      {/* Submission portal */}
      <Reveal>
        <div
          id="submit"
          className="relative mt-6 grid scroll-mt-[calc(var(--header-h)+76px)] items-center gap-8 overflow-hidden rounded-[20px] bg-[#0e1838] p-6 text-white sm:p-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] dark:border dark:border-(--cf-line) dark:bg-(--cf-navy-2)"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute -top-[60px] -right-[60px] size-[180px] rounded-full border-[26px] border-[#f2643a]/35"
          />
          <div>
            <p className="mb-2.5 font-(family-name:--font-code) text-[13px] font-bold tracking-widest text-(--cf-sun) uppercase">
              {submit.eyebrow}
            </p>
            <h3 className="mb-2.5 font-(family-name:--font-grotesk) text-[30px] font-bold tracking-[-0.02em]">
              {submit.title}
            </h3>
            <p className="text-(--cf-on-navy)">{submit.text}</p>
          </div>
          <div className="relative z-[1] flex flex-col items-start gap-3">
            <DateTag className="bg-(--cf-sun)">{submit.opens}</DateTag>
            {submit.portal && (
              <a
                href={submit.portal.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[50px] items-center rounded-full bg-(--cf-coral) px-[26px] font-semibold transition-colors hover:bg-(--cf-coral-hover)"
              >
                {submit.portal.label}
              </a>
            )}
            <span className="text-[13px] text-(--cf-on-navy-muted)">{submit.note}</span>
          </div>
        </div>
      </Reveal>
    </ConfSection>
  )
}
