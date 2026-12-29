export type PeriodKey = "week" | "month" | "quarter"

type Pair = { now: number[]; before: number[] }

type Period = {
  label: string
  title: string
  now: string
  before: string
  /** What one group of bars stands for. */
  unit: string
  slots: string[]
  orders: Pair
  revenue: Pair
  returning: Pair
  returns: Pair
}

export const periods: Record<PeriodKey, Period> = {
  week: {
    label: "Week",
    title: "This week against last week",
    now: "This week",
    before: "Last week",
    unit: "by day",
    slots: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    orders: {
      now: [142, 151, 138, 167, 214, 286, 233],
      before: [131, 128, 144, 149, 188, 271, 219],
    },
    revenue: {
      now: [5310, 5790, 5120, 6480, 8730, 11940, 9410],
      before: [5020, 4880, 5560, 5710, 7490, 11080, 8760],
    },
    returning: {
      now: [61, 58, 63, 71, 84, 97, 88],
      before: [59, 55, 60, 62, 71, 92, 83],
    },
    returns: {
      now: [9, 12, 8, 7, 11, 6, 10],
      before: [10, 9, 13, 11, 12, 9, 14],
    },
  },
  month: {
    label: "Month",
    title: "This month against last month",
    now: "October",
    before: "September",
    unit: "by week",
    slots: ["Week 1", "Week 2", "Week 3", "Week 4"],
    orders: {
      now: [1088, 1142, 1230, 1331],
      before: [1121, 1097, 1156, 1184],
    },
    revenue: {
      now: [41200, 43650, 47310, 52780],
      before: [44100, 42900, 45820, 46740],
    },
    returning: {
      now: [402, 431, 477, 522],
      before: [418, 409, 436, 441],
    },
    returns: {
      now: [71, 68, 75, 63],
      before: [66, 64, 61, 70],
    },
  },
  quarter: {
    label: "Quarter",
    title: "This quarter against last quarter",
    now: "Jul to Sep",
    before: "Apr to Jun",
    unit: "by month",
    slots: ["Month 1", "Month 2", "Month 3"],
    orders: {
      now: [4310, 4122, 4558],
      before: [5240, 5015, 4460],
    },
    revenue: {
      now: [163400, 158900, 179560],
      before: [201300, 194100, 170880],
    },
    returning: {
      now: [1690, 1655, 1704],
      before: [1712, 1688, 1631],
    },
    returns: {
      now: [288, 251, 261],
      before: [344, 331, 290],
    },
  },
}

const whole = new Intl.NumberFormat("en-US")
const count = (value: number) => whole.format(Math.round(value))
const money = (value: number) => `$${count(value)}`

export type Row = {
  id: string
  label: string
  better: "up" | "down"
  format: (value: number) => string
  /** Things you can count, so "fewer" reads better than "less". */
  counted: boolean
  now: number
  before: number
  points: { slot: string; now: number; before: number }[]
}

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0)

export function buildRows(key: PeriodKey): Row[] {
  const period = periods[key]
  const added = (
    id: "orders" | "revenue" | "returning" | "returns",
    label: string,
    better: Row["better"],
    format: Row["format"]
  ): Row => ({
    id,
    label,
    better,
    format,
    counted: id !== "revenue",
    now: sum(period[id].now),
    before: sum(period[id].before),
    points: period.slots.map((slot, i) => ({
      slot,
      now: period[id].now[i],
      before: period[id].before[i],
    })),
  })

  const orders = added("orders", "Orders", "up", count)
  const revenue = added("revenue", "Revenue", "up", money)

  /** An average has to be worked out from the totals, never by averaging averages. */
  const average: Row = {
    id: "average",
    label: "Average order",
    better: "up",
    format: (value) => `$${value.toFixed(2)}`,
    counted: false,
    now: revenue.now / orders.now,
    before: revenue.before / orders.before,
    points: orders.points.map((point, i) => ({
      slot: point.slot,
      now: revenue.points[i].now / point.now,
      before: revenue.points[i].before / point.before,
    })),
  }

  return [
    revenue,
    orders,
    average,
    added("returning", "Returning customers", "up", count),
    added("returns", "Items sent back", "down", count),
  ]
}
