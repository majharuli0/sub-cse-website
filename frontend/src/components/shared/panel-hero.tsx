import Image from "next/image"

import { Container } from "@/components/layout/container"
import { Kicker } from "@/components/shared/kicker"
import { PageBreadcrumbs, type Crumb } from "@/components/shared/page-breadcrumbs"
import { Reveal } from "@/components/shared/reveal"
import { cn } from "@/lib/utils"

type PanelHeroProps = {
  /** id of the <h1>, which labels the hero section. */
  titleId: string
  crumbs: Crumb[]
  eyebrow: string
  title: string
  summary: string
  /** Faded into the right side of the panel, behind the text. */
  image?: { src: string; position?: string }
  className?: string
  /** Shown under the summary, e.g. a search box or stats. */
  children?: React.ReactNode
}

/** Dark hero with a dot grid and a faded photo: breadcrumb, kicker, title and summary. Used by the People pages. */
export function PanelHero({ titleId, crumbs, eyebrow, title, summary, image, className, children }: PanelHeroProps) {
  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        "panel-hero relative isolate overflow-hidden pt-[22px] pb-10 text-white sm:pt-8 sm:pb-[60px]",
        className
      )}
    >
      {image && (
        <div
          aria-hidden
          className="absolute inset-y-0 right-0 -z-10 w-[70%] [mask-image:linear-gradient(90deg,transparent,black_70%)] opacity-20 mix-blend-luminosity lg:w-[52%] lg:opacity-[0.28]"
        >
          <Image
            src={image.src}
            alt=""
            fill
            sizes="(min-width: 861px) 52vw, 70vw"
            className="object-cover"
            style={{ objectPosition: image.position ?? "center 40%" }}
          />
        </div>
      )}

      <Container>
        <Reveal>
          <PageBreadcrumbs crumbs={crumbs} tone="panel" />
        </Reveal>
        <Reveal index={1}>
          <Kicker className="mt-7 mb-0 sm:mt-11">{eyebrow}</Kicker>
        </Reveal>
        <Reveal index={2}>
          <h1
            id={titleId}
            className="my-3.5 text-[34px] leading-[1.08] font-semibold tracking-[-0.02em] sm:text-[44px] lg:text-[56px]"
          >
            {title}
          </h1>
        </Reveal>
        <Reveal index={3}>
          <p className="max-w-[620px] text-base text-on-panel sm:text-[17px]">{summary}</p>
        </Reveal>
        {children}
      </Container>
    </section>
  )
}
