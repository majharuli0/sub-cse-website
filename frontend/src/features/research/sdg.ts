import type { SdgNumber } from "@/features/research/types"

export type Sdg = { n: SdgNumber; name: string; short: string; color: string; ink: string; icon: string }

// The 17 UN Sustainable Development Goals with their official colors.
const goals: [string, string, string][] = [
  ["No poverty", "No poverty", "#E5243B"],
  ["Zero hunger", "Zero hunger", "#DDA63A"],
  ["Good health and well-being", "Good health", "#4C9F38"],
  ["Quality education", "Quality education", "#C5192D"],
  ["Gender equality", "Gender equality", "#FF3A21"],
  ["Clean water and sanitation", "Clean water", "#26BDE2"],
  ["Affordable and clean energy", "Clean energy", "#FCC30B"],
  ["Decent work and economic growth", "Decent work", "#A21942"],
  ["Industry, innovation and infrastructure", "Industry and innovation", "#FD6925"],
  ["Reduced inequalities", "Reduced inequalities", "#DD1367"],
  ["Sustainable cities and communities", "Sustainable cities", "#FD9D24"],
  ["Responsible consumption and production", "Responsible consumption", "#BF8B2E"],
  ["Climate action", "Climate action", "#3F7E44"],
  ["Life below water", "Life below water", "#0A97D9"],
  ["Life on land", "Life on land", "#56C02B"],
  ["Peace, justice and strong institutions", "Peace and justice", "#00689D"],
  ["Partnerships for the goals", "Partnerships", "#19486A"],
]

/** White or dark text on a goal's color, whichever contrasts more. */
function inkOn(hex: string) {
  const n = parseInt(hex.slice(1), 16)
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  const light = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return 1.05 / (light + 0.05) >= (light + 0.05) / 0.066 ? "#FFFFFF" : "#1A2238"
}

// Official UN icons, downloaded from sdgs.un.org. The UN asks that they be used whole, title included.
const iconFor = (n: number) => `/images/sdg/sdg-${String(n).padStart(2, "0")}.jpg`

export const sdgs: Sdg[] = goals.map(([name, short, color], i) => ({
  n: i + 1,
  name,
  short,
  color,
  ink: inkOn(color),
  icon: iconFor(i + 1),
}))

export const sdgStyle = (goal: Sdg) => ({ backgroundColor: goal.color, color: goal.ink })

export const sdgInfoUrl = "https://sdgs.un.org/goals"
