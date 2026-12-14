"use client"

import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

/** Text cut to a few lines, with a "See more" toggle shown only when it overflows. */
export function ClampedText({
  text,
  className,
  clamp = "line-clamp-5",
}: {
  text: string
  className?: string
  /** The Tailwind line-clamp class used while closed. */
  clamp?: string
}) {
  const ref = useRef<HTMLParagraphElement>(null)
  const [open, setOpen] = useState(false)
  const [overflows, setOverflows] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || open) return
    const check = () => setOverflows(el.scrollHeight > el.clientHeight + 1)
    check()
    const observer = new ResizeObserver(check)
    observer.observe(el)
    return () => observer.disconnect()
  }, [open, text])

  return (
    <div>
      <p ref={ref} className={cn(className, !open && clamp)}>
        {text}
      </p>
      {(overflows || open) && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="mt-2 cursor-pointer text-sm font-semibold text-heading underline-offset-4 hover:underline"
        >
          {open ? "See less" : "See more"}
        </button>
      )}
    </div>
  )
}
