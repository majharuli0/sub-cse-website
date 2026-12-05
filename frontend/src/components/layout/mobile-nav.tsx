"use client"

import { useEffect, useId, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { useLenis } from "lenis/react"
import { ArrowUpRight } from "lucide-react"
import { AnimatePresence, m, type Transition, type Variants } from "motion/react"

import { EventPromoCard } from "@/components/layout/event-promo-card"
import { ThemeSwitcher } from "@/components/layout/theme-toggle"
import { SmartLink } from "@/components/shared/smart-link"
import { socialLinks } from "@/components/shared/social-icons"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import type { SiteSettings } from "@/api/settings"
import { links, mobileExtraLinks, type MegaPromo } from "@/config/site"

/** Plain data (no icon components) so it can be passed from the server header. */
export type MobileNavItem = { label: string; href: string; links?: { title: string; href: string }[] }

const EASE = [0.2, 0.65, 0.3, 1] as const
const SWING = [0.65, 0, 0.35, 1] as const
const BAR: Transition = { duration: 0.3, ease: SWING }

/*
 * Motion budget: only transform/opacity are animated (GPU-composited, no layout),
 * content starts once the panel is mostly down, and it all runs once per open.
 * Motion skips everything for "reduce motion" users (MotionConfig reducedMotion="user").
 */
const CONTENT_DELAY = 0.22

const panel: Variants = {
  closed: { y: "-100%", transition: { duration: 0.35, ease: SWING } },
  open: { y: "0%", transition: { duration: 0.5, ease: SWING } },
}
const rise: Variants = {
  closed: { y: "110%" },
  open: (i: number) => ({ y: 0, transition: { duration: 0.5, ease: EASE, delay: CONTENT_DELAY + i * 0.05 } }),
}
const line: Variants = {
  closed: { scaleX: 0 },
  open: (i: number) => ({ scaleX: 1, transition: { duration: 0.55, ease: EASE, delay: CONTENT_DELAY + i * 0.05 } }),
}
const fadeUp: Variants = {
  closed: { opacity: 0, y: 14 },
  open: (delay: number) => ({ opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE, delay } }),
}

/**
 * Mobile/tablet menu: the hamburger morphs into ✕ and a full-width panel drops
 * down from under the header (the header itself stays in place).
 */
export function MobileNav({
  items,
  promos = [],
  settings,
}: {
  items: MobileNavItem[]
  promos?: MegaPromo[]
  settings: SiteSettings
}) {
  const extraLinks = [
    ...mobileExtraLinks.filter((link) => link.href !== links.hotline),
    ...(settings.hotline ? [{ label: settings.hotline.label, href: settings.hotline.href }] : []),
  ]
  const [open, setOpen] = useState(false)
  const [top, setTop] = useState(0)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const panelId = useId()
  const lenis = useLenis()

  const toggle = () => {
    if (!open) setTop(buttonRef.current?.closest("header")?.getBoundingClientRect().bottom ?? 0)
    setOpen((v) => !v)
  }
  const close = () => setOpen(false)

  // While open: lock page scroll, close on Esc, and close if the layout grows into the desktop menu.
  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    const button = buttonRef.current
    root.style.overflow = "hidden"
    lenis?.stop()
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus({ preventScroll: true })

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    const desktop = window.matchMedia("(min-width: 1181px)")
    const onDesktop = () => desktop.matches && setOpen(false)
    window.addEventListener("keydown", onKey)
    desktop.addEventListener("change", onDesktop)
    return () => {
      root.style.overflow = ""
      lenis?.start()
      window.removeEventListener("keydown", onKey)
      desktop.removeEventListener("change", onDesktop)
      button?.focus({ preventScroll: true })
    }
  }, [open, lenis])

  const footerDelay = CONTENT_DELAY + 0.1 + items.length * 0.05

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        className="relative grid size-11 shrink-0 place-items-center rounded-sm border border-line text-heading transition-colors hover:bg-surface 2xl:hidden"
      >
        {/* Three bars that morph into a cross */}
        <span aria-hidden className="relative block h-3.5 w-5">
          <m.span
            className="absolute inset-x-0 top-0 h-0.5 rounded-full bg-current"
            animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
            transition={BAR}
          />
          <m.span
            className="absolute inset-x-0 top-1.5 h-0.5 rounded-full bg-current"
            animate={open ? { opacity: 0, scaleX: 0.2 } : { opacity: 1, scaleX: 1 }}
            transition={BAR}
          />
          <m.span
            className="absolute inset-x-0 top-3 h-0.5 rounded-full bg-current"
            animate={open ? { y: -6, rotate: -45 } : { y: 0, rotate: 0 }}
            transition={BAR}
          />
        </span>
      </button>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && (
              // Frame below the header clips the panel while it slides down from under it.
              <div className="fixed inset-x-0 bottom-0 z-[35] overflow-hidden 2xl:hidden" style={{ top }}>
                <m.div
                  ref={panelRef}
                  id={panelId}
                  role="dialog"
                  aria-modal="true"
                  aria-label="Menu"
                  variants={panel}
                  initial="closed"
                  animate="open"
                  exit="closed"
                  className="relative h-full overflow-x-hidden overflow-y-auto overscroll-contain border-t border-line bg-background shadow-menu will-change-transform"
                  data-lenis-prevent
                >
                  {/* Soft brand glow (static, painted once) */}
                  <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                    <div className="absolute -top-40 -right-40 size-[420px] rounded-full bg-[radial-gradient(closest-side,var(--tint-accent),transparent)]" />
                  </div>

                  <nav
                    aria-label="Mobile"
                    className="relative mx-auto flex min-h-full w-full max-w-[720px] flex-col px-[18px] pt-3 pb-8 sm:px-10"
                  >
                    {promos.length > 0 && (
                      <m.ul variants={fadeUp} custom={CONTENT_DELAY} className="mt-2 mb-3.5 grid grid-cols-2 gap-2.5">
                        {promos.map((promo) => (
                          <li key={promo.href}>
                            <EventPromoCard promo={promo} size="compact" onClick={close} />
                          </li>
                        ))}
                      </m.ul>
                    )}

                    <Accordion type="single" collapsible>
                      {items.map((item, i) =>
                        item.links ? (
                          <AccordionItem key={item.label} value={item.label} className="relative border-0">
                            <AccordionTrigger className="items-center py-4 hover:no-underline [&>svg]:size-5">
                              <NavLabel index={i}>{item.label}</NavLabel>
                            </AccordionTrigger>
                            <AccordionContent className="pb-4 pl-10 [&_a]:no-underline">
                              <ul className="grid gap-x-6 sm:grid-cols-2">
                                {item.links.map((sub, j) => (
                                  <m.li
                                    key={sub.title}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{
                                      opacity: 1,
                                      x: 0,
                                      transition: { duration: 0.3, ease: EASE, delay: j * 0.045 },
                                    }}
                                  >
                                    <SmartLink
                                      href={sub.href}
                                      onClick={close}
                                      className="group flex items-center justify-between py-2.5 text-[17px] text-muted-foreground transition-colors hover:text-heading"
                                    >
                                      {sub.title}
                                      <ArrowUpRight
                                        aria-hidden
                                        className="size-4 opacity-0 transition-[opacity,translate] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                                      />
                                    </SmartLink>
                                  </m.li>
                                ))}
                              </ul>
                            </AccordionContent>
                            <RowLine index={i} />
                          </AccordionItem>
                        ) : (
                          <div key={item.label} className="relative">
                            <SmartLink
                              href={item.href}
                              onClick={close}
                              className="group flex items-center justify-between py-4"
                            >
                              <NavLabel index={i}>{item.label}</NavLabel>
                              <ArrowUpRight
                                aria-hidden
                                className="size-5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-active:translate-x-1 group-active:-translate-y-1"
                              />
                            </SmartLink>
                            <RowLine index={i} />
                          </div>
                        )
                      )}
                    </Accordion>

                    <m.div variants={fadeUp} custom={footerDelay} className="mt-8 space-y-6">
                      <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[15px] text-muted-foreground">
                        {extraLinks.map((link) => (
                          <li key={link.label}>
                            <SmartLink
                              href={link.href}
                              onClick={close}
                              className="inline-block py-1.5 transition-colors hover:text-heading"
                            >
                              {link.label}
                            </SmartLink>
                          </li>
                        ))}
                      </ul>

                      <div>
                        <p className="mb-2 text-sm font-medium text-muted-foreground">Appearance</p>
                        <ThemeSwitcher />
                      </div>

                      <Button asChild variant="brand" size="brand" className="h-12 w-full text-base">
                        <SmartLink href={links.admission} onClick={close}>
                          Apply now
                        </SmartLink>
                      </Button>

                      <ul className="flex justify-center gap-3 pt-1">
                        {socialLinks(settings.socials).map(({ label, href, icon: Icon }) => (
                          <li key={label}>
                            <a
                              href={href}
                              aria-label={label}
                              className="grid size-11 place-items-center rounded-full border border-line text-heading transition-colors hover:bg-surface"
                            >
                              <Icon className="size-[18px]" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </m.div>
                  </nav>
                </m.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  )
}

/** Big nav label: index number + text rising out of a mask (transform only). */
function NavLabel({ index, children }: { index: number; children: React.ReactNode }) {
  return (
    <span className="flex items-baseline gap-4">
      <span className="block w-6 overflow-hidden">
        <m.span variants={rise} custom={index} className="block text-xs font-semibold text-brand-ink tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </m.span>
      </span>
      <span className="block overflow-hidden pb-1">
        <m.span
          variants={rise}
          custom={index}
          className="block text-[28px] leading-tight font-semibold tracking-[-0.01em] text-heading sm:text-[34px]"
        >
          {children}
        </m.span>
      </span>
    </span>
  )
}

/** Row divider that draws itself from left to right. */
function RowLine({ index }: { index: number }) {
  return (
    <m.span
      aria-hidden
      variants={line}
      custom={index}
      className="absolute inset-x-0 bottom-0 block h-px origin-left bg-line"
    />
  )
}
