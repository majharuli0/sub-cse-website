import { CalendarDays, Trophy, Users, Wallet } from "lucide-react"

import { Container } from "@/components/layout/container"
import { PageBreadcrumbs, type Crumb } from "@/components/shared/page-breadcrumbs"
import { Reveal } from "@/components/shared/reveal"
import type { IupcContent } from "@/features/iupc/data/iupc"

import { Milestones, RegistrationClock, RegistrationStatus } from "./iupc-clock"

const keyIcons = { calendar: CalendarDays, wallet: Wallet, trophy: Trophy, users: Users }

/** Primary and secondary buttons of the IUPC page. */
export const iupcButton = {
  primary:
    "inline-flex h-[52px] items-center justify-center rounded-xl bg-(--ix-solid) px-6 font-semibold text-(--ix-on-solid) transition-colors hover:bg-(--ix-solid-hover)",
  secondary:
    "inline-flex h-[52px] items-center justify-center rounded-xl border-[1.5px] border-(--ix-solid) bg-(--ix-card) px-[22px] font-semibold text-(--ix-heading) transition-colors hover:bg-(--ix-chip)",
}

export function IupcHero({ titleId, crumbs, content }: { titleId: string; crumbs: Crumb[]; content: IupcContent }) {
  const { page: iupcPage, links: iupcLinks } = content
  const { hero } = iupcPage

  return (
    <section
      aria-labelledby={titleId}
      className="border-b border-(--ix-line) bg-(--ix-card) pt-6 pb-8 sm:pt-8 sm:pb-10"
    >
      <Container>
        <div className="mb-7">
          <PageBreadcrumbs crumbs={crumbs} />
        </div>

        <div className="grid items-stretch gap-12 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <div>
            <Reveal>
              <RegistrationStatus />
            </Reveal>
            <Reveal index={1}>
              <h1
                id={titleId}
                className="mt-[18px] mb-4 text-[46px] leading-none font-extrabold tracking-[-0.04em] text-(--ix-heading) sm:text-[64px] 3xl:text-[72px]"
              >
                {hero.title}{" "}
                <span className="relative z-0 inline-block after:absolute after:-inset-x-1 after:bottom-1 after:-z-10 after:h-3.5 after:rounded after:bg-(--ix-amber) sm:after:bottom-1.5 sm:after:h-[22px] dark:after:opacity-70">
                  {hero.year}
                </span>
              </h1>
            </Reveal>
            <Reveal index={2}>
              <p className="max-w-[600px] text-[17px] leading-[1.6] text-(--ix-text) sm:text-[19px]">{hero.lead}</p>
            </Reveal>

            <Reveal index={3}>
              <ul className="mt-7 grid gap-2 sm:grid-cols-2 sm:gap-3">
                {hero.keys.map((key) => {
                  const Icon = keyIcons[key.icon]
                  return (
                    <li
                      key={key.label}
                      className="flex items-center gap-3.5 rounded-[14px] border border-(--ix-line) bg-(--ix-bg) px-3.5 py-3 sm:px-4 sm:py-3.5"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-(--ix-line) bg-(--ix-card) text-(--ix-heading)">
                        <Icon aria-hidden className="size-5" />
                      </span>
                      <span>
                        <small className="block text-[12.5px] font-semibold tracking-[0.06em] text-(--ix-subtle) uppercase">
                          {key.label}
                        </small>
                        <b className="block text-lg leading-[1.25] font-bold text-(--ix-heading) sm:text-xl">
                          {key.value}
                        </b>
                        <span className="block text-[13.5px] text-(--ix-subtle)">{key.note}</span>
                      </span>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                {iupcPage.registration.open && (
                  <a href={iupcLinks.register} className={`${iupcButton.primary} flex-1 sm:flex-none`}>
                    Register as coach
                  </a>
                )}
                <a href={iupcLinks.login} className={`${iupcButton.secondary} flex-1 sm:flex-none`}>
                  Coach login
                </a>
                <a
                  href="#rules"
                  className="inline-flex min-h-11 items-center font-semibold text-(--ix-link) underline underline-offset-[5px]"
                >
                  Read the contest rules
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal index={1}>
            <RegistrationClock noticeHref="#notices" />
          </Reveal>
        </div>

        <Milestones />
      </Container>
    </section>
  )
}
