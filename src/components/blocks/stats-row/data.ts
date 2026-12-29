const DAY = 86_400_000
const TODAY = Date.UTC(2026, 10, 12)
const DAYS = 180

export type RangeKey = "7" | "30" | "90"

export const ranges: { value: RangeKey; label: string }[] = [
  { value: "7", label: "7 days" },
  { value: "30", label: "30 days" },
  { value: "90", label: "90 days" },
]

export type Metric = {
  id: string
  label: string
  /** How a range of days becomes one number. */
  total: "sum" | "average"
  /** Which direction is good news. */
  better: "up" | "down"
  format: (value: number) => string
  daily: number[]
}

export type Point = { date: string; now: number; before: number }

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
})

export const dayLabel = (daysAgo: number) =>
  dateFormat.format(TODAY - daysAgo * DAY)

/** Repeatable sample numbers, so the server and the browser draw the same line. */
function sample(
  seed: number,
  from: number,
  to: number,
  { noise = 0.08, weekend = 1, round = 1 } = {}
) {
  let state = seed
  const random = () => {
    state = (state * 48271) % 2147483647
    return state / 2147483647
  }
  return Array.from({ length: DAYS }, (_, i) => {
    const day = new Date(TODAY - (DAYS - 1 - i) * DAY).getUTCDay()
    const trend = from + ((to - from) * i) / (DAYS - 1)
    const quiet = day === 0 || day === 6 ? weekend : 1
    const value = trend * quiet * (1 + (random() - 0.5) * 2 * noise)
    return Math.round(value / round) * round
  })
}

const whole = new Intl.NumberFormat("en-US")

const duration = (minutes: number) => {
  const total = Math.round(minutes)
  const hours = Math.floor(total / 60)
  return hours ? `${hours}h ${total % 60}m` : `${total}m`
}

export const metrics: Metric[] = [
  {
    id: "revenue",
    label: "Revenue",
    total: "sum",
    better: "up",
    format: (value) => `$${whole.format(value)}`,
    daily: sample(11, 1180, 1690, { noise: 0.05, weekend: 0.92 }),
  },
  {
    id: "subscribers",
    label: "New subscribers",
    total: "sum",
    better: "up",
    format: (value) => whole.format(value),
    daily: sample(29, 78, 97, { noise: 0.14, weekend: 1.12 }),
  },
  {
    id: "churn",
    label: "Cancelled",
    total: "average",
    better: "down",
    format: (value) => `${value.toFixed(2)}%`,
    daily: sample(47, 2.6, 1.8, { noise: 0.09, round: 0.01 }),
  },
  {
    id: "reply",
    label: "First reply",
    total: "average",
    better: "down",
    format: duration,
    daily: sample(83, 176, 204, { noise: 0.12, weekend: 1.18 }),
  },
]

/** Days per point. A small trend reads best with about a dozen points. */
const step: Record<RangeKey, number> = { "7": 1, "30": 3, "90": 9 }

export function summarise(metric: Metric, range: RangeKey) {
  const length = Number(range)
  const now = metric.daily.slice(-length)
  const before = metric.daily.slice(-length * 2, -length)
  const total = (values: number[]) => {
    const sum = values.reduce((a, b) => a + b, 0)
    return metric.total === "sum" ? sum : sum / values.length
  }
  const current = total(now)
  const change = (current / total(before) - 1) * 100

  const size = step[range]
  const points: Point[] = Array.from({ length: length / size }, (_, i) => {
    const start = i * size
    const end = start + size
    const first = dayLabel(length - 1 - start)
    return {
      date: size > 1 ? `${first} to ${dayLabel(length - end)}` : first,
      now: total(now.slice(start, end)),
      before: total(before.slice(start, end)),
    }
  })
  return { current, change, points }
}
