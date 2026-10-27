import { Container } from "@/components/layout/container"
import { Eyebrow } from "@/components/shared/eyebrow"
import { Reveal } from "@/components/shared/reveal"
import { cn } from "@/lib/utils"

/** Style of a section's <h2>. */
export const sectionTitle = "text-[29px] leading-[1.15] font-semibold tracking-[-0.015em] text-heading sm:text-[34px]"

/** Standard page section: consistent top spacing + page container. */
export function Section({ className, children, ...props }: React.ComponentProps<"section">) {
  return (
    <section className={cn("scroll-mt-24 pt-16 sm:pt-24", className)} {...props}>
      <Container>{children}</Container>
    </section>
  )
}

/**
 * A page section that #anchor links land on just below the site header and section nav. Jumping
 * slides the header's utility bar away (44px, from `sm`), so it lands below the main nav, the
 * section nav (52px, 60px from `sm`) and an 8px gap.
 */
export function AnchorSection({ className, ...props }: React.ComponentProps<typeof Section> & { id: string }) {
  return (
    <Section
      className={cn("scroll-mt-[calc(var(--header-h)+60px)] sm:scroll-mt-[calc(var(--header-h)+24px)]", className)}
      {...props}
    />
  )
}

type SectionHeaderProps = {
  title: string
  subtitle?: string
  /** Small label above the title. */
  eyebrow?: string
  /** Links, carousel arrows or filter pills shown on the right (wraps below on small screens). */
  actions?: React.ReactNode
  /** Extra classes for the actions row (e.g. spread it full width on small screens). */
  actionsClassName?: string
  align?: "start" | "center"
  className?: string
}

export function SectionHeader({
  title,
  subtitle,
  eyebrow,
  actions,
  actionsClassName,
  align = "start",
  className,
}: SectionHeaderProps) {
  return (
    <Reveal
      className={cn(
        "mb-7 flex flex-wrap items-end justify-between gap-5",
        align === "center" && "justify-center text-center",
        className
      )}
    >
      <div className={cn(align === "center" && "w-full")}>
        {eyebrow && <Eyebrow className="mb-3">{eyebrow}</Eyebrow>}
        <h2 className={sectionTitle}>{title}</h2>
        {subtitle && <p className="mt-2 max-w-[620px] text-muted-foreground">{subtitle}</p>}
      </div>
      {actions && <div className={cn("flex flex-wrap items-center gap-3 sm:gap-5", actionsClassName)}>{actions}</div>}
    </Reveal>
  )
}
