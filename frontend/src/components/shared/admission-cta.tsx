import { Container } from "@/components/layout/container"
import { Reveal } from "@/components/shared/reveal"
import { Button } from "@/components/ui/button"
import { admissionCta } from "@/config/site"
import { cn } from "@/lib/utils"

type AdmissionCtaProps = {
  className?: string
  /** Replace the title and subtitle, e.g. for a short course. */
  copy?: { title: string; subtitle: string }
  /** Replace the first action ("Apply now"), e.g. with a program's own link. */
  primary?: { label: string; href: string }
  /** Replace all the actions (the first is the main button), e.g. on the Staff and Alumni pages. */
  actions?: { label: string; href: string }[]
}

/** Dark admission band shown at the bottom of the home, program and People pages. */
export function AdmissionCta({ className, copy = admissionCta, primary, actions: own }: AdmissionCtaProps) {
  const [first, ...rest] = admissionCta.actions
  const actions = own
    ? own.map((action, i) => ({ ...action, variant: i === 0 ? first.variant : rest[0].variant }))
    : [primary ? { ...first, ...primary } : first, ...rest]

  return (
    <section aria-labelledby="admission-cta-heading" className={cn("bg-panel py-12 text-white", className)}>
      <Container>
        <Reveal className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 id="admission-cta-heading" className="text-[28px] leading-tight font-bold sm:text-[32px]">
              {copy.title}
            </h2>
            <p className="mt-1 opacity-80">{copy.subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {actions.map((action) => (
              <Button key={action.label} asChild variant={action.variant} size="brand">
                <a href={action.href}>{action.label}</a>
              </Button>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
