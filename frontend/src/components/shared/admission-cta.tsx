import { Container } from "@/components/layout/container"
import { Reveal } from "@/components/shared/reveal"
import { Button } from "@/components/ui/button"
import { getCachedSiteSettings } from "@/api/cached"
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

/**
 * Dark admission band shown at the bottom of most pages. "Apply now" opens the admission page; the default
 * text, WhatsApp and the hotline come from Site settings, which can also hide the band everywhere.
 */
export async function AdmissionCta({ className, copy, primary, actions: own }: AdmissionCtaProps) {
  const { banner, whatsapp, hotline } = await getCachedSiteSettings()
  if (!banner.visible) return null
  const [first, second] = admissionCta.actions
  const text = copy ?? { title: banner.title, subtitle: banner.subtitle }
  const standard = [
    { label: first.label, href: first.href, variant: first.variant },
    ...(whatsapp ? [{ label: "WhatsApp", href: whatsapp.href, variant: second.variant }] : []),
    ...(hotline ? [{ label: `Call ${hotline.number}`, href: hotline.href, variant: second.variant }] : []),
  ]
  const actions = own
    ? own.map((action, i) => ({ ...action, variant: i === 0 ? first.variant : second.variant }))
    : [primary ? { ...standard[0], ...primary } : standard[0], ...standard.slice(1)]

  return (
    <section aria-labelledby="admission-cta-heading" className={cn("bg-panel py-12 text-white", className)}>
      <Container>
        <Reveal className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 id="admission-cta-heading" className="text-[28px] leading-tight font-bold sm:text-[32px]">
              {text.title}
            </h2>
            {text.subtitle && <p className="mt-1 opacity-80">{text.subtitle}</p>}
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
