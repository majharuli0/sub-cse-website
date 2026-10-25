"use client"

import { useState } from "react"
import { useLenis } from "lenis/react"
import { ArrowUp } from "lucide-react"
import { AnimatePresence, m, useMotionValueEvent, useScroll } from "motion/react"

/** Floating "back to top" button, shown after scrolling past two screen heights. */
export function BackToTop() {
  const { scrollY } = useScroll()
  const lenis = useLenis()
  const [visible, setVisible] = useState(false)

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > window.innerHeight * 2))

  const toTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.2 })
    else window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <AnimatePresence>
      {visible && (
        <m.button
          type="button"
          onClick={toTop}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25, ease: [0.2, 0.65, 0.3, 1] }}
          className="fixed right-4 bottom-4 z-30 grid size-12 place-items-center rounded-full bg-brand text-brand-foreground shadow-card transition-colors hover:bg-brand/90 sm:right-6 sm:bottom-6"
        >
          <ArrowUp aria-hidden className="size-5" />
        </m.button>
      )}
    </AnimatePresence>
  )
}
