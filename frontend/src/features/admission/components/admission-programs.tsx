import { Reveal } from "@/components/shared/reveal"
import { AnchorSection, SectionHeader } from "@/components/shared/section"
import { ProgramCard } from "@/features/home/components/program-card"
import type { Program } from "@/features/home/types"
import type { AdmissionPage } from "@/features/admission/types"

type ProgramsProps = { id: string; copy: AdmissionPage["programs"]; programs: Program[] }

/** The department's programs (the same cards as on the home page), so applicants can pick one first. */
export function AdmissionPrograms({ id, copy, programs }: ProgramsProps) {
  return (
    <AnchorSection id={id}>
      <SectionHeader title={copy.title} subtitle={copy.subtitle} />
      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {programs.map((program, i) => (
          <Reveal as="li" key={program.title} index={i}>
            <ProgramCard program={program} index={i} />
          </Reveal>
        ))}
      </ul>
    </AnchorSection>
  )
}
