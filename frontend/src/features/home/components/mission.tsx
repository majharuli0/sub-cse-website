import Image from "next/image"
import { Globe, Lightbulb, Sparkles, type LucideIcon } from "lucide-react"

import { Container } from "@/components/layout/container"
import { Parallax, ParallaxLayer } from "@/components/shared/parallax"
import { Kicker } from "@/components/shared/kicker"
import { Reveal } from "@/components/shared/reveal"
import { SmartLink } from "@/components/shared/smart-link"
import type { AboutContent } from "@/api/department"
import { vision as visionLink } from "@/features/home/data/about"
import type { MissionIcon } from "@/features/home/types"

const icons: Record<MissionIcon, LucideIcon> = { idea: Lightbulb, spark: Sparkles, globe: Globe }

export function Mission({ about }: { about: AboutContent["home"] }) {
  const { vision, pillars } = about
  return (
    <section
      id="mission"
      aria-labelledby="mission-heading"
      className="relative isolate mt-16 scroll-mt-24 overflow-hidden bg-panel py-14 text-white sm:mt-24 sm:py-24"
    >
      <Parallax>
        <Image src="/images/campus.jpg" alt="" fill sizes="100vw" className="object-cover object-[center_40%]" />
      </Parallax>
      <div aria-hidden className="shade-panel absolute inset-0 -z-10" />

      <Container className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] xl:gap-[72px]">
        <ParallaxLayer speed={30}>
          <Reveal>
            <Kicker>Our vision</Kicker>
            <h2 id="mission-heading" className="sr-only">
              Vision and mission
            </h2>
            <blockquote className="mb-7 text-[25px] leading-[1.3] font-medium tracking-[-0.015em] lg:text-[32px] xl:text-[38px]">
              {vision.before}
              {vision.highlight && <span className="text-highlight">{vision.highlight}</span>}
              {vision.after}
            </blockquote>
            <SmartLink href={visionLink.link.href} className="underline underline-offset-4 hover:text-highlight">
              {visionLink.link.label}
            </SmartLink>
          </Reveal>
        </ParallaxLayer>

        <ParallaxLayer speed={90}>
          <Reveal>
            <Kicker>Our mission</Kicker>
          </Reveal>
          <ul className="space-y-3.5">
            {pillars.map(({ icon, title, description }, i) => {
              const Icon = icons[icon] ?? Lightbulb
              return (
                <Reveal
                  as="li"
                  key={title}
                  index={i}
                  className="flex gap-4 rounded-xl border border-white/18 bg-white/10 p-4 backdrop-blur-[2px] sm:px-[22px] sm:py-5"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-brand text-brand-foreground">
                    <Icon aria-hidden className="size-[22px]" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold sm:text-lg">{title}</h3>
                    <p className="mt-1 text-[15px] text-white/85">{description}</p>
                  </div>
                </Reveal>
              )
            })}
          </ul>
        </ParallaxLayer>
      </Container>
    </section>
  )
}
