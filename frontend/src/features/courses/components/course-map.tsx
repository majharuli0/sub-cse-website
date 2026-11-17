"use client"

import { useState } from "react"
import Image from "next/image"
import { Download, Expand, X } from "lucide-react"
import { AnimatePresence, m } from "motion/react"
import { Dialog } from "radix-ui"

import { Reveal } from "@/components/shared/reveal"
import { Button } from "@/components/ui/button"
import type { Course } from "@/features/courses/types"
import { cn } from "@/lib/utils"
import { programCopy } from "@/features/courses/copy"

type CourseMapProps = {
  title: string
  map: NonNullable<Course["courseMap"]>
  className?: string
  copy?: Course["copy"]
}

/** Preview card for the course map; opens the full-size map in a scrollable lightbox. */
export function CourseMap({ title, map, className, copy }: CourseMapProps) {
  const [open, setOpen] = useState(false)
  const labels = programCopy(copy)

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Reveal
        className={cn(
          "grid items-center gap-[18px] rounded-[14px] border border-line bg-surface-2 p-3.5 sm:p-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-8",
          className
        )}
      >
        <div style={{ aspectRatio: `${map.image.width} / ${map.image.height}` }}>
          <Reveal variant="image" className="h-full overflow-hidden rounded-lg border border-line bg-white">
            <Dialog.Trigger className="group absolute inset-0 cursor-zoom-in" aria-label={labels.map_view}>
              <Image
                src={map.image.src}
                alt=""
                fill
                sizes="(min-width: 1241px) 680px, (min-width: 861px) 55vw, 100vw"
                className="object-cover"
              />
              <span className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-panel/90 px-3 py-1.5 text-[13px] font-medium text-white transition-transform duration-300 ease-soft group-hover:-translate-y-0.5">
                <Expand aria-hidden className="size-3.5" />
                {labels.map_full}
              </span>
            </Dialog.Trigger>
          </Reveal>
        </div>

        <div>
          <span className="inline-block rounded-full bg-tint-accent px-3 py-1 text-[13px] font-semibold text-brand-ink">
            {labels.map_tag}
          </span>
          <h3 className="mt-3 mb-2 text-2xl leading-tight font-semibold text-heading">{labels.map_title}</h3>
          <p className="text-[15px] text-ink-2">{map.description}</p>
          <div className="mt-[26px] flex flex-wrap gap-2.5">
            <Dialog.Trigger asChild>
              <Button size="brand" className="flex-1 sm:flex-none">
                {labels.map_view}
              </Button>
            </Dialog.Trigger>
            {map.pdf && (
              <Button
                asChild
                variant="outline"
                size="brand"
                className="flex-1 border-heading bg-card text-heading hover:bg-tint-primary hover:text-heading sm:flex-none dark:border-line-strong dark:bg-card"
              >
                <a href={map.pdf} target="_blank" rel="noopener">
                  {labels.map_download}
                </a>
              </Button>
            )}
          </div>
        </div>
      </Reveal>

      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <m.div
                className="fixed inset-0 z-50 bg-panel-deep/95"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              />
            </Dialog.Overlay>
            <Dialog.Content asChild forceMount aria-describedby={undefined}>
              <m.div
                className="fixed inset-0 z-50 flex flex-col text-white outline-none"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.3, ease: [0.2, 0.65, 0.3, 1] }}
              >
                <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-5">
                  <Dialog.Title className="min-w-0 font-semibold">
                    {labels.map_dialog.replace("{program}", title)}
                  </Dialog.Title>
                  <div className="flex items-center gap-2.5">
                    {map.pdf && (
                      <Button asChild variant="outline-faint" size="brand" className="h-11 rounded-lg px-3.5 text-sm">
                        <a href={map.pdf} target="_blank" rel="noopener">
                          <Download aria-hidden />
                          <span className="hidden sm:inline">{labels.map_download}</span>
                          <span className="sr-only sm:hidden">{labels.map_download}</span>
                        </a>
                      </Button>
                    )}
                    <Dialog.Close
                      aria-label={labels.map_close}
                      className="grid size-11 place-items-center rounded-lg border border-white/40 transition-colors hover:bg-white/10"
                    >
                      <X aria-hidden className="size-5" />
                    </Dialog.Close>
                  </div>
                </div>
                {/* data-lenis-prevent: let this box scroll natively instead of the page. */}
                <div data-lenis-prevent className="min-h-0 flex-1 overflow-auto overscroll-contain px-4 pb-3 sm:px-5">
                  <Image
                    src={map.image.src}
                    alt={map.image.alt}
                    width={map.image.width}
                    height={map.image.height}
                    sizes="2520px"
                    className="h-auto w-[2520px] max-w-none rounded-lg bg-white"
                  />
                </div>
                <p className="pb-3 text-center text-[13px] text-on-panel">{labels.map_hint}</p>
              </m.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  )
}
