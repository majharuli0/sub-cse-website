import { Fragment } from "react"
import Image from "next/image"
import Link from "next/link"

import { Container } from "@/components/layout/container"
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
import type { Course } from "@/features/courses/types"

export const courseBreadcrumbs = (course: Course) => [
  { name: "Home", path: "/" },
  { name: "Academics", path: "/#programs" },
  { name: course.shortTitle, path: `/courses/${course.slug}` },
]

/** Breadcrumb, title, actions and photo, with the key facts strip underneath. */
export function CourseHero({ course }: { course: Course }) {
  const crumbs = courseBreadcrumbs(course)

  return (
    <section aria-labelledby="course-title" className="border-b border-line bg-surface pt-7 pb-11">
      <Container>
        <Breadcrumb>
          <BreadcrumbList className="gap-2 text-sm">
            {crumbs.map((crumb, i) => (
              <Fragment key={crumb.path}>
                {i > 0 && <BreadcrumbSeparator>/</BreadcrumbSeparator>}
                <BreadcrumbItem>
                  {i < crumbs.length - 1 ? (
                    <BreadcrumbLink asChild className="hover:text-heading hover:underline">
                      <Link href={crumb.path}>{crumb.name}</Link>
                    </BreadcrumbLink>
                  ) : (
                    <BreadcrumbPage className="font-medium text-heading">{crumb.name}</BreadcrumbPage>
                  )}
                </BreadcrumbItem>
              </Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>

        <div className="grid items-center gap-7 pt-7 pb-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
          <div>
            <Reveal>
              <span className="inline-block rounded-full bg-tint-accent px-3 py-1 text-[13px] font-semibold text-brand-ink">
                {course.level}
              </span>
            </Reveal>
            <Reveal index={1}>
              <h1
                id="course-title"
                className="mt-4 mb-3.5 text-[30px] leading-[1.12] font-semibold tracking-[-0.02em] text-heading sm:text-[40px] xl:text-[46px]"
              >
                {course.title}
              </h1>
            </Reveal>
            <Reveal index={2}>
              <p className="max-w-[560px] text-base text-ink-2 sm:text-lg">{course.summary}</p>
            </Reveal>
            <Reveal index={3} className="mt-[26px] flex flex-wrap gap-2.5">
              <Button asChild variant="brand" size="brand" className="flex-1 sm:flex-none">
                <SmartLink href={course.apply.href}>{course.apply.label}</SmartLink>
              </Button>
              {course.secondaryAction && (
                <Button
                  asChild
                  variant="outline"
                  size="brand"
                  className="flex-1 border-heading bg-card text-heading hover:bg-tint-primary hover:text-heading sm:flex-none dark:border-line-strong dark:bg-card"
                >
                  <SmartLink href={course.secondaryAction.href}>{course.secondaryAction.label}</SmartLink>
                </Button>
              )}
            </Reveal>
          </div>

          <Reveal variant="image" index={1} className="aspect-video overflow-hidden rounded-[14px] lg:aspect-[3/2]">
            <ParallaxImage strength={5}>
              <Image
                src={course.image.src}
                alt={course.image.alt}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1241px) 520px, (min-width: 861px) 42vw, 100vw"
                className="object-cover"
                style={{ objectPosition: course.image.position }}
              />
            </ParallaxImage>
          </Reveal>
        </div>

        <Reveal index={2}>
          <dl className="grid grid-cols-2 overflow-hidden rounded-xl border border-line bg-card shadow-soft sm:grid-cols-3 xl:grid-cols-5">
            {course.facts.map((fact) => (
              <div
                key={fact.label}
                className="flex flex-col justify-center gap-[3px] px-4 py-3.5 last:col-span-full sm:px-[22px] sm:py-[18px] sm:last:col-span-1 xl:border-l xl:border-line xl:first:border-l-0"
              >
                <dt className="text-[13px] text-muted-foreground">{fact.label}</dt>
                <dd className="text-[17px] font-semibold text-heading sm:text-[19px]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  )
}
