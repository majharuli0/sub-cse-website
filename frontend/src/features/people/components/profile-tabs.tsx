"use client"

import { createContext, use, useEffect, useRef, useState } from "react"
import { Tabs as TabsPrimitive } from "radix-ui"

import { Container } from "@/components/layout/container"
import { StickyBar, useScrollBelowBars } from "@/components/shared/sticky-bar"

type ProfileTabsState = { tab: string; select: (tab: string) => void }

const ProfileTabsContext = createContext<ProfileTabsState | null>(null)

function useProfileTabs() {
  const state = use(ProfileTabsContext)
  if (!state) throw new Error("useProfileTabs must be used inside <ProfileTabsProvider>")
  return state
}

/**
 * Shares the open profile tab between the tab bar and buttons elsewhere on the page (the hero's
 * "Contact details"). The tab is mirrored in the URL hash (#contact), so a tab can be linked to.
 */
export function ProfileTabsProvider({ tabs, children }: { tabs: string[]; children: React.ReactNode }) {
  const first = tabs[0] ?? ""
  const [tab, setTab] = useState(first)

  // Open the tab named in the hash, if any (after hydration, so the server HTML matches).
  useEffect(() => {
    const fromHash = window.location.hash.slice(1)
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the URL once, after hydration
    if (tabs.includes(fromHash)) setTab(fromHash)
  }, [tabs])

  function select(next: string) {
    setTab(next)
    const url = new URL(window.location.href)
    url.hash = next === first ? "" : next
    history.replaceState(history.state, "", url)
  }

  return <ProfileTabsContext value={{ tab, select }}>{children}</ProfileTabsContext>
}

/** A button that opens a profile tab, e.g. "Contact details" in the hero. */
export function ProfileTabButton({ tab, ...props }: React.ComponentProps<"button"> & { tab: string }) {
  const { select } = useProfileTabs()
  return <button type="button" onClick={() => select(tab)} {...props} />
}

type ProfileTabsProps = { tabs: { id: string; label: string; content: React.ReactNode }[] }

/**
 * Tab bar pinned under the header (like a section nav) and the tab panels. Every panel is in the
 * page's HTML (inactive ones hidden), so all of a profile can be found by search engines.
 */
export function ProfileTabs({ tabs }: ProfileTabsProps) {
  const { tab, select } = useProfileTabs()
  const panelsRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const scrollBelowBars = useScrollBelowBars()

  // A panel opened from far down the page (e.g. from the pinned bar) starts at its top.
  useEffect(() => {
    scrollBelowBars(panelsRef.current)
  }, [tab, scrollBelowBars])

  // On phones the tabs scroll sideways; keep the open one in view (as the section nav does).
  useEffect(() => {
    const list = listRef.current
    const trigger = list?.querySelector<HTMLElement>('[data-state="active"]')
    if (!list || !trigger || list.scrollWidth <= list.clientWidth) return
    const offset = trigger.getBoundingClientRect().left - list.getBoundingClientRect().left
    list.scrollTo({ left: list.scrollLeft + offset - 18, behavior: "smooth" })
  }, [tab])

  return (
    // `contents`: the bar sticks within the page, not just the panels, so it stays pinned
    // through "More faculty" (a sticky element can't leave its parent's box).
    <TabsPrimitive.Root value={tab} onValueChange={select} className="contents">
      <StickyBar className="bg-background/97">
        <Container>
          <TabsPrimitive.List
            ref={listRef}
            aria-label="Profile sections"
            className="-mx-[18px] flex [scrollbar-width:none] gap-1 overflow-x-auto px-[18px] sm:mx-0 sm:px-0"
          >
            {tabs.map(({ id, label }) => (
              <TabsPrimitive.Trigger
                key={id}
                value={id}
                className="h-[52px] shrink-0 border-b-[3px] border-transparent px-3.5 text-[15px] font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-heading data-[state=active]:border-heading data-[state=active]:font-semibold data-[state=active]:text-heading sm:h-[60px] sm:px-5 sm:text-base"
              >
                {label}
              </TabsPrimitive.Trigger>
            ))}
          </TabsPrimitive.List>
        </Container>
      </StickyBar>

      <Container ref={panelsRef} className="pt-8 sm:pt-12">
        {tabs.map(({ id, content }) => (
          <TabsPrimitive.Content
            key={id}
            value={id}
            forceMount
            className="max-w-[880px] outline-none data-[state=inactive]:hidden"
          >
            {content}
          </TabsPrimitive.Content>
        ))}
      </Container>
    </TabsPrimitive.Root>
  )
}
