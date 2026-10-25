import { notFound } from "next/navigation"

import { AdmissionCta } from "@/components/shared/admission-cta"
import { JsonLd } from "@/components/shared/json-ld"
import { MoreLink } from "@/components/shared/more-link"
import type { Crumb } from "@/components/shared/page-breadcrumbs"
import { Section, SectionHeader } from "@/components/shared/section"
import { peopleLinks } from "@/config/site"
import { FacultyCard } from "@/features/people/components/faculty-card"
import { ProfileHero } from "@/features/people/components/profile-hero"
import {
  ContactGrid,
  EducationList,
  ExperienceList,
  ProfileSection,
  ProfileText,
  PublicationList,
  ResearchTags,
  type ContactRow,
} from "@/features/people/components/profile-sections"
import { ProfileTabs, ProfileTabsProvider } from "@/features/people/components/profile-tabs"
import { facultyPage, facultyProfileUrl } from "@/features/people/data/faculty"
import { facultyProfilePage, getFacultyProfile } from "@/features/people/data/faculty-profiles"
import type { FacultyProfile } from "@/features/people/types"
import { absoluteUrl, breadcrumbJsonLd, profileJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"

export const ensureStatic = "navigation"

const { address, placeholders: ph, more } = facultyProfilePage
const profilePath = (profile: FacultyProfile) => `${peopleLinks.faculty}/${profile.slug}`

/** The profile's tabs in order. A tab only appears when it has something to show. */
function profileTabs(profile: FacultyProfile) {
  const bio = profile.bio ?? ph?.bio?.replace("{name}", profile.name.replace(/,.*$/, ""))
  const experience = profile.experience ?? ph?.experience
  const education = profile.education ?? ph?.education
  const research = profile.research ?? ph?.research
  const publications = profile.publications ?? ph?.publications
  const publicationCount = profile.publications
    ? `${profile.publications.length} publications in journals and conference proceedings.`
    : (ph?.publicationCount ?? "")

  // A row shows the member's detail, else its placeholder, else nothing.
  const email = profile.email ?? ph?.email
  const rows: ContactRow[] = [
    { label: "Email", value: email ?? "", href: profile.email && `mailto:${profile.email}` },
    { label: "Office", value: profile.office ?? ph?.office ?? "" },
    { label: "Phone", value: profile.phone ?? ph?.phone ?? "" },
    { label: "Office hours", value: profile.officeHours ?? ph?.officeHours ?? "" },
    { label: "Address", value: address, wide: true },
  ]
  const contact = rows.filter((row) => row.value !== "")

  return [
    (bio || profile.position || experience) && {
      id: "about",
      label: "About",
      content: (
        <>
          {bio && (
            <ProfileSection title="Short bio">
              <ProfileText>{bio}</ProfileText>
            </ProfileSection>
          )}
          {profile.position && (
            <ProfileSection title="Current position">
              <ProfileText>{profile.position}</ProfileText>
            </ProfileSection>
          )}
          {experience && (
            <ProfileSection title="Experience">
              <ExperienceList items={experience} />
            </ProfileSection>
          )}
        </>
      ),
    },
    education && {
      id: "education",
      label: "Educational background",
      content: (
        <ProfileSection title="Educational background">
          <EducationList items={education} />
        </ProfileSection>
      ),
    },
    (research || profile.interests) && {
      id: "research",
      label: "Research",
      content: (
        <ProfileSection title="Research interests">
          {research && <ResearchTags items={research} />}
          {profile.interests && <ProfileText className={research && "mt-[18px]"}>{profile.interests}</ProfileText>}
        </ProfileSection>
      ),
    },
    publications && {
      id: "publications",
      label: "Publications",
      content: (
        <ProfileSection title="Publications">
          <PublicationList count={publicationCount} items={publications} />
        </ProfileSection>
      ),
    },
    {
      id: "contact",
      label: "Contact",
      content: (
        <ProfileSection title="Contact">
          <ContactGrid rows={contact} />
        </ProfileSection>
      ),
    },
  ].filter((tab) => !!tab)
}

/** Up to 4 others: the same role group first, then the rest, in list order. */
function moreFaculty(profile: FacultyProfile) {
  const others = facultyPage.members.filter((member) => member.id !== profile.id)
  return [
    ...others.filter((member) => member.group === profile.group),
    ...others.filter((member) => member.group !== profile.group),
  ].slice(0, 4)
}

export function generateStaticParams() {
  return facultyPage.members.map((member) => ({ slug: member.slug }))
}

export async function generateMetadata({ params }: PageProps<"/faculty/[slug]">) {
  const profile = getFacultyProfile((await params).slug)
  if (!profile) return buildMetadata({ title: "Faculty member not found", noIndex: true })

  return buildMetadata({
    title: profile.name,
    description: profile.bio ?? `${profile.role}, Department of Computer Science and Engineering. ${profile.tag}.`,
    path: profilePath(profile),
    image: profile.photo?.src,
  })
}

export default async function FacultyProfilePage({ params }: PageProps<"/faculty/[slug]">) {
  const profile = getFacultyProfile((await params).slug)
  if (!profile) notFound()

  const path = profilePath(profile)
  const tabs = profileTabs(profile)
  const group = facultyPage.groups.find((g) => g.key === profile.group)
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Faculty", path: peopleLinks.faculty },
    { name: profile.name, path },
  ]

  return (
    <>
      <JsonLd
        data={[
          profileJsonLd({
            path,
            name: profile.name,
            role: profile.role,
            url: absoluteUrl(path),
            image: profile.photo?.src,
            email: profile.email,
            sameAs: facultyProfileUrl(profile.id),
            knowsAbout: profile.research,
          }),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <ProfileTabsProvider tabs={tabs.map((tab) => tab.id)}>
        <ProfileHero
          titleId="profile-title"
          crumbs={crumbs}
          profile={profile}
          badge={group?.title ?? group?.label ?? ""}
          contactTab={tabs.some((tab) => tab.id === "contact") ? "contact" : undefined}
        />
        <ProfileTabs tabs={tabs} />
      </ProfileTabsProvider>

      <Section className="pt-14 sm:pt-20">
        <SectionHeader
          title={more.title}
          subtitle={more.subtitle}
          actions={<MoreLink href={peopleLinks.faculty}>{more.link}</MoreLink>}
        />
        <ul className="grid grid-cols-2 gap-x-3.5 gap-y-6 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-8 xl:grid-cols-4">
          {moreFaculty(profile).map((member) => (
            <li key={member.id} className="min-w-0">
              <FacultyCard member={member} layout="grid" />
            </li>
          ))}
        </ul>
      </Section>

      <AdmissionCta className="mt-16 sm:mt-24" copy={facultyPage.cta} />
    </>
  )
}
