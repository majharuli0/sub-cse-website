"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { useLenis } from "lenis/react"
import { Tabs } from "radix-ui"

import { Container } from "@/components/layout/container"
import { holdHeader } from "@/components/layout/sticky-header"
import { StickyBar, useScrollBelowBars } from "@/components/shared/sticky-bar"
import { useIupc } from "@/features/iupc/content"
import { iupcPage as staticIupc } from "@/features/iupc/data/iupc"
import { cn } from "@/lib/utils"

import {
  AboutPanel,
  ArchivePanel,
  ContactPanel,
  FaqPanel,
  NoticesPanel,
  RegisterPanel,
  RulesPanel,
  TeamsPanel,
} from "./iupc-panels"

const { tabs } = staticIupc
const letter = (i: number) => String.fromCharCode(65 + i)
const isTab = (id: string) => tabs.some((t) => t.id === id)

/**
 * Contest information in eight tabs (A to H) under a sticky tab bar. A link to #rules, #notices etc.
 * (from the hero, or shared) opens that tab and scrolls to it.
 */
export function IupcInfo() {
  const { page: iupcPage, links: iupcLinks } = useIupc()
  const [tab, setTab] = useState("about")
  const [ruleSection, setRuleSection] = useState(0)
  const headRef = useRef<HTMLDivElement>(null)
  const scrollBelowBars = useScrollBelowBars()
  const lenis = useLenis()

  // Brings the tab's heading to just under the bars, whether it is above or below the screen.
  const scrollToHead = useCallback(() => {
    requestAnimationFrame(() => {
      const el = headRef.current
      if (!el) return
      const header = Math.max(0, document.querySelector("header")?.getBoundingClientRect().bottom ?? 0)
      const bar = document.querySelector("[data-section-nav]")?.getBoundingClientRect().height ?? 0
      const target = window.scrollY + el.getBoundingClientRect().top - header - bar - 8
      holdHeader()
      if (lenis) lenis.scrollTo(target)
      else window.scrollTo({ top: target, behavior: "smooth" })
    })
  }, [lenis])

  const open = useCallback(
    (id: string, { scroll = true }: { scroll?: boolean } = {}) => {
      if (!isTab(id)) return
      setTab(id)
      if (id === "rules") setRuleSection(0)
      if (scroll) scrollToHead()
    },
    [scrollToHead]
  )

  // #rules, #notices … in the address (on load or from a link on the page).
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1)
      if (isTab(id)) open(id)
    }
    fromHash()
    window.addEventListener("hashchange", fromHash)
    return () => window.removeEventListener("hashchange", fromHash)
  }, [open])

  // Same-page links to the tab that's already in the address don't fire hashchange; catch the click.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')
      const id = link?.getAttribute("href")?.slice(1)
      if (!id || !isTab(id)) return
      e.preventDefault()
      history.replaceState(null, "", `#${id}`)
      open(id)
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [open])

  const current = tabs.find((t) => t.id === tab) ?? tabs[0]
  const index = tabs.indexOf(current)

  return (
    <Tabs.Root
      value={tab}
      onValueChange={(id) => {
        setTab(id)
        history.replaceState(null, "", `#${id}`)
        // Switching while scrolled down a long tab: bring the new one's top back into view.
        scrollBelowBars(headRef.current)
      }}
      className="bg-(--ix-bg)"
    >
      <StickyBar className="border-(--ix-line) bg-(--ix-bg)/97">
        <Container className="flex h-[62px] items-center gap-3 sm:h-[68px]">
          <Tabs.List
            aria-label="Contest information"
            className="-mx-[18px] flex min-w-0 flex-1 [scrollbar-width:none] gap-1 overflow-x-auto px-[18px] py-1 sm:mx-0 sm:px-0"
          >
            {tabs.map((t, i) => (
              <Tabs.Trigger
                key={t.id}
                value={t.id}
                className={cn(
                  "inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border pr-3.5 pl-1.5 text-sm font-semibold whitespace-nowrap transition-colors sm:h-[46px] sm:pl-[7px] sm:text-[14.5px]",
                  "focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
                  "border-(--ix-line) bg-(--ix-card) text-(--ix-text) hover:border-(--ix-solid)",
                  "data-[state=active]:border-(--ix-solid) data-[state=active]:bg-(--ix-solid) data-[state=active]:text-(--ix-on-solid)"
                )}
              >
                <Balloon color={t.color}>{letter(i)}</Balloon>
                {t.label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          {iupcPage.registration.open && (
            <a
              href={iupcLinks.register}
              className="hidden h-[46px] shrink-0 items-center rounded-full bg-(--ix-amber) px-5 text-[15px] font-bold text-[#0b1220] transition-colors hover:bg-(--ix-amber-hover) lg:inline-flex"
            >
              Register
            </a>
          )}
        </Container>
      </StickyBar>

      <Container className="pt-8 pb-16 sm:pt-12 sm:pb-[88px]">
        <div ref={headRef} className="mb-[30px] flex items-start gap-3.5 sm:gap-[18px]">
          <span
            aria-hidden
            className="flex size-12 shrink-0 items-center justify-center rounded-[50%_50%_50%_12px] font-(family-name:--font-code) text-[21px] font-bold text-white sm:size-[60px] sm:text-[26px]"
            style={{ background: current.color }}
          >
            {letter(index)}
          </span>
          <div>
            <p className="font-(family-name:--font-code) text-[13px] font-bold tracking-[0.08em] text-(--ix-subtle) uppercase">
              Section {letter(index)} of {tabs.length}
            </p>
            <h2 className="mt-1 text-[28px] leading-[1.1] font-extrabold tracking-[-0.03em] text-(--ix-heading) sm:text-[32px] lg:text-[40px]">
              {current.title}
            </h2>
            <p className="mt-2 max-w-[660px] text-[16.5px] text-(--ix-muted)">{current.sub}</p>
          </div>
        </div>

        <Tabs.Content value="about" className="panel-in outline-none">
          <AboutPanel />
        </Tabs.Content>
        <Tabs.Content value="teams" className="panel-in outline-none">
          <TeamsPanel />
        </Tabs.Content>
        <Tabs.Content value="register" className="panel-in outline-none">
          <RegisterPanel onOpenTab={(id) => open(id)} />
        </Tabs.Content>
        <Tabs.Content value="rules" className="panel-in outline-none">
          <RulesPanel section={ruleSection} onSection={setRuleSection} />
        </Tabs.Content>
        <Tabs.Content value="notices" className="panel-in outline-none">
          <NoticesPanel />
        </Tabs.Content>
        <Tabs.Content value="archive" className="panel-in outline-none">
          <ArchivePanel />
        </Tabs.Content>
        <Tabs.Content value="faq" className="panel-in outline-none">
          <FaqPanel />
        </Tabs.Content>
        <Tabs.Content value="contact" className="panel-in outline-none">
          <ContactPanel />
        </Tabs.Content>
      </Container>
    </Tabs.Root>
  )
}

/** Letter in a speech-bubble shape, the tab's color. */
function Balloon({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <span
      aria-hidden
      className="inline-flex size-[30px] items-center justify-center rounded-[50%_50%_50%_8px] font-(family-name:--font-code) text-[13px] font-bold text-white sm:text-sm"
      style={{ background: color }}
    >
      {children}
    </span>
  )
}
