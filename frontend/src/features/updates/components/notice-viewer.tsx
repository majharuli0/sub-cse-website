"use client"

import Image from "next/image"
import { FileText, X } from "lucide-react"
import { AnimatePresence, m } from "motion/react"
import { Dialog } from "radix-ui"

import { Button } from "@/components/ui/button"
import { formatDate } from "@/features/updates/dates"
import type { Notice, NoticesPage } from "@/features/updates/types"

type NoticeViewerProps = {
  /** The open notice, or null when the viewer is closed. */
  notice: Notice | null
  categoryLabel: string
  preview: NoticesPage["preview"]
  onClose: () => void
  /** Where focus goes back to after closing (the notice's row). */
  onCloseAutoFocus: (event: Event) => void
}

const EASE = [0.2, 0.65, 0.3, 1] as const

/** Full-screen viewer for a notice's PDF, with a download button. A stand-in page shows until the PDF is uploaded. */
export function NoticeViewer({ notice, categoryLabel, preview, onClose, onCloseAutoFocus }: NoticeViewerProps) {
  return (
    <Dialog.Root open={!!notice} onOpenChange={(open) => !open && onClose()}>
      <AnimatePresence>
        {notice && (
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
            <Dialog.Content asChild forceMount aria-describedby={undefined} onCloseAutoFocus={onCloseAutoFocus}>
              <m.div
                className="fixed inset-0 z-50 flex flex-col text-white outline-none"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-b border-white/12 px-3.5 py-3 sm:px-6 sm:py-3.5">
                  <div className="flex min-w-0 flex-[1_1_100%] items-center gap-3 sm:flex-[1_1_320px]">
                    <span className="shrink-0 rounded-full bg-white/14 px-[11px] py-[5px] text-[13px] leading-tight font-semibold">
                      {categoryLabel}
                    </span>
                    <Dialog.Title className="min-w-0 text-base leading-[1.35] font-semibold break-words sm:text-[17px]">
                      {notice.title}
                    </Dialog.Title>
                  </div>
                  <div className="flex w-full items-center gap-2.5 sm:w-auto">
                    {notice.file ? (
                      <Button asChild variant="brand" size="brand" className="flex-1 sm:flex-none">
                        <a href={notice.file} download>
                          <FileText aria-hidden />
                          Download PDF
                        </a>
                      </Button>
                    ) : (
                      <Button variant="brand" size="brand" disabled className="flex-1 sm:flex-none">
                        <FileText aria-hidden />
                        Download PDF
                        <span className="sr-only">(not uploaded yet)</span>
                      </Button>
                    )}
                    <Dialog.Close
                      aria-label="Close notice"
                      className="grid size-11 shrink-0 place-items-center rounded-sm border border-white/40 transition-colors hover:bg-white/10"
                    >
                      <X aria-hidden strokeWidth={2.2} className="size-5" />
                    </Dialog.Close>
                  </div>
                </div>

                {/* data-lenis-prevent: let this box scroll natively instead of the page. */}
                <div
                  data-lenis-prevent
                  className="min-h-0 flex-1 overflow-auto overscroll-contain px-3 py-4 sm:px-6 sm:py-8"
                >
                  {notice.file ? (
                    <iframe
                      src={notice.file}
                      title={notice.title}
                      className="mx-auto block h-full min-h-[480px] w-full max-w-[960px] rounded-sm bg-white"
                    />
                  ) : (
                    <StandInPage notice={notice} preview={preview} />
                  )}
                </div>
              </m.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  )
}

/** The design's stand-in for a notice whose PDF isn't uploaded yet. */
function StandInPage({ notice, preview }: { notice: Notice; preview: NoticesPage["preview"] }) {
  return (
    <>
      <div className="mx-auto box-border max-w-[760px] rounded-sm bg-card px-5 py-7 text-foreground shadow-[0_20px_50px_rgb(0_0_0/0.35)] sm:px-16 sm:py-14">
        <div className="flex items-center gap-4 border-b-2 border-heading pb-5">
          <Image
            src="/images/logo.png"
            alt="State University of Bangladesh logo"
            width={56}
            height={56}
            className="size-11 object-contain sm:size-14"
          />
          <div>
            <b className="block text-base text-heading sm:text-xl">State University of Bangladesh</b>
            <span className="block text-sm text-muted-foreground">Department of Computer Science and Engineering</span>
          </div>
        </div>
        <div className="mt-[18px] mb-7 flex flex-wrap justify-between gap-3 text-sm text-ink-2">
          <span>Ref: {preview.reference}</span>
          <span>Date: {formatDate(notice.date)}</span>
        </div>
        <p className="text-center text-lg font-bold tracking-[0.2em] text-heading uppercase sm:text-[22px]">Notice</p>
        <p className="mt-2.5 mb-6 text-center text-base font-semibold break-words sm:text-lg">{notice.title}</p>
        <p className="mb-4 text-[15px] leading-[1.7] text-ink-2">{preview.text}</p>
        <div aria-hidden className="mb-12 flex flex-col gap-3">
          {["w-full", "w-[96%]", "w-[88%]", "w-[92%]", "w-[60%]"].map((width) => (
            <i key={width} className={`block h-2.5 rounded-[3px] bg-placeholder ${width}`} />
          ))}
        </div>
        <div className="flex flex-col items-end text-right text-sm text-ink-2">
          <b className="text-foreground">{preview.signatory}</b>
          <span>{preview.designation}</span>
        </div>
      </div>
      <p className="mt-3.5 text-center text-[13px] text-on-panel">Page 1 of 1</p>
    </>
  )
}
