export type Day = {
  day: number
  weekday: string
  date: string
  /** Opening and closing hour as numbers, so 13.5 is 13:30. Leave both out for a closed day. */
  from?: number
  to?: number
  /** Not the usual hours. */
  special?: boolean
  note: string
}

/** The hours the chart shows. */
export const first = 6
export const last = 20

const usual = "The usual hours."

export const days: Day[] = [
  { day: 21, weekday: "Mon", date: "Monday 21 December", from: 7, to: 18, note: usual },
  { day: 22, weekday: "Tue", date: "Tuesday 22 December", from: 7, to: 18, note: "The last day to order a stollen or a large rye." },
  { day: 23, weekday: "Wed", date: "Wednesday 23 December", from: 6, to: 20, special: true, note: "Two hours longer. After five it is quiet." },
  { day: 24, weekday: "Thu", date: "Thursday 24 December", from: 6, to: 13, special: true, note: "Orders are at the side door, so you do not have to queue." },
  { day: 25, weekday: "Fri", date: "Friday 25 December", special: true, note: "We are at home. So is the oven." },
  { day: 26, weekday: "Sat", date: "Saturday 26 December", special: true, note: "Still at home." },
  { day: 27, weekday: "Sun", date: "Sunday 27 December", from: 8, to: 12, special: true, note: "Rolls and coffee only, no cakes." },
  { day: 28, weekday: "Mon", date: "Monday 28 December", from: 7, to: 18, note: usual },
  { day: 29, weekday: "Tue", date: "Tuesday 29 December", from: 7, to: 18, note: usual },
  { day: 30, weekday: "Wed", date: "Wednesday 30 December", from: 7, to: 18, note: "The last day to order doughnuts for the 31st." },
  { day: 31, weekday: "Thu", date: "Thursday 31 December", from: 6, to: 14, special: true, note: "Doughnuts from six, until they are gone." },
  { day: 1, weekday: "Fri", date: "Friday 1 January", special: true, note: "Closed. Sleep well." },
  { day: 2, weekday: "Sat", date: "Saturday 2 January", from: 9, to: 14, special: true, note: "A late start for all of us." },
  { day: 3, weekday: "Sun", date: "Sunday 3 January", from: 8, to: 12, note: usual },
]

export const clock = (hour: number) => `${Math.floor(hour)}:${hour % 1 ? "30" : "00"}`
export const hoursOf = (day: Day) => (day.from === undefined || day.to === undefined ? "Closed" : `${clock(day.from)} to ${clock(day.to)}`)
