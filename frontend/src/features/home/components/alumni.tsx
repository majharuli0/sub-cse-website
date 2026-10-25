import { Container } from "@/components/layout/container"
import { peopleLinks } from "@/config/site"
import { PeopleCarousel } from "@/features/home/components/people-carousel"
import { homeAlumniIds } from "@/features/home/data/people"
import { AlumniCard } from "@/features/people/components/alumni-card"
import { alumniPage } from "@/features/people/data/alumni"

const alumni = homeAlumniIds.flatMap((id) => alumniPage.alumni.filter((person) => person.id === id))

export function Alumni() {
  return (
    <section id="life" className="scroll-mt-24 bg-surface pt-[72px] pb-20 sm:pt-28 sm:pb-[120px]">
      <Container>
        <PeopleCarousel
          title="Our alumni"
          subtitle="From the 2nd batch to today, our graduates work in Bangladesh, the USA, the UK, Japan and Singapore."
          more={{ label: "See all alumni", href: peopleLinks.alumni }}
          itemLabel="alumni"
          autoplayMs={4600}
          slides={alumni.map((person, i) => (
            <AlumniCard key={person.id} person={person} index={i} layout="carousel" />
          ))}
        />
      </Container>
    </section>
  )
}
