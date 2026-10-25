import Image from "next/image"
import { Mail } from "lucide-react"

import { Container } from "@/components/layout/container"
import { Eyebrow } from "@/components/shared/eyebrow"
import { PageBreadcrumbs, type Crumb } from "@/components/shared/page-breadcrumbs"
import { Reveal } from "@/components/shared/reveal"
import { Button } from "@/components/ui/button"
import { ProfileTabButton } from "@/features/people/components/profile-tabs"
import type { FacultyProfile } from "@/features/people/types"

const outline =
  "border-heading bg-card text-heading hover:bg-tint-primary hover:text-heading dark:border-line-strong dark:bg-card"

type ProfileHeroProps = {
  titleId: string
  crumbs: Crumb[]
  profile: FacultyProfile
  /** The member's role group, shown above the name. */
  badge: string
  /** Tab opened by "Contact details" (left out when there is none). */
  contactTab?: string
}

/** Photo (or initials), name, role, research areas and contact buttons at the top of a profile. */
export function ProfileHero({ titleId, crumbs, profile, badge, contactTab }: ProfileHeroProps) {
  return (
    <section aria-labelledby={titleId} className="border-b border-line bg-surface pt-[18px] pb-8 sm:pt-7 sm:pb-12">
      <Container>
        <PageBreadcrumbs crumbs={crumbs} />

        <div className="mt-6 grid items-center gap-5 sm:mt-8 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-7 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
          <Reveal className="w-40 sm:w-full">
            <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-md bg-placeholder text-[44px] font-bold text-line-strong sm:text-[56px] lg:text-[72px]">
              {profile.photo ? (
                <Image
                  src={profile.photo.src}
                  alt={profile.photo.alt}
                  fill
                  priority
                  sizes="(min-width: 861px) 260px, (min-width: 561px) 200px, 160px"
                  className="object-cover"
                  style={{ objectPosition: profile.photo.position }}
                />
              ) : (
                <span aria-hidden>{profile.initials}</span>
              )}
            </div>
          </Reveal>

          <Reveal index={1} className="flex min-w-0 flex-col items-start gap-3">
            <Eyebrow>{badge}</Eyebrow>
            <h1
              id={titleId}
              className="text-[30px] leading-[1.12] font-semibold tracking-[-0.02em] break-words text-heading sm:text-[40px] xl:text-[46px]"
            >
              {profile.name}
            </h1>
            <p className="text-base text-ink-2 sm:text-[19px]">
              {profile.role}, Department of Computer Science and Engineering
            </p>
            {profile.research && profile.research.length > 0 && (
              <ul aria-label="Research areas" className="mt-1 flex flex-wrap gap-2">
                {profile.research.map((area) => (
                  <li
                    key={area}
                    className="rounded-full border border-line-strong bg-card px-3.5 py-1.5 text-sm font-medium text-heading"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            )}
            {(profile.email || contactTab) && (
              <div className="mt-2.5 flex w-full flex-wrap gap-2.5 sm:w-auto">
                {profile.email && (
                  <Button asChild variant="brand" size="brand" className="w-full sm:w-auto">
                    <a href={`mailto:${profile.email}`}>
                      <Mail aria-hidden className="size-[18px]" />
                      Email
                    </a>
                  </Button>
                )}
                {contactTab && (
                  <Button asChild variant="outline" size="brand" className={`w-full sm:w-auto ${outline}`}>
                    <ProfileTabButton tab={contactTab}>Contact details</ProfileTabButton>
                  </Button>
                )}
              </div>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
