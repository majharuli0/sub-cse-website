import { Reveal } from "@/components/shared/reveal"
import { SectionHeader } from "@/components/shared/section"
import { CourseSection } from "@/features/courses/components/course-section"
import type { Course } from "@/features/courses/types"

const card = "h-full rounded-xl border border-line p-[22px]"
const cardTitle = "text-lg font-semibold text-heading"

export function CourseAdmission({ id, admission }: { id: string; admission: Course["admission"] }) {
  const { requirements, contact } = admission

  return (
    <CourseSection id={id}>
      <SectionHeader title="Admission requirements" subtitle={admission.subtitle} />
      <ul className="grid gap-5 lg:grid-cols-3">
        {requirements.map((item, i) => (
          <Reveal as="li" key={item.title} index={i}>
            <div className={card}>
              <h3 className={cardTitle}>{item.title}</h3>
              <p className="mt-2 text-[15px] text-ink-2">{item.body}</p>
            </div>
          </Reveal>
        ))}
        <Reveal as="li" index={requirements.length}>
          <div className={`${card} bg-surface-2`}>
            <h3 className={cardTitle}>Questions?</h3>
            <p className="mt-2 text-[15px] text-ink-2">{contact.note}</p>
            <a href={`mailto:${contact.email}`} className="mt-2 block font-semibold text-heading hover:underline">
              {contact.email}
            </a>
            <a href={contact.phone.href} className="mt-2 block font-semibold text-heading hover:underline">
              {contact.phone.label}
            </a>
          </div>
        </Reveal>
      </ul>
    </CourseSection>
  )
}
