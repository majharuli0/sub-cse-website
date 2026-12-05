import Image from "next/image"

import { ParallaxImage } from "@/components/shared/parallax"
import { Reveal } from "@/components/shared/reveal"
import { SmartLink } from "@/components/shared/smart-link"
import { programLevelLabel } from "@/features/home/data/programs"
import type { Program, ProgramLevel } from "@/features/home/types"

const levelColor: Record<ProgramLevel, string> = {
  ug: "text-[#2f6fd0] dark:text-[#7aa6ee]",
  pg: "text-[#e2622b] dark:text-[#f0956a]",
  short: "text-brand-ink",
}

/** A program's photo, level, title and length, linking to its page. Used on the home and admission pages. */
export function ProgramCard({ program, index = 0 }: { program: Program; index?: number }) {
  return (
    <SmartLink
      href={program.href}
      className="group grid h-full grid-cols-[110px_minmax(0,1fr)] overflow-hidden rounded-md border border-line bg-card transition-[box-shadow,translate] duration-300 ease-soft hover:-translate-y-1 hover:shadow-card sm:block"
    >
      <Reveal variant="image" index={index} className="relative min-h-[110px] overflow-hidden sm:h-[150px]">
        <ParallaxImage strength={6}>
          <Image
            src={program.image.src}
            alt=""
            fill
            sizes="(min-width: 1101px) 25vw, (min-width: 561px) 50vw, 110px"
            className="object-cover"
            style={{ objectPosition: program.image.position }}
          />
        </ParallaxImage>
      </Reveal>
      <span className="block px-3.5 py-3 sm:p-4">
        <span className={`flex items-center gap-1.5 text-[13px] font-semibold ${levelColor[program.level]}`}>
          <span aria-hidden className="size-[7px] rounded-full bg-current" />
          {program.levelLabel ?? programLevelLabel[program.level]}
        </span>
        <span className="my-1.5 block text-base leading-[1.3] font-semibold text-heading sm:text-lg">
          {program.title}
        </span>
        <span className="block text-sm text-muted-foreground">{program.meta}</span>
      </span>
    </SmartLink>
  )
}
