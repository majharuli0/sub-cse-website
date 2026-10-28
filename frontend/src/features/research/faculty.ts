import { facultyPage } from "@/features/people/data/faculty"
import type { FacultyMember } from "@/features/people/types"
import type { ResearchArea } from "@/features/research/types"

/** An area's faculty members, in its order, from the faculty list. Ids no longer on the list are skipped. */
export function areaFaculty(area: ResearchArea): FacultyMember[] {
  return area.faculty.flatMap((id) => facultyPage.members.find((member) => member.id === id) ?? [])
}
