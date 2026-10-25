import { Fragment } from "react"
import Link from "next/link"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { cn } from "@/lib/utils"

/** A crumb without a path (e.g. a section with no page of its own) shows as plain text. */
export type Crumb = { name: string; path?: string }

const tones = {
  light: { list: "", link: "hover:text-heading", page: "text-heading" },
  /** On a dark panel (the People pages' hero). */
  panel: { list: "text-on-panel", link: "hover:text-white", page: "text-white" },
}

/** Breadcrumb at the top of a page hero; the last crumb is the current page. */
export function PageBreadcrumbs({ crumbs, tone = "light" }: { crumbs: Crumb[]; tone?: keyof typeof tones }) {
  const colors = tones[tone]
  return (
    <Breadcrumb>
      <BreadcrumbList className={cn("gap-2 text-sm", colors.list)}>
        {crumbs.map((crumb, i) => (
          <Fragment key={crumb.name}>
            {i > 0 && <BreadcrumbSeparator>/</BreadcrumbSeparator>}
            <BreadcrumbItem className="min-w-0">
              {i === crumbs.length - 1 ? (
                <BreadcrumbPage className={cn("truncate font-medium", colors.page)}>{crumb.name}</BreadcrumbPage>
              ) : crumb.path ? (
                <BreadcrumbLink asChild className={cn("hover:underline", colors.link)}>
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
  )
}
