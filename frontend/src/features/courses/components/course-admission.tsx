import { Reveal } from "@/components/shared/reveal"
import { AnchorSection, SectionHeader } from "@/components/shared/section"
import type { Course } from "@/features/courses/types"
import { programCopy } from "@/features/courses/copy"
import { CmsRichText } from "@/components/shared/cms-rich-text"

const card = "h-full rounded-xl border border-line p-[22px]"
const cardTitle = "text-lg font-semibold text-heading"

export function CourseAdmission({
  id,
  admission,
  copy,
}: {
  id: string
  admission: NonNullable<Course["admission"]>
  copy?: Course["copy"]
}) {
  const { requirements, contact } = admission

  return (
    <AnchorSection id={id}>
      <SectionHeader title={admission.title} subtitle={admission.subtitle} />
      <ul className="grid gap-5 lg:grid-cols-3">
        {requirements.map((item, i) => (
          <Reveal as="li" key={item.title} index={i}>
            <div className={card}>
              <h3 className={cardTitle}>{item.title}</h3>
              <CmsRichText html={item.bodyHtml} fallback={item.body} className="mt-2 text-[15px] text-ink-2" />
            </div>
          </Reveal>
        ))}
        {contact && (
          <Reveal as="li" index={requirements.length}>
            <div className={`${card} bg-surface-2`}>
              <h3 className={cardTitle}>{contact.title}</h3>
              <p className="mt-2 text-[15px] text-ink-2">{contact.body}</p>
              {contact.links.map((link) => (
                <a key={link.href} href={link.href} className="mt-2 block font-semibold text-heading hover:underline">
                  {link.label}
                </a>
              ))}
            </div>
          </Reveal>
        )}
      </ul>
      {admission.fees && admission.fees.length > 0 && (
        <div className="mt-8">
          <h3 className={cardTitle}>{programCopy(copy).tuition_title}</h3>
          <dl className="mt-3 grid gap-4 sm:grid-cols-2">
            {admission.fees.map((fee) => (
              <div key={fee.title} className={card}>
                <dt className="text-sm text-ink-2">{fee.title}</dt>
                <dd className="mt-2 text-xl font-semibold text-heading">
                  {fee.amount.toLocaleString("en-BD")} {fee.currency}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </AnchorSection>
  )
}
