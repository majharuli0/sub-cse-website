import {
  Brain,
  BriefcaseBusiness,
  ChartColumn,
  Code,
  Cpu,
  Gamepad2,
  Glasses,
  Network,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"

import type { SpecializationIcon } from "@/features/courses/types"

/** Icon of a subject area: a program's specialization areas and the research areas. */
export const areaIcons: Record<SpecializationIcon, LucideIcon> = {
  ml: Brain,
  data: ChartColumn,
  security: ShieldCheck,
  software: Code,
  network: Network,
  iot: Cpu,
  games: Gamepad2,
  vr: Glasses,
  business: BriefcaseBusiness,
}
