import { today, type Milestone } from "./data"

const DAY = 86_400_000

export const time = (day: string) => Date.parse(`${day}T00:00:00Z`)

const short = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
})
const month = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" })

export const dayLabel = (day: string | number) =>
  short.format(typeof day === "number" ? day : time(day))

export const daysFromToday = (day: string) =>
  Math.round((time(day) - time(today)) / DAY)

export const isLate = (milestone: Milestone) =>
  !milestone.done && daysFromToday(milestone.day) < 0

export type ViewKey = "quarter" | "plan"

export const views: Record<ViewKey, { label: string; from: string; to: string }> = {
  quarter: { label: "Quarter", from: "2026-10-01", to: "2027-01-01" },
  plan: { label: "Whole plan", from: "2026-09-01", to: "2027-07-01" },
}

export type Scale = {
  /** Where a day sits, from 0 to 100. It can fall outside that range. */
  at: (day: string | number) => number
  ticks: { at: number; label: string }[]
}

export function makeScale(view: ViewKey): Scale {
  const from = time(views[view].from)
  const to = time(views[view].to)
  const at = (day: string | number) =>
    (((typeof day === "number" ? day : time(day)) - from) / (to - from)) * 100

  const ticks: Scale["ticks"] = []
  for (let day = from; day < to; day += DAY) {
    const date = new Date(day)
    if (view === "plan" && date.getUTCDate() === 1) {
      ticks.push({ at: at(day), label: month.format(day) })
    }
    if (view === "quarter" && date.getUTCDay() === 1) {
      ticks.push({ at: at(day), label: dayLabel(day) })
    }
  }
  return { at, ticks }
}
