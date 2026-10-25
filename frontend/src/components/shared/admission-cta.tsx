import { Container } from "@/components/layout/container"
import { Reveal } from "@/components/shared/reveal"
import { Button } from "@/components/ui/button"
import { admissionCta } from "@/config/site"
import { cn } from "@/lib/utils"

/** Dark admission band shown at the bottom of the home and program pages. */
export function AdmissionCta({ className }: { className?: string }) {
  return (
    <section aria-labelledby="admission-cta-heading" className={cn("bg-panel py-12 text-white", className)}>
      <Container>
        <Reveal className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 id="admission-cta-heading" className="text-[28px] leading-tight font-bold sm:text-[32px]">
              {admissionCta.title}
            </h2>
            <p className="mt-1 opacity-80">{admissionCta.subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {admissionCta.actions.map((action) => (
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
