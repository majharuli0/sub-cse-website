import { ArrowRight } from "lucide-react"

import { Container } from "@/components/layout/container"
import { PageBreadcrumbs, type Crumb } from "@/components/shared/page-breadcrumbs"
import { Reveal } from "@/components/shared/reveal"
import { conferencePage } from "@/features/conference/data/conference"

type Hero = typeof conferencePage.hero
type QuickLink = (typeof conferencePage.quickLinks)[number]

/** Tiles of the hero art: shape, color and how far through the turn each one starts. */
const tiles = [
  ["q1", "coral", 0],
  ["circle", "sun", -1],
  ["square", "mint", -2],
  ["q2", "violet", -3],
  ["half", "sky", -4],
  ["q3", "sun", -5],
  ["ring", "white", -6],
  ["circle", "coral", -1.5],
  ["square", "violet", -2.5],
  ["q4", "mint", -3.5],
  ["half", "coral", -4.5],
  ["q1", "sky", -5.5],
  ["q2", "sun", -0.5],
  ["ring", "coral", -6.5],
  ["circle", "violet", -7],
  ["q3", "mint", -2.2],
] as const

const tileColor = {
  coral: "text-(--cf-coral)",
  sun: "text-(--cf-sun)",
  mint: "text-(--cf-mint)",
  violet: "text-(--cf-violet)",
  sky: "text-(--cf-sky)",
  white: "text-white",
}

const tileShape = {
  q1: "[&>i]:rounded-tl-full",
  q2: "[&>i]:rounded-tr-full",
  q3: "[&>i]:rounded-br-full",
  q4: "[&>i]:rounded-bl-full",
  circle: "[&>i]:rounded-full",
  half: "[&>i]:top-1/4 [&>i]:rounded-t-full",
  square: "[&>i]:inset-[14%] [&>i]:rounded-lg",
  ring: "[&>i]:inset-[12%] [&>i]:rounded-full [&>i]:border-8 [&>i]:border-current [&>i]:bg-transparent!",
}

export function ConferenceHero({
  titleId,
  crumbs,
  hero,
  quickLinks,
}: {
  titleId: string
  crumbs: Crumb[]
  hero: Hero
  quickLinks: QuickLink[]
}) {
  return (
    <section
      id="overview"
      aria-labelledby={titleId}
      className="relative scroll-mt-[calc(var(--header-h)+68px)] overflow-hidden bg-(--cf-navy) pt-9 text-white sm:pt-14"
    >
      {/* Dot grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.07)_1.2px,transparent_1.3px)] bg-size-[26px_26px]"
      />

      <Container className="relative grid items-center gap-9 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
        <div>
          <div className="mb-7">
            <PageBreadcrumbs crumbs={crumbs} tone="panel" />
          </div>
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-[#2bc6a8]/45 bg-[#1fa88f]/16 py-[7px] pr-3.5 pl-3 text-sm font-semibold text-[#7fe6cf]">
              <span aria-hidden className="live-dot text-[#2bc6a8]" />
              {hero.status}
            </p>
          </Reveal>
          <Reveal index={1}>
            <p className="mt-[22px] font-(family-name:--font-code) text-sm font-medium tracking-[0.04em] text-(--cf-sun)">
              {hero.kicker}
            </p>
            <h1
              id={titleId}
              className="mt-3.5 mb-5 font-(family-name:--font-grotesk) text-[46px] leading-none font-bold tracking-[-0.035em] sm:text-[64px] 3xl:text-[76px]"
            >
              {hero.title}{" "}
              <span className="ml-1 inline-block -rotate-2 rounded-[14px] bg-(--cf-sun) px-3.5 pb-1 text-[#0e1838]">
                {hero.year}
              </span>
            </h1>
          </Reveal>
          <Reveal index={2}>
            <p className="max-w-[600px] text-[17px] leading-[1.6] text-(--cf-on-navy) sm:text-[19px]">{hero.lead}</p>
          </Reveal>

          <Reveal index={3}>
            <dl className="mt-8 grid overflow-hidden rounded-[14px] border border-white/14 sm:grid-cols-3">
              {hero.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="border-b border-white/14 px-[18px] py-3.5 last:border-0 sm:border-r sm:border-b-0"
                >
                  <dt className="font-(family-name:--font-code) text-xs tracking-[0.08em] text-(--cf-on-navy-muted) uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-base leading-[1.35] font-semibold">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-[30px] flex flex-wrap items-center gap-x-3.5 gap-y-3">
              <a
                href={hero.actions.primary.href}
                className="inline-flex h-[50px] items-center rounded-full bg-(--cf-coral) px-[26px] font-semibold transition-colors hover:bg-(--cf-coral-hover)"
              >
                {hero.actions.primary.label}
              </a>
              <a
                href={hero.actions.secondary.href}
                className="inline-flex h-[50px] items-center rounded-full border-[1.5px] border-white/50 px-6 font-semibold transition-colors hover:bg-white/8"
              >
                {hero.actions.secondary.label}
              </a>
              <a
                href={hero.actions.link.href}
                className="inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-[5px]"
              >
                {hero.actions.link.label}
                <ArrowRight aria-hidden className="size-4" />
              </a>
            </div>

            <p className="mt-[26px] flex flex-wrap gap-x-7 gap-y-2 text-sm text-(--cf-on-navy-muted)">
              {hero.organizers.map((org) => (
                <span key={org.label}>
                  {org.label} <b className="font-semibold text-white">{org.value}</b>
                </span>
              ))}
            </p>
          </Reveal>
        </div>

        {/* Art: a 4 × 4 grid of shapes that each turn a quarter at a time. */}
        <div
          aria-hidden
          className="grid aspect-square w-full max-w-[220px] grid-cols-4 gap-2 sm:max-w-[300px] sm:gap-2.5 lg:max-w-[440px] lg:gap-3.5 lg:justify-self-end"
        >
          {tiles.map(([shape, color, delay], i) => (
            <span
              key={i}
              data-shape={shape}
              className={`conf-tile relative block rounded-md ${tileColor[color]} ${tileShape[shape]}`}
              style={{ "--d": `${delay}s` } as React.CSSProperties}
            >
              <i />
            </span>
          ))}
        </div>
      </Container>

      <Container>
        <nav
          aria-label="Author quick links"
          className="relative mt-14 grid items-center gap-3 rounded-t-2xl bg-(--cf-navy-2) px-6 pt-5 pb-[22px] lg:grid-cols-[150px_minmax(0,1fr)] lg:gap-5"
        >
          <p className="font-(family-name:--font-code) text-xs leading-[1.4] tracking-[0.1em] text-(--cf-sun) uppercase">
            Author quick links
          </p>
          <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 3xl:grid-cols-6">
            {quickLinks.map((link) => (
              <li key={link.title}>
                <a
                  href={link.href}
                  className="flex h-full flex-col gap-0.5 rounded-[10px] bg-white/6 px-3.5 py-3 transition-colors hover:bg-white/14"
                >
                  <b className="text-[15px] font-semibold text-white">{link.title}</b>
                  <span className="text-[13px] text-(--cf-on-navy-muted)">{link.meta}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <div aria-hidden className="grid h-2 grid-cols-5">
        <i className="bg-(--cf-coral)" />
        <i className="bg-(--cf-sun)" />
        <i className="bg-(--cf-mint)" />
        <i className="bg-(--cf-violet)" />
        <i className="bg-(--cf-sky)" />
      </div>
    </section>
  )
}
