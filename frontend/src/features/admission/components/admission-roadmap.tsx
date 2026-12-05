"use client"

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ClipboardCheck,
  FileCheck2,
  Flag,
  MapPin,
  MousePointerClick,
  PenLine,
  UserCheck,
  type LucideIcon,
} from "lucide-react"
import { m, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react"

import { Reveal } from "@/components/shared/reveal"
import { AnchorSection, SectionHeader } from "@/components/shared/section"
import { SmartLink } from "@/components/shared/smart-link"
import { Button } from "@/components/ui/button"
import type { AdmissionPage, AdmissionStep, StepIcon } from "@/features/admission/types"
import { cn } from "@/lib/utils"

const icons: Record<StepIcon, LucideIcon> = {
  eligibility: UserCheck,
  documents: FileCheck2,
  apply: MousePointerClick,
  test: PenLine,
  enroll: ClipboardCheck,
}

// Layout: the road runs top to bottom and swings left and right between the stops. Phones: it winds down
// a 56px gutter on the left, cards beside it. From `lg`: it winds down a middle column, each stop on the
// side of its card, the cards alternating left and right (each row tucked a little under the last).
const row =
  "grid grid-cols-[56px_minmax(0,1fr)] gap-x-3 lg:grid-cols-[minmax(0,1fr)_200px_minmax(0,1fr)] lg:gap-x-8 xl:grid-cols-[minmax(0,1fr)_280px_minmax(0,1fr)]"
const stopX = [
  ["left-[16px]", "lg:left-[20%]"],
  ["left-[40px]", "lg:left-[80%]"],
]
const stopSize = "size-10 lg:size-12"

// The road's SVG strokes: shoulders, surface, dashed centre line and the trail the car leaves (wider from
// `xl`). The panel colour is almost the page background in dark mode, so the road is lighter there.
const stroke = "fill-none [stroke-linecap:round] [stroke-linejoin:round]"
const roadStyle = {
  shoulder: `${stroke} stroke-line-strong [stroke-width:34px] xl:[stroke-width:54px] dark:stroke-line`,
  surface: `${stroke} stroke-panel [stroke-width:28px] xl:[stroke-width:46px] dark:stroke-[color-mix(in_oklab,var(--line-strong)_85%,white)]`,
  dashes:
    "fill-none stroke-white/45 [stroke-dasharray:10_12] [stroke-width:2px] xl:[stroke-dasharray:14_16] xl:[stroke-width:3px]",
  trail: `${stroke} stroke-highlight [stroke-width:3px] xl:[stroke-width:4px]`,
}

type Point = { x: number; y: number }
type Road = { d: string; points: Point[]; width: number; height: number }

/**
 * A smooth road down through the stops. Each bend leaves and enters a stop heading straight down, which
 * gives even S-curves as it swings from one side to the other.
 */
function roadThrough(points: Point[], width: number, height: number): Road | null {
  if (points.length < 2) return null
  let d = `M ${points[0].x} ${points[0].y}`
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1]
    const b = points[i]
    const midY = (a.y + b.y) / 2
    d += ` C ${a.x} ${midY} ${b.x} ${midY} ${b.x} ${b.y}`
  }
  return { d, points, width, height }
}

/** How far along the path (0 to 1) each point lies, found by walking the path. */
function stopPositions(path: SVGPathElement, points: Point[]) {
  const total = path.getTotalLength()
  const best = points.map(() => ({ distance: Infinity, at: 0 }))
  for (let length = 0; length <= total; length += 3) {
    const p = path.getPointAtLength(length)
    points.forEach((point, i) => {
      const distance = Math.hypot(p.x - point.x, p.y - point.y)
      if (distance < best[i].distance) best[i] = { distance, at: length / total }
    })
  }
  best[0].at = 0
  best[best.length - 1].at = 1
  return best.map((b) => b.at)
}

type RoadmapProps = { id: string; roadmap: AdmissionPage["roadmap"]; applyUrl: string }

/**
 * The admission steps as stops along a winding road. As the visitor scrolls, a car drives the road
 * (smoothed by a spring), drawing a line behind it, and each stop lights up as the car reaches it.
 */
export function AdmissionRoadmap({ id, roadmap, applyUrl }: RoadmapProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const carRef = useRef<SVGGElement>(null)
  const stopsAt = useRef<number[]>([])
  const [road, setRoad] = useState<Road | null>(null)
  const [reached, setReached] = useState(1)

  const reduceMotion = useReducedMotion()
  // The car stays a little below the middle of the screen while it drives: it sets off when the road's top
  // is 60% down the screen and arrives when the road's end is 55% down.
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 60%", "end 55%"] })
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.5, restDelta: 0.0005 })
  const progress = reduceMotion ? scrollYProgress : smooth
  const trailOpacity = useTransform(progress, [0, 0.015], [0, 1])

  // Measure where the stops landed and draw the road through them; again whenever the layout changes.
  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return
    const measure = () => {
      const box = track.getBoundingClientRect()
      const points = [...track.querySelectorAll<HTMLElement>("[data-road-stop]")].map((stop) => {
        const r = stop.getBoundingClientRect()
        return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top }
      })
      setRoad(roadThrough(points, box.width, box.height))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    return () => observer.disconnect()
  }, [])

  const drive = useCallback((value: number) => {
    const path = pathRef.current
    const car = carRef.current
    if (!path || !car) return
    const total = path.getTotalLength()
    const at = Math.min(Math.max(value, 0), 1) * total
    const here = path.getPointAtLength(at)
    const ahead = path.getPointAtLength(Math.min(total, at + 2))
    const behind = path.getPointAtLength(Math.max(0, at - 2))
    const angle = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI
    car.setAttribute("transform", `translate(${here.x} ${here.y}) rotate(${angle})`)
    setReached(stopsAt.current.filter((stop) => value >= stop - 0.004).length || 1)
  }, [])

  // Once the road is drawn: find where its stops are, then park the car where the scroll says.
  useEffect(() => {
    const path = pathRef.current
    if (!road || !path) return
    stopsAt.current = stopPositions(path, road.points)
    drive(progress.get())
  }, [road, drive, progress])

  useMotionValueEvent(progress, "change", drive)

  const stops = roadmap.steps.length + 2
  const stopState = (stop: number) => (stop < reached ? (stop === reached - 1 ? "current" : "passed") : "ahead")

  return (
    <AnchorSection id={id}>
      <SectionHeader
        title={roadmap.title}
        subtitle={roadmap.subtitle}
        align="center"
        className="mb-10 sm:mb-14 [&_p]:mx-auto"
      />

      <div ref={trackRef} data-road-track className="relative mx-auto max-w-[1160px]">
        {road && (
          <svg
            aria-hidden
            width={road.width}
            height={road.height}
            viewBox={`0 0 ${road.width} ${road.height}`}
            className="pointer-events-none absolute inset-0 z-[1] overflow-visible"
          >
            <path d={road.d} className={roadStyle.shoulder} />
            <path ref={pathRef} d={road.d} className={roadStyle.surface} />
            <path d={road.d} className={roadStyle.dashes} />
            <m.path d={road.d} className={roadStyle.trail} style={{ pathLength: progress, opacity: trailOpacity }} />
          </svg>
        )}

        <div className={cn(row, "items-center pb-9 lg:pb-12")}>
          <div className="relative h-11 lg:col-start-2 lg:h-12">
            <Stop state={stopState(0)} className="top-1/2 left-[28px] lg:left-1/2">
              <MapPin className="size-5" />
            </Stop>
          </div>
          <p className="lg:col-start-3">
            <span className="inline-block rounded-full bg-tint-accent px-3.5 py-1.5 text-sm font-semibold text-brand-ink">
              {roadmap.start}
            </span>
          </p>
        </div>

        <ol>
          {roadmap.steps.map((step, i) => (
            <RoadStop
              key={step.title}
              step={step}
              index={i}
              total={roadmap.steps.length}
              state={stopState(i + 1)}
              applyUrl={applyUrl}
            />
          ))}
        </ol>

        <div className={cn(row, "items-center")}>
          <div className="relative h-11 lg:col-start-2 lg:h-12">
            <Stop state={stopState(stops - 1)} className="top-1/2 left-[28px] lg:left-1/2">
              <Flag className="size-5" />
            </Stop>
          </div>
          <p className="flex flex-col lg:col-start-3">
            <b className="text-xl font-semibold text-heading">{roadmap.finish.title}</b>
            <span className="text-[15px] text-muted-foreground">{roadmap.finish.body}</span>
          </p>
        </div>

        {road && (
          <svg
            aria-hidden
            width={road.width}
            height={road.height}
            viewBox={`0 0 ${road.width} ${road.height}`}
            className="pointer-events-none absolute inset-0 z-20 overflow-visible"
          >
            <g ref={carRef}>
              <g transform={road.width >= 800 ? "scale(1.1)" : "scale(0.85)"}>
                <Car />
              </g>
            </g>
          </svg>
        )}
      </div>
    </AnchorSection>
  )
}

type StopState = "ahead" | "current" | "passed"

/** A stop on the road; the road is drawn through its centre. */
function Stop({ state, className, children }: { state: StopState; className?: string; children: React.ReactNode }) {
  return (
    <span
      data-road-stop
      aria-hidden
      className={cn(
        "absolute z-10 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] font-bold ring-4 ring-background transition-[background-color,border-color,color,scale,box-shadow] duration-500 ease-soft",
        stopSize,
        state === "ahead" ? "border-line-strong bg-card text-heading" : "border-brand bg-brand text-brand-foreground",
        state === "current" && "scale-110 shadow-[0_0_0_10px_color-mix(in_oklab,var(--brand)_22%,transparent)]",
        className
      )}
    >
      {children}
    </span>
  )
}

type RoadStopProps = {
  step: AdmissionStep
  index: number
  total: number
  state: StopState
  applyUrl: string
}

function RoadStop({ step, index, total, state, applyUrl }: RoadStopProps) {
  const Icon = icons[step.icon]
  const left = index % 2 === 0
  const reached = state !== "ahead"

  return (
    <li className={cn(row, "pb-9 lg:pb-10", index > 0 && "lg:-mt-16")}>
      {/* The stop. From `lg`, a dashed line joins it to its card. */}
      <div className="relative col-start-1 row-start-1 lg:col-start-2">
        <span
          aria-hidden
          className={cn(
            "absolute top-7 hidden border-t-2 border-dashed transition-colors duration-500 lg:block",
            left ? "right-[80%] -left-8" : "-right-8 left-[80%]",
            reached ? "border-brand" : "border-line-strong"
          )}
        />
        <Stop state={state} className={cn("top-6 lg:top-7", stopX[index % 2])}>
          <span className="text-[15px] lg:text-lg">
            {reached ? <Check className="size-5" strokeWidth={3} /> : index + 1}
          </span>
        </Stop>
      </div>

      <Reveal
        index={1}
        className={cn("relative z-10 col-start-2 row-start-1", left ? "lg:col-start-1" : "lg:col-start-3")}
      >
        <article
          className={cn(
            "rounded-[14px] border bg-card p-5 transition-[border-color,box-shadow] duration-500 sm:p-6",
            reached ? "border-brand/45 shadow-card" : "border-line shadow-soft"
          )}
        >
          <div className="flex items-center gap-3">
            <span
              className={cn(
                "grid size-10 shrink-0 place-items-center rounded-xl transition-colors duration-500",
                reached ? "bg-brand text-brand-foreground" : "bg-tint-accent text-brand-ink"
              )}
            >
              <Icon aria-hidden className="size-5" />
            </span>
            <span className="text-[13px] font-semibold tracking-[0.06em] text-muted-foreground uppercase">
              Step {index + 1} of {total}
            </span>
          </div>
          <h3 className="mt-3.5 text-xl leading-[1.3] font-semibold text-heading">{step.title}</h3>
          <p className="mt-2 text-[15px] leading-[1.65] text-ink-2">{step.body}</p>

          {step.points && step.points.length > 0 && (
            <ul className="mt-3.5 space-y-2">
              {step.points.map((point) => (
                <li key={point} className="flex gap-2.5 text-[15px] text-ink-2">
                  <Check aria-hidden className="mt-[3px] size-4 shrink-0 text-brand-ink" strokeWidth={2.5} />
                  {point}
                </li>
              ))}
            </ul>
          )}
          {step.note && <p className="mt-3.5 text-sm text-muted-foreground">{step.note}</p>}

          {step.links && step.links.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              {step.links.map((link) =>
                link.href === "apply" ? (
                  <Button key={link.label} asChild variant="brand" size="brand">
                    <a href={applyUrl}>
                      {link.label}
                      <ArrowUpRight aria-hidden />
                    </a>
                  </Button>
                ) : (
                  <StepLink key={link.label} href={link.href} label={link.label} />
                )
              )}
            </div>
          )}
        </article>
      </Reveal>
    </li>
  )
}

/** A small car seen from above, facing right (rotated to follow the road). */
function Car() {
  return (
    <>
      <rect x={-15} y={-10} width={30} height={20} rx={7} className="fill-highlight stroke-panel" strokeWidth={2} />
      <rect x={3} y={-7} width={6.5} height={14} rx={2.5} className="fill-panel" opacity={0.85} />
      <rect x={-11} y={-6.5} width={4.5} height={13} rx={2} className="fill-panel" opacity={0.55} />
      <circle cx={13} cy={-6} r={1.6} className="fill-white" />
      <circle cx={13} cy={6} r={1.6} className="fill-white" />
    </>
  )
}

function StepLink({ href, label }: { href: string; label: string }) {
  const internal = href.startsWith("/") || href.startsWith("#")
  const Arrow = internal ? ArrowRight : ArrowUpRight
  return (
    <SmartLink
      href={href}
      className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-heading underline-offset-4 hover:text-brand-ink hover:underline"
    >
      {label}
      <Arrow aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
    </SmartLink>
  )
}
