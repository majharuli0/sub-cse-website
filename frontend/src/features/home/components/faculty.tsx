import { Section } from "@/components/shared/section"
import { peopleLinks } from "@/config/site"
import { PeopleCarousel } from "@/features/home/components/people-carousel"
import { homeFacultyIds } from "@/features/home/data/people"
import { FacultyCard } from "@/features/people/components/faculty-card"
import { facultyPage } from "@/features/people/data/faculty"

const members = homeFacultyIds.flatMap((id) => facultyPage.members.filter((member) => member.id === id))

export function Faculty() {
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
