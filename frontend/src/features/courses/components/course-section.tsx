import { Section } from "@/components/shared/section"
import { cn } from "@/lib/utils"

/** A page section that #anchor links land on just below the site header and section nav. */
export function CourseSection({ className, ...props }: React.ComponentProps<typeof Section> & { id: string }) {
  return <Section className={cn("scroll-mt-[calc(var(--header-h)+8px)]", className)} {...props} />
}
