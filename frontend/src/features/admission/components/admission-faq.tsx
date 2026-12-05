import { MessageCircle, Phone } from "lucide-react"

import { Reveal } from "@/components/shared/reveal"
import { AnchorSection, sectionTitle } from "@/components/shared/section"
import { SmartLink } from "@/components/shared/smart-link"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import type { SiteSettings } from "@/api/settings"
import type { AdmissionPage } from "@/features/admission/types"

type FaqProps = {
  id: string
  faq: AdmissionPage["faq"]
  /** The hotline and WhatsApp from Site settings, offered next to the questions. */
  contact: Pick<SiteSettings, "hotline" | "whatsapp">
}

/** Common admission questions, with the hotline and WhatsApp beside them. */
export function AdmissionFaq({ id, faq, contact }: FaqProps) {
  return (
    <AnchorSection id={id} aria-labelledby={`${id}-heading`}>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
        <Reveal>
          <h2 id={`${id}-heading`} className={sectionTitle}>
            {faq.title}
          </h2>
          <p className="mt-2 max-w-[420px] text-muted-foreground">{faq.subtitle}</p>

          {(contact.hotline || contact.whatsapp) && (
            <div className="mt-7 rounded-[14px] bg-panel p-5 text-white sm:p-6">
              <p className="text-lg font-semibold">Still not sure?</p>
              <p className="mt-1 text-[15px] text-on-panel">Talk to the admission office. We&apos;re happy to help.</p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {contact.hotline && (
                  <Button asChild variant="white" size="brand">
                    <a href={contact.hotline.href}>
                      <Phone aria-hidden />
                      Call {contact.hotline.number}
                    </a>
                  </Button>
                )}
                {contact.whatsapp && (
                  <Button asChild variant="outline-light" size="brand">
                    <a href={contact.whatsapp.href}>
                      <MessageCircle aria-hidden />
                      WhatsApp
                    </a>
                  </Button>
                )}
              </div>
            </div>
          )}
        </Reveal>

        <Reveal index={1}>
          <Accordion type="single" collapsible defaultValue="faq-0" className="border-t border-line">
            {faq.items.map((item, i) => (
              <AccordionItem key={item.question} value={`faq-${i}`} className="border-b border-line not-last:border-b">
                <AccordionTrigger className="min-h-[64px] items-center py-4 text-[17px] font-semibold text-heading hover:no-underline **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-brand-ink">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="max-w-[640px] pb-5 text-base leading-[1.65] text-ink-2">
                  <p>{item.answer}</p>
                  {item.links && item.links.length > 0 && (
                    <p className="flex flex-wrap gap-x-5 gap-y-1.5">
                      {item.links.map((link) => (
                        <SmartLink key={link.href} href={link.href} className="font-semibold text-heading">
                          {link.label}
                        </SmartLink>
                      ))}
                    </p>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </AnchorSection>
  )
}
