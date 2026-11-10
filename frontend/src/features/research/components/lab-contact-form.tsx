"use client"

import { useState } from "react"
import { CircleCheck } from "lucide-react"

import { Button } from "@/components/ui/button"

const field =
  "h-[46px] w-full rounded-sm border border-line-strong bg-card px-3.5 text-[15px] font-normal text-foreground outline-none transition-colors focus:border-heading focus:ring-[3px] focus:ring-heading/15"

/**
 * "Send the lab a message". The message goes to the lab head.
 * TODO: POST to the Laravel endpoint once it exists; for now it only shows the confirmation.
 */
export function LabContactForm({ headName }: { headName: string }) {
  const [sent, setSent] = useState(false)

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        setSent(true)
      }}
      className="flex flex-col gap-4 rounded-[12px] border border-line p-5 sm:p-7"
    >
      <h3 className="text-[19px] font-semibold text-heading">Send the lab a message</h3>
      {sent && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-[10px] bg-tint-accent px-4 py-3.5 text-[15px] leading-normal text-brand-ink"
        >
          <CircleCheck aria-hidden strokeWidth={2} className="mt-px size-5 shrink-0" />
          <span>
            <b>Message sent.</b> {headName} will reply by email.
          </span>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink-2">
          Your name
          <input type="text" name="name" autoComplete="name" required className={field} />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink-2">
          Email
          <input type="email" name="email" autoComplete="email" required className={field} />
        </label>
      </div>
      <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink-2">
        I am
        <select name="who" className={field}>
          <option>A student at SUB</option>
          <option>A researcher</option>
          <option>From a company or organization</option>
          <option>Other</option>
        </select>
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink-2">
        Message
        <textarea
          name="message"
          required
          placeholder="Tell the lab head about your interests, skills or idea."
          className={`${field} h-[120px] resize-y py-3 leading-normal placeholder:text-muted-foreground`}
        />
      </label>
      <Button type="submit" variant="default" size="brand" className="self-stretch sm:self-start">
        Send message
      </Button>
    </form>
  )
}
