import { Container } from "@/components/layout/container"
import { Reveal } from "@/components/shared/reveal"
import { cn } from "@/lib/utils"

type ConfSectionProps = React.ComponentProps<"section"> & { id: string; band?: "paper" | "alt" | "navy" }

/** A full-width band of the page. #anchors land below the site header and the conference bar. */
export function ConfSection({ id, band = "paper", className, children, ...props }: ConfSectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-[calc(var(--header-h)+68px)] py-[60px] lg:py-24",
        band === "paper" && "bg-(--cf-paper)",
        band === "alt" && "bg-(--cf-alt)",
        band === "navy" && "bg-(--cf-navy) text-white",
        className
      )}
      {...props}
    >
      <Container>{children}</Container>
    </section>
  )
}

type HeaderProps = {
  eyebrow: string
  title: string
  subtitle?: string
  /** On a navy band. */
  light?: boolean
  actions?: React.ReactNode
  titleId?: string
}

export function ConfHeader({ eyebrow, title, subtitle, light, actions, titleId }: HeaderProps) {
  return (
    <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
      <div>
        <ConfEyebrow light={light}>{eyebrow}</ConfEyebrow>
        <ConfTitle id={titleId} light={light}>
          {title}
        </ConfTitle>
        {subtitle && (
          <p className={cn("mt-3 max-w-[640px] text-[17px]", light ? "text-(--cf-on-navy)" : "text-(--cf-muted)")}>
            {subtitle}
          </p>
        )}
      </div>
      {actions}
    </Reveal>
  )
}

export function ConfEyebrow({ light, children }: { light?: boolean; children: React.ReactNode }) {
  return (
    <p
      className={cn(
        "mb-2.5 font-(family-name:--font-code) text-[13px] font-bold tracking-widest uppercase",
        light ? "text-(--cf-sun)" : "text-(--cf-eyebrow)"
      )}
    >
      {children}
    </p>
  )
}

export function ConfTitle({ id, light, children }: { id?: string; light?: boolean; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className={cn(
        "font-(family-name:--font-grotesk) text-[30px] leading-[1.08] font-bold tracking-[-0.025em] sm:text-4xl lg:text-[44px]",
        light ? "text-white" : "text-(--cf-heading)"
      )}
    >
      {children}
    </h2>
  )
}

/** Pill-shaped dark button (inverts in the dark theme). */
export const solidButton =
  "inline-flex h-12 items-center gap-2 rounded-full bg-(--cf-solid) px-[22px] font-semibold text-(--cf-on-solid) transition-colors hover:bg-(--cf-solid-hover)"

/** "Opens 12 March" style tag. */
export function DateTag({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "inline-block rounded-full px-3 py-1.5 font-(family-name:--font-code) text-[13px] font-bold text-[#0e1838]",
        className
      )}
    >
      {children}
    </span>
  )
}
