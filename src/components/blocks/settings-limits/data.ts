export type PlanId = "small" | "team" | "works"

export const plans: { id: PlanId; name: string; price: number }[] = [
  { id: "small", name: "Small", price: 12 },
  { id: "team", name: "Team", price: 39 },
  { id: "works", name: "Works", price: 99 },
]

/** The plan you pay for now. */
export const yours: PlanId = "team"

export type Limit = {
  id: string
  name: string
  unit: string
  used: number
  /** The ceiling of each plan, in the order above. Null is no limit. */
  ceilings: [number, number, number | null]
  /** What can make room, when a smaller plan is too tight. */
  cut?: { label: string; note: string; by: number }
}

export const limits: Limit[] = [
  {
    id: "projects",
    name: "Projects",
    unit: "",
    used: 8,
    ceilings: [3, 20, null],
    cut: {
      label: "Archive the 5 oldest projects",
      note: "They stay readable. The last one was opened in March.",
      by: 5,
    },
  },
  {
    id: "people",
    name: "People who edit",
    unit: "",
    used: 7,
    ceilings: [5, 15, 50],
    cut: {
      label: "Make Rafal and Hedda viewers",
      note: "Neither has changed anything since the summer.",
      by: 2,
    },
  },
  {
    id: "storage",
    name: "Photos and files",
    unit: " GB",
    used: 34,
    ceilings: [10, 100, 500],
    cut: {
      label: "Keep small copies of old photos",
      note: "Saves 27 GB. The full size goes to your own disk first.",
      by: 27,
    },
  },
  { id: "answers", name: "Answers a month", unit: "", used: 430, ceilings: [500, 5000, 25000] },
  {
    id: "languages",
    name: "Languages",
    unit: "",
    used: 2,
    ceilings: [1, 5, null],
    cut: {
      label: "Switch Portuguese off",
      note: "3 of the last 430 answers came in Portuguese.",
      by: 1,
    },
  },
]

export const place = (id: PlanId) => plans.findIndex((plan) => plan.id === id)

export const count = (value: number | null, unit = "") =>
  value === null ? "No limit" : `${value.toLocaleString("en-US")}${unit}`

/** How far along the track a number stands, from 0 to 1. Each plan takes a third. */
export function along(value: number, ceilings: Limit["ceilings"]) {
  const [small, team, works] = ceilings
  if (value <= small) return value / small / 3
  if (value <= team) return (1 + (value - small) / (team - small)) / 3
  return (2 + Math.min(1, (value - team) / ((works ?? team * 10) - team))) / 3
}

export const fits = (used: number, limit: Limit, plan: PlanId) => {
  const ceiling = limit.ceilings[place(plan)]
  return ceiling === null || used <= ceiling
}
