"use client"

import { useMemo, useState } from "react"
import { Braces, Check, Copy, ExternalLink, Flag, Mail, MapPin, Paperclip, Phone, Search, Users } from "lucide-react"

import { FacebookIcon } from "@/components/shared/social-icons"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { useIupc } from "@/features/iupc/content"
import { cn } from "@/lib/utils"

const card = "rounded-2xl border border-(--ix-line) bg-(--ix-card)"
const linkText = "font-semibold text-(--ix-link) underline underline-offset-4"
const plainButton =
  "min-h-[46px] cursor-pointer rounded-xl border-[1.5px] px-[18px] font-semibold transition-colors disabled:cursor-default disabled:opacity-40"

// ── A: About ────────────────────────────────────────────────────────────────

const featureIcons = { users: Users, code: Braces, flag: Flag }

export function AboutPanel() {
  const { page: iupcPage } = useIupc()
  const { about } = iupcPage
  const [more, setMore] = useState(false)

  return (
    <>
      <ul className="grid gap-3.5 lg:grid-cols-3">
        {about.features.map((feature) => {
          const Icon = featureIcons[feature.icon]
          return (
            <li key={feature.title} className={cn(card, "flex items-start gap-3.5 p-5")}>
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#fff1c7] text-[#6b4a00]">
                <Icon aria-hidden className="size-[22px]" />
              </span>
              <div>
                <h3 className="mb-1 text-[17px] font-semibold text-(--ix-heading)">{feature.title}</h3>
                <p className="text-[15px] text-(--ix-muted)">{feature.text}</p>
              </div>
            </li>
          )
        })}
      </ul>

      <div className="mt-8 grid items-start gap-10 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="[&_p]:mb-3.5 [&_p]:text-[16.5px] [&_p]:leading-[1.75] [&_p]:text-(--ix-text)">
          {about.intro.map((text, i) => (
            <p key={i} className={cn(i === 0 && "text-[19px]! leading-[1.65]! text-(--ix-heading)!")}>
              {text}
            </p>
          ))}
          {more && (
            <div id="iupc-about-more" className="panel-in">
              {about.more.map((part) => (
                <div key={part.title}>
                  <h3 className="mt-[26px] mb-2 text-xl font-semibold text-(--ix-heading)">{part.title}</h3>
                  {part.paragraphs.map((text, i) => (
                    <p key={i}>{text}</p>
                  ))}
                </div>
              ))}
            </div>
          )}
          <button
            type="button"
            onClick={() => setMore((v) => !v)}
            aria-expanded={more}
            aria-controls="iupc-about-more"
            className={cn(
              plainButton,
              "mt-1.5 border-(--ix-solid) bg-(--ix-card) text-(--ix-heading) hover:bg-(--ix-chip)"
            )}
          >
            {more ? "Show less" : "Read the full description"}
          </button>
        </div>

        <aside className="rounded-[18px] bg-(--ix-panel) p-6 text-white">
          <h3 className="mb-3.5 text-lg font-semibold text-(--ix-amber-ink)">IUPC 2027 aims to</h3>
          <ol className="grid gap-2.5">
            {about.aims.map((aim, i) => (
              <li
                key={aim}
                className="grid grid-cols-[30px_minmax(0,1fr)] gap-2.5 text-[15px] leading-normal text-(--ix-on-panel)"
              >
                <span
                  aria-hidden
                  className="pt-0.5 font-(family-name:--font-code) text-[13px] font-bold text-(--ix-amber)"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                {aim}
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </>
  )
}

// ── B: Teams ────────────────────────────────────────────────────────────────

const badgeColors = [
  "bg-[#e3eafb] text-[#1e3a9e]",
  "bg-[#fff1c7] text-[#6b4a00]",
  "bg-[#e3f6ec] text-[#15803d]",
  "bg-[#fbe7da] text-[#8a3a12]",
  "bg-[#ede7ff] text-[#4c2fb5]",
  "bg-[#e0f2f7] text-[#0e6a80]",
]

export function TeamsPanel() {
  const { page: iupcPage } = useIupc()
  const { teams, abbreviations } = iupcPage
  const [query, setQuery] = useState("")
  const [view, setView] = useState<"group" | "list">("group")

  // Institutions with the most teams first, then A to Z.
  const institutions = useMemo(() => {
    const counts = new Map<string, number>()
    for (const [, inst] of teams) counts.set(inst, (counts.get(inst) ?? 0) + 1)
    return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([name, count]) => ({ name, count }))
  }, [teams])

  const q = query.trim().toLowerCase()
  const shown = teams.filter(([team, inst]) => !q || `${team} ${inst}`.toLowerCase().includes(q))
  const groups = institutions
    .map((inst, i) => ({
      ...inst,
      color: badgeColors[i % badgeColors.length],
      teams: shown.filter(([, name]) => name === inst.name).map(([team]) => team),
    }))
    .filter((group) => group.teams.length > 0)
  const sorted = [...shown].sort((a, b) => a[0].toLowerCase().localeCompare(b[0].toLowerCase()))

  return (
    <>
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {[
          { value: teams.length, label: "Teams entered" },
          { value: institutions.length, label: "Institutions" },
          { value: institutions[0]?.count ?? 0, label: `Most teams: ${institutions[0]?.name ?? ""}` },
        ].map((stat, i) => (
          <div
            key={stat.label}
            className={cn(card, "flex flex-col-reverse px-5 py-4", i === 2 && "col-span-full sm:col-span-1")}
          >
            <dt className="text-sm text-(--ix-muted)">{stat.label}</dt>
            <dd className="text-2xl leading-[1.1] font-extrabold text-(--ix-heading) sm:text-[30px]">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <label className="flex h-[50px] flex-[1_1_320px] items-center gap-2.5 rounded-xl border border-(--ix-line-strong) bg-(--ix-card) px-4 focus-within:border-(--ix-solid) focus-within:shadow-[0_0_0_3px_rgb(11_18_32/0.12)]">
          <Search aria-hidden className="size-[18px] text-(--ix-subtle)" />
          <span className="sr-only">Search teams</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a team or institution"
            className="h-full min-w-0 flex-1 bg-transparent text-[15.5px] text-(--ix-heading) outline-none placeholder:text-(--ix-subtle)"
          />
        </label>
        <div role="group" aria-label="View" className="inline-flex w-full rounded-xl bg-(--ix-seg) p-1 sm:w-auto">
          {(
            [
              ["group", "By institution"],
              ["list", "A to Z"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={view === value}
              onClick={() => setView(value)}
              className={cn(
                "h-[42px] flex-1 cursor-pointer rounded-[9px] px-4 text-[14.5px] font-semibold",
                view === value
                  ? "bg-(--ix-card) text-(--ix-heading) shadow-[0_1px_3px_rgb(11_18_32/0.12)]"
                  : "text-(--ix-muted)"
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <p aria-live="polite" className="mt-3.5 mb-4 text-sm text-(--ix-subtle)">
        {q
          ? `Showing ${shown.length} of ${teams.length} teams`
          : `${teams.length} teams from ${institutions.length} institutions`}
      </p>

      {shown.length === 0 ? (
        <div className="mt-3 rounded-2xl border-[1.5px] border-dashed border-(--ix-line-strong) p-7 text-center text-(--ix-muted)">
          No team matches “{query}”.{" "}
          <button type="button" onClick={() => setQuery("")} className={cn(linkText, "min-h-11 cursor-pointer")}>
            Clear search
          </button>
        </div>
      ) : view === "group" ? (
        <ul className="grid items-start gap-3.5 lg:grid-cols-2 3xl:grid-cols-3">
          {groups.map((group) => (
            <li key={group.name} className={cn(card, "p-[18px]")}>
              <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
                <span
                  aria-hidden
                  className={cn(
                    "flex h-9 min-w-10 items-center justify-center rounded-[10px] px-2 font-(family-name:--font-code) text-xs font-bold",
                    group.color
                  )}
                >
                  {abbreviations[group.name] ?? group.name.charAt(0)}
                </span>
                <h3 className="text-[15.5px] leading-[1.35] font-semibold text-(--ix-heading)">{group.name}</h3>
                <span className="rounded-full bg-(--ix-chip) px-[9px] py-[3px] font-(family-name:--font-code) text-[13px] font-bold text-(--ix-text)">
                  <span className="sr-only">Teams: </span>
                  {group.teams.length}
                </span>
              </div>
              <ul className="mt-3.5 flex flex-wrap gap-1.5">
                {group.teams.map((team) => (
                  <li
                    key={team}
                    className="rounded-lg border border-(--ix-line-soft) bg-(--ix-chip-2) px-2.5 py-[5px] font-(family-name:--font-code) text-[13px] wrap-anywhere text-(--ix-heading)"
                  >
                    {team}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      ) : (
        <table className={cn(card, "w-full border-separate border-spacing-0 overflow-hidden")}>
          <thead className="hidden sm:table-header-group">
            <tr className="bg-(--ix-chip-2) text-left text-xs font-semibold tracking-widest text-(--ix-subtle) uppercase">
              <th scope="col" className="rounded-tl-2xl px-5 py-3">
                Team
              </th>
              <th scope="col" className="rounded-tr-2xl px-5 py-3">
                Institution
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map(([team, inst]) => (
              <tr key={team} className="grid gap-0.5 border-t border-(--ix-line-soft) px-4 py-3 sm:table-row sm:p-0">
                <th
                  scope="row"
                  className="text-left font-(family-name:--font-code) text-sm font-semibold wrap-anywhere text-(--ix-heading) sm:border-t sm:border-(--ix-line-soft) sm:px-5 sm:py-3"
                >
                  {team}
                </th>
                <td className="text-[15px] text-(--ix-muted) sm:border-t sm:border-(--ix-line-soft) sm:px-5 sm:py-3">
                  {inst}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  )
}

// ── C: How to register ──────────────────────────────────────────────────────

const roles = {
  coach: { label: "Coach", className: "bg-[#e3eafb] text-[#1e3a9e]" },
  organizers: { label: "Organizers", className: "bg-[#fff1c7] text-[#6b4a00]" },
  everyone: { label: "Everyone", className: "bg-[#e3f6ec] text-[#15803d]" },
}

export function RegisterPanel({ onOpenTab }: { onOpenTab: (tab: string) => void }) {
  const { page: iupcPage, links: iupcLinks } = useIupc()
  const { steps, checklists, fee } = iupcPage
  const [current, setCurrent] = useState(0)
  const [copied, setCopied] = useState(false)
  const step = steps[current]

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(iupcLinks.bkash)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard blocked: the number is on screen to copy by hand.
    }
  }

  return (
    <>
      <div className="grid items-start gap-5 lg:grid-cols-[260px_minmax(0,1fr)] 3xl:grid-cols-[330px_minmax(0,1fr)]">
        <ol className="-mx-[18px] flex [scrollbar-width:none] gap-1.5 overflow-x-auto px-[18px] pb-1 sm:mx-0 sm:px-0 lg:flex-col lg:overflow-visible">
          {steps.map((s, i) => (
            <li key={s.title} className="shrink-0 lg:shrink">
              <button
                type="button"
                onClick={() => setCurrent(i)}
                aria-current={i === current ? "step" : undefined}
                className={cn(
                  "flex min-h-14 w-full max-w-[240px] cursor-pointer items-center gap-3 rounded-[14px] border px-3 py-2 text-left text-(--ix-heading) lg:max-w-none",
                  i === current
                    ? "border-(--ix-solid) bg-(--ix-card) shadow-[0_6px_16px_rgb(11_18_32/0.08)]"
                    : "border-transparent hover:border-(--ix-line) hover:bg-(--ix-card)"
                )}
              >
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-[10px] font-(family-name:--font-code) text-sm font-bold",
                    i === current
                      ? "bg-(--ix-amber) text-[#0b1220]"
                      : i < current
                        ? "bg-(--ix-solid) text-(--ix-on-solid)"
                        : "bg-(--ix-seg) text-(--ix-text)"
                  )}
                >
                  {i + 1}
                </span>
                <span>
                  <b className="block text-[15px] leading-[1.3] font-semibold">{s.title}</b>
                  <small className="block text-[12.5px] text-(--ix-subtle)">{roles[s.role].label}</small>
                </span>
              </button>
            </li>
          ))}
        </ol>

        <div key={current} className={cn(card, "panel-in flex min-h-full flex-col rounded-[20px] p-5 sm:p-7")}>
          <div className="flex items-center gap-2.5">
            <span className="font-(family-name:--font-code) text-[13px] font-bold text-(--ix-subtle)">
              Step {current + 1} of {steps.length}
            </span>
            <span className={cn("rounded-full px-2.5 py-[3px] text-xs font-semibold", roles[step.role].className)}>
              {roles[step.role].label}
            </span>
          </div>
          <h3 className="mt-3 mb-2 text-[22px] leading-[1.2] font-semibold tracking-[-0.02em] text-(--ix-heading) sm:text-[26px]">
            {step.title}
          </h3>
          <p className="text-[16.5px] leading-[1.65] text-(--ix-text)">{step.text}</p>
          {step.points.length > 0 && (
            <ul className="mt-3.5 grid list-disc gap-2 pl-5 text-[15.5px] text-(--ix-text) marker:text-(--ix-amber)">
              {step.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}

          {step.payment && (
            <dl className="mt-[18px] grid gap-3 sm:grid-cols-2">
              <div className="relative flex flex-col rounded-[14px] border border-(--ix-warm-line) bg-(--ix-warm) px-4 py-3.5">
                <dt className="text-xs font-semibold tracking-[0.08em] text-(--ix-warm-ink) uppercase">bKash number</dt>
                <dd className="font-(family-name:--font-code) text-[22px] font-bold text-(--ix-heading)">
                  {iupcLinks.bkash}
                </dd>
                <button
                  type="button"
                  onClick={copy}
                  aria-label={copied ? "bKash number copied" : "Copy bKash number"}
                  className="absolute top-1/2 right-2.5 inline-flex h-11 -translate-y-1/2 cursor-pointer items-center gap-1.5 rounded-[10px] border border-[#e4c66f] bg-(--ix-card) px-3.5 text-sm font-semibold text-(--ix-heading)"
                >
                  {copied ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <div className="flex flex-col rounded-[14px] border border-(--ix-warm-line) bg-(--ix-warm) px-4 py-3.5">
                <dt className="text-xs font-semibold tracking-[0.08em] text-(--ix-warm-ink) uppercase">
                  Amount per team
                </dt>
                <dd className="font-(family-name:--font-code) text-[22px] font-bold text-(--ix-heading)">{fee}</dd>
              </div>
            </dl>
          )}

          {step.link && (
            <a
              href={step.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 flex-wrap items-center gap-x-2.5 gap-y-1 font-semibold text-(--ix-link) underline-offset-4 hover:underline"
            >
              {step.link.label}
              <ExternalLink aria-hidden className="size-4" />
              <small className="font-normal text-(--ix-subtle)">{step.link.href.replace("https://", "")}</small>
            </a>
          )}
          {step.tab && (
            <button
              type="button"
              onClick={() => onOpenTab(step.tab!.tab)}
              className="mt-4 inline-flex min-h-11 cursor-pointer flex-wrap items-center gap-x-2.5 gap-y-1 self-start font-semibold text-(--ix-link) underline-offset-4 hover:underline"
            >
              {step.tab.label}
              <small className="font-normal text-(--ix-subtle)">{step.tab.url}</small>
            </button>
          )}

          <div className="mt-auto flex justify-between gap-3 pt-6">
            <button
              type="button"
              onClick={() => setCurrent((i) => Math.max(0, i - 1))}
              disabled={current === 0}
              className={cn(
                plainButton,
                "border-(--ix-line-strong) bg-(--ix-card) text-(--ix-heading) hover:border-(--ix-solid)"
              )}
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => setCurrent((i) => Math.min(steps.length - 1, i + 1))}
              disabled={current === steps.length - 1}
              className={cn(
                plainButton,
                "border-(--ix-solid) bg-(--ix-solid) text-(--ix-on-solid) hover:bg-(--ix-solid-hover)"
              )}
            >
              Next step
            </button>
          </div>
        </div>
      </div>

      <div className="mt-7 grid gap-3.5 md:grid-cols-2 3xl:grid-cols-3">
        <Checklist title="Coach needs" items={checklists.coach} />
        <Checklist title="Each of the 3 students needs" items={checklists.student} />
        <div className="rounded-2xl border border-(--ix-warm-line) bg-(--ix-warm) p-[22px] md:col-span-2 3xl:col-span-1 [&_p]:mb-2.5 [&_p]:text-[15px] [&_p]:text-(--ix-text)">
          <h3 className="mb-3 text-[17px] font-semibold text-(--ix-heading)">Good to know</h3>
          <p>
            <b>Photos:</b> JPG, PNG or WebP, up to 1 MB each.
          </p>
          <p>
            <b>T-shirt sizes:</b> M, L, XL, XXL.
          </p>
          <p>
            <b>Need help?</b>{" "}
            <a href={`mailto:${iupcLinks.email}`} className={linkText}>
              {iupcLinks.email}
            </a>{" "}
            or{" "}
            <a href={`tel:${iupcLinks.phone}`} className={linkText}>
              {iupcLinks.phone}
            </a>
          </p>
        </div>
      </div>
    </>
  )
}

function Checklist({ title, items }: { title: string; items: string[] }) {
  return (
    <div className={cn(card, "p-[22px]")}>
      <h3 className="mb-3 text-[17px] font-semibold text-(--ix-heading)">{title}</h3>
      <ul className="grid gap-[9px]">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-[15px] text-(--ix-text)">
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#e3f6ec] text-[#15803d]">
              <Check aria-hidden className="size-3" strokeWidth={3} />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

// ── D: Rules ────────────────────────────────────────────────────────────────

export function RulesPanel({ section, onSection }: { section: number; onSection: (index: number) => void }) {
  const { page: iupcPage } = useIupc()
  const { rules } = iupcPage
  const total = rules.reduce((sum, r) => sum + r.items.length, 0)
  const shown = section < 0 ? rules.map((r, i) => ({ ...r, n: i + 1 })) : [{ ...rules[section], n: section + 1 }]

  const navButton = (on: boolean) =>
    cn(
      "flex min-h-11 w-auto shrink-0 cursor-pointer items-center gap-2.5 rounded-[10px] px-3 py-1.5 text-left text-[14.5px] whitespace-nowrap lg:w-full lg:whitespace-normal",
      on ? "bg-(--ix-solid) text-(--ix-on-solid)" : "text-(--ix-text) hover:bg-(--ix-chip-2)"
    )

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[260px_minmax(0,1fr)] 3xl:grid-cols-[300px_minmax(0,1fr)]">
      <nav
        aria-label="Rule sections"
        className={cn(
          card,
          "flex [scrollbar-width:none] gap-1 overflow-x-auto rounded-[18px] p-2 lg:flex-col lg:p-2.5"
        )}
      >
        <button
          type="button"
          onClick={() => onSection(-1)}
          aria-pressed={section < 0}
          className={cn(
            navButton(section < 0),
            "font-semibold lg:mb-1 lg:rounded-b-none lg:border-b lg:border-(--ix-line-soft)"
          )}
        >
          All {total} rules
        </button>
        {rules.map((rule, i) => (
          <button
            key={rule.title}
            type="button"
            onClick={() => onSection(i)}
            aria-pressed={section === i}
            className={cn(navButton(section === i), "font-medium")}
          >
            <span
              className={cn(
                "w-6 shrink-0 font-(family-name:--font-code) text-[13px]",
                section === i ? "text-(--ix-amber)" : "text-(--ix-subtle)"
              )}
            >
              {i + 1}
            </span>
            <span className="min-w-0 flex-1 leading-[1.35]">{rule.title}</span>
            <em
              className={cn(
                "ml-auto hidden text-[12.5px] not-italic lg:inline",
                section === i ? "text-(--ix-amber)" : "text-(--ix-subtle)"
              )}
            >
              {rule.items.length}
            </em>
          </button>
        ))}
      </nav>

      <div className="grid gap-3.5">
        {shown.map((rule) => (
          <article key={rule.title} className={cn(card, "panel-in rounded-[18px] p-[18px] sm:px-[26px] sm:py-6")}>
            <h3 className="mb-2 flex items-center gap-3 text-[21px] font-semibold text-(--ix-heading)">
              <span className="inline-flex size-[34px] shrink-0 items-center justify-center rounded-[10px] bg-(--ix-amber) font-(family-name:--font-code) text-sm text-[#0b1220]">
                {rule.n}
              </span>
              {rule.title}
            </h3>
            <ol>
              {rule.items.map((item, j) => (
                <li
                  key={j}
                  className="flex gap-3 border-t border-(--ix-line-soft) py-3 text-[15.5px] leading-[1.6] text-(--ix-text) first:border-0"
                >
                  <span
                    aria-hidden
                    className="flex size-[26px] shrink-0 items-center justify-center rounded-lg bg-(--ix-chip) text-[13px] font-semibold text-(--ix-muted)"
                  >
                    {"abcdef".charAt(j)}
                  </span>
                  <span className="min-w-0 flex-1">{item}</span>
                </li>
              ))}
            </ol>
          </article>
        ))}
        {section >= 0 && (
          <div className="flex justify-between gap-3">
            <button
              type="button"
              onClick={() => onSection(section - 1)}
              disabled={section === 0}
              className={cn(
                plainButton,
                "border-(--ix-line-strong) bg-(--ix-card) text-(--ix-heading) hover:border-(--ix-solid)"
              )}
            >
              Previous section
            </button>
            <button
              type="button"
              onClick={() => onSection(section + 1)}
              disabled={section === rules.length - 1}
              className={cn(
                plainButton,
                "border-(--ix-solid) bg-(--ix-solid) text-(--ix-on-solid) hover:bg-(--ix-solid-hover)"
              )}
            >
              Next section
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

// ── E: Notices ──────────────────────────────────────────────────────────────

export function NoticesPanel() {
  const { page: iupcPage } = useIupc()
  return (
    <>
      <ul className="grid gap-3.5">
        {iupcPage.notices.map((notice) => (
          <li
            key={notice.title}
            className={cn(
              card,
              "grid gap-3.5 rounded-[20px] p-5 sm:grid-cols-[100px_minmax(0,1fr)] sm:gap-6 sm:p-[26px]"
            )}
          >
            <p className="flex items-center gap-2 justify-self-start rounded-2xl bg-(--ix-panel) px-3.5 py-2.5 text-white sm:h-[100px] sm:w-full sm:flex-col sm:justify-center sm:gap-0 sm:p-0">
              <b className="text-[22px] leading-none font-extrabold sm:text-4xl">{notice.day}</b>
              <span className="text-[13px] text-(--ix-on-panel-muted) sm:mt-1">{notice.month}</span>
            </p>
            <div>
              {notice.isNew && (
                <span className="inline-block rounded-full bg-[#fff1c7] px-[9px] py-[3px] text-[11.5px] font-bold tracking-[0.06em] text-[#6b4a00] uppercase">
                  New
                </span>
              )}
              <h3 className="my-2 text-[22px] font-semibold text-(--ix-heading)">{notice.title}</h3>
              <p className="text-base leading-[1.7] text-(--ix-text)">{notice.text}</p>
              <div className="mt-3.5 flex flex-wrap items-center gap-x-6 gap-y-2">
                <a
                  href={notice.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(linkText, "inline-flex min-h-11 items-center gap-1.5")}
                >
                  Read the full notice
                  <ExternalLink aria-hidden className="size-4" />
                </a>
                <a
                  href={notice.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 text-(--ix-muted) hover:text-(--ix-heading) hover:underline"
                >
                  <Paperclip aria-hidden className="size-4" />
                  Attachment
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[15px] text-(--ix-subtle)">{iupcPage.noticesHint}</p>
    </>
  )
}

// ── F: Archive ──────────────────────────────────────────────────────────────

const podium = [
  "bg-[#fff1c7] text-[#0b1220] [&_small]:text-[#6b4a00]",
  "bg-[#eef0f4] text-[#0b1220] [&_small]:text-[#4f5a70]",
  "bg-[#fbe7da] text-[#0b1220] [&_small]:text-[#8a3a12]",
]

export function ArchivePanel() {
  const { page: iupcPage } = useIupc()
  return (
    <ol className="grid">
      {iupcPage.archive.map((edition) => (
        <li
          key={edition.year}
          className="relative grid gap-2.5 pb-5 sm:grid-cols-[110px_minmax(0,1fr)] sm:gap-6 sm:before:absolute sm:before:top-[46px] sm:before:bottom-0 sm:before:left-[54px] sm:before:w-0.5 sm:before:bg-(--ix-line) sm:last:before:hidden"
        >
          <span
            className={cn(
              "flex h-11 items-center justify-self-start rounded-xl px-3.5 font-(family-name:--font-code) text-base font-bold sm:justify-self-center",
              edition.current ? "bg-(--ix-amber) text-[#0b1220]" : "bg-(--ix-panel) text-white"
            )}
          >
            {edition.year}
          </span>
          <div
            className={cn(
              "rounded-[18px] border px-6 py-[22px]",
              edition.current ? "border-(--ix-warm-line) bg-(--ix-warm)" : "border-(--ix-line) bg-(--ix-card)"
            )}
          >
            <h3 className="text-[19px] leading-[1.35] font-semibold text-(--ix-heading)">{edition.title}</h3>
            <p className="mt-1 text-[14.5px] text-(--ix-subtle)">{edition.meta}</p>
            <ul className="mt-3.5 flex flex-wrap gap-2.5">
              {edition.places.map((place, i) => (
                <li
                  key={place.place}
                  className={cn(
                    "flex min-w-0 flex-[1_1_100%] flex-col rounded-xl px-3.5 py-2.5 text-[15px] font-semibold sm:min-w-[150px] sm:flex-none",
                    edition.current ? "bg-[#e3f6ec] text-[#0b1220] [&_small]:text-[#15803d]" : podium[i % podium.length]
                  )}
                >
                  <small className="text-[11.5px] font-bold tracking-[0.08em] uppercase">{place.place}</small>
                  {place.team}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[15px] text-(--ix-text)">{edition.note}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

// ── G: FAQ ──────────────────────────────────────────────────────────────────

export function FaqPanel() {
  const { page: iupcPage } = useIupc()
  return (
    <Accordion type="single" collapsible defaultValue="faq-0" className="max-w-[860px]">
      {iupcPage.faqs.map((faq, i) => (
        <AccordionItem key={faq.q} value={`faq-${i}`} className="border-b border-(--ix-line) not-last:border-b">
          <AccordionTrigger className="min-h-[62px] items-center py-3.5 text-[17px] font-semibold text-(--ix-heading) hover:no-underline">
            {faq.q}
          </AccordionTrigger>
          <AccordionContent className="pb-[18px] text-base leading-[1.65] text-(--ix-text)">{faq.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}

// ── H: Contact ──────────────────────────────────────────────────────────────

export function ContactPanel() {
  const { page: iupcPage, links: iupcLinks } = useIupc()
  const { contact } = iupcPage
  const items = [
    { icon: Mail, label: "Email", value: iupcLinks.email, href: `mailto:${iupcLinks.email}` },
    { icon: Phone, label: "Phone", value: iupcLinks.phone, href: `tel:${iupcLinks.phone}` },
    { icon: MapPin, label: "Venue", value: contact.venue },
    { icon: FacebookIcon, label: "Facebook", value: contact.facebook.label, href: contact.facebook.href },
  ]

  return (
    <ul className="grid gap-3.5 sm:grid-cols-2 3xl:grid-cols-4">
      {items.map(({ icon: Icon, ...item }) => {
        const body = (
          <>
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#fff1c7] text-[#6b4a00]">
              <Icon aria-hidden className="size-5" />
            </span>
            <span className="min-w-0">
              <small className="mb-0.5 block text-xs font-semibold tracking-[0.06em] text-(--ix-subtle) uppercase">
                {item.label}
              </small>
              {item.value}
            </span>
          </>
        )
        const box = cn(card, "flex h-full items-start gap-3.5 p-5 font-semibold wrap-anywhere text-(--ix-heading)")
        return (
          <li key={item.label}>
            {item.href ? (
              <a href={item.href} className={cn(box, "transition-colors hover:border-(--ix-solid)")}>
                {body}
              </a>
            ) : (
              <div className={box}>{body}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
