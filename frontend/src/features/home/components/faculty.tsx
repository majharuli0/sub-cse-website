import { getCachedFaculty } from "@/api/cached"
import { Section } from "@/components/shared/section"
import { peopleLinks } from "@/config/site"
import { PeopleCarousel } from "@/features/home/components/people-carousel"
import { FacultyCard } from "@/features/people/components/person-card"

/** Every active faculty member, in the CMS's order. */
export async function Faculty() {
  const { members } = await getCachedFaculty()
  if (members.length === 0) return null

  return (
    <Section id="people">
      <PeopleCarousel
        title="Meet our faculty"
        subtitle="See who teaches what, and what they research."
        more={{ label: "All faculty", href: peopleLinks.faculty }}
        itemLabel="faculty member"
        autoplayMs={4000}
        slides={members.map((member) => (
          <FacultyCard key={member.id} member={member} layout="carousel" />
        ))}
      />
    </Section>
  )
}
