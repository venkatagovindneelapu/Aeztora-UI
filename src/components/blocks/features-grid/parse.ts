export type Parsed = {
  title: string
  /** 0 is Monday. */
  day: number | null
  /** Minutes after midnight. */
  start: number | null
  /** Minutes. An hour unless the text says otherwise. */
  length: number
  place: string | null
}

export type Booking = { title: string; day: number; start: number; length: number }

export const days = ["Mon 16", "Tue 17", "Wed 18", "Thu 19", "Fri 20", "Sat 21", "Sun 22"]
export const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

export const week: Booking[] = [
  ...[0, 1, 2, 3, 4].map((day) => ({ title: "Standup", day, start: 9 * 60 + 30, length: 15 })),
  { title: "Budget call", day: 1, start: 10 * 60, length: 60 },
  { title: "Lunch run", day: 2, start: 12 * 60, length: 45 },
  { title: "Design review", day: 4, start: 13 * 60, length: 60 },
]

export const samples = [
  "Lunch with Imre fri 12:30 for 45m at Kanteen",
  "Dentist tue 9am 30m",
  "Call Oksana thu at 3",
  "Sauna sat 7pm 2h",
]

export const clock = (minutes: number) =>
  `${String(Math.floor(minutes / 60) % 24).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`

export const span = (minutes: number) =>
  minutes % 60 === 0 ? `${minutes / 60} h` : minutes > 60 ? `${Math.floor(minutes / 60)} h ${minutes % 60} min` : `${minutes} min`

/** Reads a line such as "Lunch with Imre fri 12:30 for 45m at Kanteen". What is left over is the title. */
export function parse(text: string): Parsed {
  const found: Parsed = { title: "", day: null, start: null, length: 60, place: null }

  const rest = ` ${text} `
    // A place comes last and starts with a letter: "at Kanteen", "in the lake house".
    .replace(/\s(?:at|in)\s+([a-z][^0-9]*?)\s*$/i, (_, place: string) => {
      found.place = place.trim()
      return " "
    })
    .replace(/\s(?:for\s+)?(\d+(?:\.\d+)?)\s*(m|min|mins|minutes|h|hr|hrs|hour|hours)(?=\s)/i, (_, amount: string, unit: string) => {
      found.length = Math.round(Number(amount) * (unit[0].toLowerCase() === "h" ? 60 : 1))
      return " "
    })
    .replace(/\s(?:on\s+)?(mon|tue|wed|thu|fri|sat|sun)[a-z]*(?=\s)/i, (_, day: string) => {
      found.day = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"].indexOf(day.toLowerCase())
      return " "
    })
    .replace(/\s(?:at\s+)?(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?(?=\s)/i, (all: string, hours: string, minutes?: string, half?: string) => {
      let hour = Number(hours)
      if (hour > 23 || Number(minutes ?? 0) > 59) return all
      if (half) hour = (hour % 12) + (half.toLowerCase() === "pm" ? 12 : 0)
      // "at 3" is in the afternoon. Nobody plans a call for three at night.
      else if (!minutes && hour < 8) hour += 12
      found.start = hour * 60 + Number(minutes ?? 0)
      return " "
    })

  found.title = rest.replace(/\s+/g, " ").trim()
  return found
}

export const overlap = (a: Booking, b: Booking) =>
  a.day === b.day && a.start < b.start + b.length && b.start < a.start + a.length
