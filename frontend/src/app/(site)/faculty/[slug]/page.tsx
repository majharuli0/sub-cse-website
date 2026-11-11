import { notFound } from "next/navigation"

import { getCachedFaculty, getCachedFacultyProfile } from "@/api/cached"

import { AdmissionCta } from "@/components/shared/admission-cta"
import { JsonLd } from "@/components/shared/json-ld"
import type { Crumb } from "@/components/shared/page-breadcrumbs"
import { peopleLinks } from "@/config/site"
import { ProfileHero } from "@/features/people/components/profile-hero"
import {
  ContactGrid,
  EducationList,
  ExperienceList,
  ProfileLinks,
  ProfileSection,
  ProfileText,
  PublicationList,
  ResearchTags,
  type ContactRow,
} from "@/features/people/components/profile-sections"
import { ProfileTabs, ProfileTabsProvider } from "@/features/people/components/profile-tabs"
import { facultyPage } from "@/features/people/data/faculty"
import { facultyProfilePage } from "@/features/people/data/faculty-profiles"
import type { FacultyProfile } from "@/features/people/types"
import { absoluteUrl, breadcrumbJsonLd, profileJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"

export const ensureStatic = "navigation"

const { address } = facultyProfilePage
const profilePath = (profile: FacultyProfile) => `${peopleLinks.faculty}/${profile.slug}`
/** Stands in for the faculty list while it's empty, which a build with Cache Components needs. */
const NO_FACULTY = "__no-faculty__"

/** The profile's tabs in order. A section only shows with content, and a tab only with a section. */
function profileTabs(profile: FacultyProfile) {
  const { bio, experience, education, research, publications } = profile
  const publicationCount = publications
    ? `${publications.length} publication${publications.length === 1 ? "" : "s"} in journals and conference proceedings.`
    : ""

  const rows: ContactRow[] = [
    { label: "Email", value: profile.email ?? "", href: profile.email && `mailto:${profile.email}` },
    { label: "Office", value: profile.office ?? "" },
    {
      label: "Phone",
      value: profile.phone ?? "",
      href: profile.phone && `tel:${profile.phone.replace(/[^\d+]/g, "")}`,
    },
    { label: "Office hours", value: profile.officeHours ?? "" },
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
        <>
          <ProfileSection title="Contact">
            <ContactGrid rows={contact} />
          </ProfileSection>
          {profile.links && (
            <ProfileSection title="Professional links">
              <ProfileLinks links={profile.links} />
            </ProfileSection>
          )}
        </>
      ),
    },
  ].filter((tab) => !!tab)
}

/** Members added later are rendered on their first visit, then cached like the rest. */
export async function generateStaticParams() {
  const { members } = await getCachedFaculty()
  return members.length > 0 ? members.map((member) => ({ slug: member.slug })) : [{ slug: NO_FACULTY }]
}

async function profileFor(slug: string) {
  return slug === NO_FACULTY ? null : getCachedFacultyProfile(slug)
}

export async function generateMetadata({ params }: PageProps<"/faculty/[slug]">) {
  const profile = await profileFor((await params).slug)
  if (!profile) return buildMetadata({ title: "Faculty member not found", noIndex: true })

  return buildMetadata({
    title: profile.name,
    description: profile.bio ?? `${profile.role}, Department of Computer Science and Engineering. ${profile.tag}.`,
    path: profilePath(profile),
    image: profile.photo?.src,
  })
}

export default async function FacultyProfilePage({ params }: PageProps<"/faculty/[slug]">) {
  const [profile, { groups }] = await Promise.all([profileFor((await params).slug), getCachedFaculty()])
  if (!profile) notFound()

  const path = profilePath(profile)
  const tabs = profileTabs(profile)
  const group = groups.find((g) => g.key === profile.group)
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
            sameAs: [
              ...new Set(
                [profile.profileUrl, ...(profile.links ?? []).map((link) => link.url)].filter(
                  (url): url is string => !!url
                )
              ),
            ],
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

      <AdmissionCta className="mt-16 sm:mt-24" copy={facultyPage.cta} />
    </>
  )
}
