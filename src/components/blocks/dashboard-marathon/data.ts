/** A training plan of sixteen weeks for an invented race. Put your own runs in their place. */
export type Kind = "easy" | "fast" | "long"
export type Run = { id: string; week: number; day: number; kind: Kind; name: string; plan: number; /** Kilometres you ran, or null when you did not. */ done: number | null; state: "done" | "missed" | "today" | "ahead" }

export const WEEKS = 16
export const NOW = { week: 10, day: 3 }
export const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
export const kinds: Record<Kind, { name: string; fill: string; stroke: string; bg: string }> = {
  easy: { name: "Easy", fill: "fill-chart-1", stroke: "stroke-chart-1", bg: "bg-chart-1" },
  fast: { name: "Fast", fill: "fill-chart-2", stroke: "stroke-chart-2", bg: "bg-chart-2" },
  long: { name: "Long", fill: "fill-chart-3", stroke: "stroke-chart-3", bg: "bg-chart-3" },
}

const long = [14, 16, 18, 14, 20, 22, 24, 18, 24, 26, 20, 29, 32, 24, 16, 42.2]
const fast = ["6 times 400 m", "Hills, 10 times", "5 times 1 km", "Light strides", "20 min steady", "6 times 1 km"]
const missed = new Set(["6-1", "6-2", "6-3", "6-6", "3-5"])

export const plan: Run[] = long.flatMap((far, week) => {
  const size = far > 40 ? 0.45 : 0.5 + far / 45
  const make = (day: number, kind: Kind, name: string, km: number): Run => {
    const id = `${week}-${day}`
    const past = week < NOW.week || (week === NOW.week && day < NOW.day)
    const state = missed.has(id) ? "missed" : past ? "done" : week === NOW.week && day === NOW.day ? "today" : "ahead"
    const plan = Math.round(km * 2) / 2
    // Real runs are a little shorter or longer than the plan.
    const done = state === "done" ? Math.round((plan + (((week * 7 + day * 5) % 9) - 4) * 0.2) * 10) / 10 : null
    return { id, week, day, kind, name, plan, done, state }
  }
  return [
    make(1, "fast", fast[week % fast.length], 9 * size),
    make(2, "easy", "Easy run", 8 * size),
    make(3, "fast", fast[(week + 2) % fast.length], 10 * size),
    ...(week === WEEKS - 1 ? [] : [make(5, "easy", "Easy, with a friend", 7 * size)]),
    make(6, "long", week === WEEKS - 1 ? "Harbour Marathon" : "Long run", far > 40 ? 42 : far),
  ]
})

export const goals = { "3:30": 12_600, "3:45": 13_500, "4:00": 14_400 } as const
export type GoalId = keyof typeof goals

/** The finish time each week points to, in seconds. The ill week shows as a bump. */
const pointsTo = [15_300, 15_120, 14_890, 14_800, 14_560, 14_370, 14_520, 14_310, 14_090, 13_930, 13_840]
/** What each kind of run usually brings, in seconds. */
export const worth: Record<Kind, number> = { easy: 6, fast: 22, long: 35 }

export function forecast(runs: Run[]) {
  const extra = runs.filter((run) => run.week >= NOW.week && run.id !== `${NOW.week}-1` && run.id !== `${NOW.week}-2` && run.state === "done").reduce((sum, run) => sum + worth[run.kind], 0)
  const ahead = runs.filter((run) => run.week >= NOW.week && run.state !== "done" && run.state !== "missed").reduce((sum, run) => sum + worth[run.kind], 0)
  const known = pointsTo.map((time, i) => (i === pointsTo.length - 1 ? time - extra : time))
  const today = known[known.length - 1]
  // Runs bring less the closer you get.
  return { known, today, race: Math.round(today - ahead * 0.62) }
}

export const clock = (seconds: number) => `${Math.floor(seconds / 3600)}:${String(Math.floor((seconds % 3600) / 60)).padStart(2, "0")}:${String(Math.round(seconds % 60)).padStart(2, "0")}`
export const pace = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.round(seconds % 60)).padStart(2, "0")}`

/** Seconds per kilometre that a goal asks for in each kind of run. */
export const target = (kind: Kind, goal: GoalId) => goals[goal] / 42.195 + { easy: 48, fast: -28, long: 22 }[kind]

/** Every kilometre of a run you did. */
export function splits(run: Run) {
  const start = 13_500 / 42.195 + { easy: 47, fast: -30, long: 16 }[run.kind] + (NOW.week - run.week) * 2.2
  return Array.from({ length: Math.max(1, Math.round(run.done ?? run.plan)) }, (_, i) => {
    const swing = Math.sin(i * 1.7 + run.week) * 5 + (run.kind === "fast" ? (i === 0 ? 48 : i % 2 ? -14 : 16) : i * 0.35)
    return Math.round(start + swing)
  })
}
