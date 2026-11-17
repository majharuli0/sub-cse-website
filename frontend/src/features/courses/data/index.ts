import { bscCse } from "@/features/courses/data/bsc-cse"
import { bscDataScience } from "@/features/courses/data/bsc-data-science"
import { certificateDataAnalysis } from "@/features/courses/data/certificate-data-analysis"
import { mscDataScience } from "@/features/courses/data/msc-data-science"
import type { Course } from "@/features/courses/types"

// CSE uses the API; these remain fallback content and the other programs' demo pages.
export const courses: Course[] = [bscCse, bscDataScience, mscDataScience, certificateDataAnalysis]

export const getCourse = (slug: string) => courses.find((course) => course.slug === slug)
