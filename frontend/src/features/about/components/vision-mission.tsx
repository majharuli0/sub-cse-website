import { Reveal } from "@/components/shared/reveal"
import { AnchorSection } from "@/components/shared/section"
import type { AboutPage } from "@/features/about/types"

const label = "block text-[13px] font-semibold tracking-[0.06em] text-highlight uppercase"

/** Dark panel: the vision on the left, the numbered mission points on the right. */
export function VisionMission({ id, mission: content }: { id: string; mission: NonNullable<AboutPage["mission"]> }) {
  const { vision, mission } = content

  return (
    <AnchorSection id={id} aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="sr-only">
        Vision and mission
      </h2>
      <Reveal className="grid items-start gap-9 rounded-2xl bg-panel px-5 py-7 text-white sm:rounded-[22px] sm:p-11 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] xl:gap-14 xl:p-14">
        <div>
          <h3 className={label}>{vision.label}</h3>
          <p className="mt-3.5 text-[21px] leading-[1.35] font-medium sm:text-[26px] xl:text-[30px]">
            {vision.before}
            <span className="text-highlight">{vision.highlight}</span>
            {vision.after}
          </p>
          <p className="mt-5 text-[15px] text-on-panel">{vision.note}</p>
        </div>

        <div>
          <h3 className={label}>{mission.label}</h3>
          <ol className="mt-3.5 grid gap-3.5 sm:grid-cols-2">
            {mission.items.map((item, i) => (
              <li key={item} className="rounded-[14px] border border-white/14 bg-white/6 p-[18px]">
                <span
                  aria-hidden
                  className="grid size-[30px] place-items-center rounded-lg bg-highlight text-sm font-bold text-panel"
                >
                  {i + 1}
                </span>
                <p className="mt-3 text-[15px] leading-[1.55] text-white/90">{item}</p>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </AnchorSection>
  )
}
