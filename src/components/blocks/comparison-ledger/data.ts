export type Line = {
  id: string
  label: string
  note: string
  /** Counted per working day. The page multiplies it. */
  before: number
  after: number
}

export const lines: Line[] = [
  {
    id: "calls",
    label: "Calls asking if the car is ready",
    note: "Owners now get a text when the ramp comes down.",
    before: 46,
    after: 7,
  },
  {
    id: "quotes",
    label: "Quotes still waiting at closing time",
    note: "The mechanic prices the job next to the car.",
    before: 12,
    after: 2,
  },
  {
    id: "desk",
    label: "Hours at the desk after six",
    note: "Invoices write themselves from the job card.",
    before: 2.5,
    after: 0.5,
  },
  {
    id: "missed",
    label: "Cars that never turned up",
    note: "A reminder goes out the evening before.",
    before: 4,
    after: 1,
  },
  {
    id: "parts",
    label: "Parts ordered twice",
    note: "One shelf list, seen by all three garages.",
    before: 3,
    after: 0.2,
  },
]

export type Period = { id: string; name: string; days: number; sum: string }

export const periods: Period[] = [
  { id: "day", name: "A day", days: 1, sum: "Every evening the owner is home two hours earlier." },
  { id: "week", name: "A week", days: 5, sum: "Ten hours of desk work gone. That is the whole of Friday." },
  { id: "year", name: "A year", days: 250, sum: "Five hundred hours back. That is twelve and a half working weeks." },
]
