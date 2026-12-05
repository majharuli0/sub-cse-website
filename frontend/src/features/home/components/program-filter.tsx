"use client"

import { useState } from "react"
import { Search } from "lucide-react"

import { FilterPills } from "@/components/shared/filter-pills"
import { Reveal } from "@/components/shared/reveal"
import { ProgramCard } from "@/features/home/components/program-card"
import { programLevels } from "@/features/home/data/programs"
import type { Program, ProgramLevel } from "@/features/home/types"

/** Level filter + program cards (client: holds the selected level). */
export function ProgramFilter({ programs }: { programs: Program[] }) {
  const [level, setLevel] = useState<"all" | ProgramLevel>("all")
  const visible = programs.filter((program) => level === "all" || program.level === level)

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center gap-2.5">
        {/* Visual placeholder until program search exists (as in the design). */}
        <div className="flex h-[46px] min-w-0 basis-full items-center gap-2 rounded-sm border border-line px-3.5 text-subtle sm:flex-[1_1_280px] sm:basis-auto">
          <Search aria-hidden className="size-4" />
          Search for a program or course
        </div>
        <FilterPills options={programLevels} value={level} onChange={setLevel} label="Filter programs by level" />
      </div>

      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {visible.map((program, i) => (
          <Reveal as="li" key={program.title} index={i}>
            <ProgramCard program={program} index={i} />
          </Reveal>
        ))}
      </ul>
    </>
  )
}
