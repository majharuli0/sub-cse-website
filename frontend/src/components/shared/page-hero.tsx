import { Fragment } from "react"
import Image from "next/image"
import Link from "next/link"

import { Container } from "@/components/layout/container"
import { Eyebrow } from "@/components/shared/eyebrow"
import { ParallaxImage } from "@/components/shared/parallax"
import { Reveal } from "@/components/shared/reveal"
import { SmartLink } from "@/components/shared/smart-link"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/** A crumb without a path (e.g. a section with no page of its own) shows as plain text. */
export type Crumb = { name: string; path?: string }

type PageHeroProps = {
  /** id of the <h1>, which labels the hero section. */
  titleId: string
  crumbs: Crumb[]
  eyebrow: string
  title: string
  summary: string
  /** The first is the main (brand) button, the rest are outlined. */
  actions?: { label: string; href: string }[]
  image?: { src: string; alt: string; position?: string }
  /** Up to 5, shown as a strip under the hero. */
  facts?: { label: string; value: string }[]
  /** Extra content at the bottom of the hero (e.g. the gallery's albums). */
  children?: React.ReactNode
  className?: string
}

/** Breadcrumb, title, actions and photo, with the key facts strip underneath. Used by program and About pages. */
export function PageHero({
  titleId,
  crumbs,
  eyebrow,
  title,
  summary,
  actions = [],
  image,
  facts,
  children,
  className,
}: PageHeroProps) {
  return (
    <section aria-labelledby={titleId} className={cn("border-b border-line bg-surface pt-7 pb-11", className)}>
      <Container>
        <Breadcrumb>
          <BreadcrumbList className="gap-2 text-sm">
            {crumbs.map((crumb, i) => (
              <Fragment key={crumb.name}>
                {i > 0 && <BreadcrumbSeparator>/</BreadcrumbSeparator>}
                <BreadcrumbItem className="min-w-0">
                  {i === crumbs.length - 1 ? (
                    <BreadcrumbPage className="truncate font-medium text-heading">{crumb.name}</BreadcrumbPage>
                  ) : crumb.path ? (
                    <BreadcrumbLink asChild className="hover:text-heading hover:underline">
                      <Link href={crumb.path}>{crumb.name}</Link>
                    </BreadcrumbLink>
                  ) : (
                    crumb.name
                  )}
                </BreadcrumbItem>
              </Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>

        <div
          className={cn(
            "grid items-center gap-7 pt-7 lg:gap-14",
            image ? "pb-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]" : "pb-7"
          )}
        >
          <div>
            <Reveal>
              <Eyebrow>{eyebrow}</Eyebrow>
            </Reveal>
            <Reveal index={1}>
              <h1
                id={titleId}
                className="mt-4 mb-3.5 text-[30px] leading-[1.12] font-semibold tracking-[-0.02em] text-heading sm:text-[40px] xl:text-[46px]"
              >
                {title}
              </h1>
            </Reveal>
            <Reveal index={2}>
              <p className="max-w-[560px] text-base text-ink-2 sm:text-lg">{summary}</p>
            </Reveal>
            {actions.length > 0 && (
              <Reveal index={3} className="mt-[26px] flex flex-wrap gap-2.5">
                {actions.map((action, i) =>
                  i === 0 ? (
                    <Button key={action.label} asChild variant="brand" size="brand" className="flex-1 sm:flex-none">
                      <SmartLink href={action.href}>{action.label}</SmartLink>
                    </Button>
                  ) : (
                    <Button
                      key={action.label}
                      asChild
                      variant="outline"
                      size="brand"
                      className="flex-1 border-heading bg-card text-heading hover:bg-tint-primary hover:text-heading sm:flex-none dark:border-line-strong dark:bg-card"
                    >
                      <SmartLink href={action.href}>{action.label}</SmartLink>
                    </Button>
                  )
                )}
              </Reveal>
            )}
          </div>

          {image && (
            <Reveal variant="image" index={1} className="aspect-video overflow-hidden rounded-[14px] lg:aspect-[3/2]">
              <ParallaxImage strength={5}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 1241px) 520px, (min-width: 861px) 42vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: image.position }}
                />
              </ParallaxImage>
            </Reveal>
          )}
        </div>

        {facts && facts.length > 0 && (
          <Reveal index={2}>
            {/* 2 per row on phones (an odd last one spans the row), 3 from `sm`, all in one row from `xl`. */}
            <dl className="grid grid-cols-2 overflow-hidden rounded-xl border border-line bg-card shadow-soft sm:grid-cols-3 xl:auto-cols-fr xl:grid-flow-col xl:grid-cols-none">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className={cn(
                    "flex flex-col justify-center gap-[3px] px-4 py-3.5 sm:px-[22px] sm:py-[18px] xl:border-l xl:border-line xl:first:border-l-0",
                    facts.length % 2 === 1 && "last:col-span-full sm:last:col-span-1"
                  )}
                >
                  <dt className="text-[13px] text-muted-foreground">{fact.label}</dt>
                  <dd className="text-[17px] font-semibold break-words text-heading sm:text-[19px]">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}

        {children}
      </Container>
    </section>
  )
}
