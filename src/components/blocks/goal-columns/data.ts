export type Goal = {
  id: string
  name: string
  now: number
  target: number
  /** What one press adds. */
  step: number
  unit?: "money"
  /** The days of the year the work is spread over. */
  from: number
  to: number
  note: string
}

export const today = 285

export const goals: Goal[] = [
  { id: "posters", name: "Posters printed", now: 1240, target: 1500, step: 20, from: 1, to: 365, note: "All year" },
  { id: "calendars", name: "Calendars sold", now: 640, target: 3000, step: 50, from: 244, to: 354, note: "September to December" },
  { id: "visitors", name: "Workshop guests", now: 412, target: 480, step: 8, from: 60, to: 335, note: "March to November" },
  { id: "loan", name: "Loan paid back", now: 18500, target: 24000, step: 500, unit: "money", from: 1, to: 365, note: "All year" },
  { id: "evenings", name: "Evenings off", now: 61, target: 104, step: 1, from: 1, to: 365, note: "Two a week" },
  { id: "type", name: "Type cases sorted", now: 48, target: 48, step: 1, from: 1, to: 181, note: "By the end of June" },
]

/** How much should be done on a day, from 0 to 1. */
export const due = (goal: Goal, day: number) => Math.min(1, Math.max(0, (day - goal.from + 1) / (goal.to - goal.from + 1)))

const whole = new Intl.NumberFormat("en-US")
export const amount = (goal: Goal, value: number) => `${goal.unit === "money" ? "£" : ""}${whole.format(Math.round(value))}`

const format = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", day: "numeric", month: "long" })
export const dateOf = (day: number) => format.format(new Date(Date.UTC(2026, 0, day)))

/** What is still to do each week until the goal ends. */
export function perWeek(goal: Goal, now: number, day: number) {
  const weeks = Math.max(1, (goal.to - day) / 7)
  return Math.max(0, goal.target - now) / weeks
}
