"use client"

import { useState } from "react"
import { CircleAlert, CircleCheck } from "lucide-react"

import { ENDPOINTS } from "@/api/endpoints"
import { Button } from "@/components/ui/button"

const field =
  "h-[46px] w-full rounded-sm border border-line-strong bg-card px-3.5 text-[15px] font-normal text-foreground outline-none transition-colors focus:border-heading focus:ring-[3px] focus:ring-heading/15 aria-invalid:border-[color:var(--danger,#b42318)]"

const senders = [
  { value: "student", label: "A student at SUB" },
  { value: "researcher", label: "A researcher" },
  { value: "organization", label: "From a company or organization" },
  { value: "other", label: "Other" },
]

type State =
  { kind: "idle" | "sending" | "sent" } | { kind: "error"; message: string; fields: Record<string, string[]> }

/**
 * "Send the lab a message": saved in the CMS (Research → Lab enquiries) and emailed to the lab. The hidden
 * `website` field is left empty by people and filled in by spam bots, which the API then refuses.
 */
export function LabContactForm({ headName, slug, email }: { headName: string; slug: string; email?: string }) {
  const [state, setState] = useState<State>({ kind: "idle" })
  const fields = state.kind === "error" ? state.fields : {}
  const invalid = (name: string) => (fields[name]?.length ? true : undefined)
  const fallback = email ? ` You can also email ${email}.` : ""

  async function submit(form: HTMLFormElement) {
    setState({ kind: "sending" })
    const data = Object.fromEntries(new FormData(form))
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${ENDPOINTS.LAB_ENQUIRY(slug)}`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (response.ok) {
        form.reset()
        setState({ kind: "sent" })
        return
      }
      const body = await response.json().catch(() => ({}))
      const message =
        response.status === 429
          ? "You have sent several messages already. Please try again later."
          : response.status === 422
            ? "Please check the highlighted fields."
            : "The message could not be sent right now."
      setState({
        kind: "error",
        message: message + (response.status === 422 ? "" : fallback),
        fields: body?.error?.fields ?? {},
      })
    } catch {
      setState({ kind: "error", message: "The message could not be sent right now." + fallback, fields: {} })
    }
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        void submit(event.currentTarget)
      }}
      noValidate={false}
      className="flex flex-col gap-4 rounded-[12px] border border-line p-5 sm:p-7"
    >
      <h3 className="text-[19px] font-semibold text-heading">Send the lab a message</h3>
      {state.kind === "sent" && (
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
      {state.kind === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-[10px] bg-tint-warm px-4 py-3.5 text-[15px] leading-normal text-heading"
        >
          <CircleAlert aria-hidden strokeWidth={2} className="mt-px size-5 shrink-0" />
          <span>{state.message}</span>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink-2">
          Your name
          <input
            type="text"
            name="name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={120}
            aria-invalid={invalid("name")}
            className={field}
          />
          {fields.name && <small className="font-normal text-warm">{fields.name.join(" ")}</small>}
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink-2">
          Email
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            maxLength={255}
            aria-invalid={invalid("email")}
            className={field}
          />
          {fields.email && <small className="font-normal text-warm">{fields.email.join(" ")}</small>}
        </label>
      </div>
      <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink-2">
        I am
        <select name="sender_type" defaultValue="student" className={field}>
          {senders.map((sender) => (
            <option key={sender.value} value={sender.value}>
              {sender.label}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink-2">
        Message
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={5000}
          aria-invalid={invalid("message")}
          placeholder="Tell the lab head about your interests, skills or idea."
          className={`${field} h-[120px] resize-y py-3 leading-normal placeholder:text-muted-foreground`}
        />
        {fields.message && <small className="font-normal text-warm">{fields.message.join(" ")}</small>}
      </label>
      <label aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        Leave this empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
      <Button
        type="submit"
        variant="default"
        size="brand"
        disabled={state.kind === "sending"}
        className="self-stretch sm:self-start"
      >
        {state.kind === "sending" ? "Sending…" : "Send message"}
      </Button>
    </form>
  )
}
