export interface Chapter {
  id: string
  name: string
  about: string
  lessons: { name: string; minutes: number; kind: "Lesson" | "Exercise" | "Quiz" | "Talk" }[]
}

export const chapters: Chapter[] = [
  {
    id: "where",
    name: "Where am I?",
    about: "What a chart shows and what it leaves out.",
    lessons: [
      { name: "Reading a chart", minutes: 18, kind: "Lesson" },
      { name: "The compass and its two norths", minutes: 16, kind: "Lesson" },
      { name: "Latitude from one star", minutes: 22, kind: "Exercise" },
      { name: "Measuring a mile", minutes: 14, kind: "Exercise" },
    ],
  },
  {
    id: "coast",
    name: "Reading the coast",
    about: "Buoys, lights and the things on land that never move.",
    lessons: [
      { name: "Buoys and what they say", minutes: 20, kind: "Lesson" },
      { name: "Lights at night", minutes: 24, kind: "Lesson" },
      { name: "Marks you can trust", minutes: 16, kind: "Exercise" },
      { name: "Check what you know", minutes: 10, kind: "Quiz" },
    ],
  },
  {
    id: "fix",
    name: "Fixing your position",
    about: "The skill all the others stand on. Take your time here.",
    lessons: [
      { name: "Three bearings, one position", minutes: 26, kind: "Exercise" },
      { name: "Two marks in line", minutes: 14, kind: "Lesson" },
      { name: "When the marks are gone", minutes: 22, kind: "Lesson" },
      { name: "Practice: into Skerrow harbour", minutes: 28, kind: "Exercise" },
    ],
  },
  {
    id: "tide",
    name: "Tide",
    about: "Why the sea goes up and down, and how to use it.",
    lessons: [
      { name: "The moon pulls, the coast decides", minutes: 18, kind: "Lesson" },
      { name: "Reading a tide table", minutes: 20, kind: "Exercise" },
      { name: "Streams that push you", minutes: 26, kind: "Lesson" },
      { name: "Practice: leave at the right hour", minutes: 26, kind: "Exercise" },
    ],
  },
  {
    id: "passage",
    name: "Making a passage",
    about: "From one harbour to the next, also in the dark.",
    lessons: [
      { name: "Choosing a route", minutes: 20, kind: "Lesson" },
      { name: "Dead reckoning", minutes: 28, kind: "Exercise" },
      { name: "Fog and bad light", minutes: 22, kind: "Lesson" },
      { name: "Practice: one night at sea", minutes: 30, kind: "Exercise" },
    ],
  },
  {
    id: "yours",
    name: "Your own passage",
    about: "You plan it, Eamon reads it, you go.",
    lessons: [
      { name: "Write the plan", minutes: 24, kind: "Exercise" },
      { name: "Talk it through with Eamon", minutes: 30, kind: "Talk" },
      { name: "What to do when it goes wrong", minutes: 20, kind: "Lesson" },
      { name: "The last check", minutes: 16, kind: "Quiz" },
    ],
  },
]

/** Mondays. Fixed dates, so the server and the visitor write the same text. */
export const starts = [
  { id: "2027-02-01", name: "Monday, 1 February" },
  { id: "2027-03-01", name: "Monday, 1 March" },
  { id: "2027-04-05", name: "Monday, 5 April" },
]

const DAY = 86_400_000
const short = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" })
const long = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })

/** Spreads the chapters over the weeks, by their minutes. */
export function plan(start: string, hoursAWeek: number) {
  const first = Date.parse(`${start}T12:00:00Z`)
  const minutes = chapters.map((chapter) => chapter.lessons.reduce((sum, lesson) => sum + lesson.minutes, 0))
  const total = minutes.reduce((sum, value) => sum + value, 0)
  const weeks = total / 60 / hoursAWeek
  let before = 0
  const rows = chapters.map((chapter, i) => {
    const from = before / total
    before += minutes[i]
    const startDay = Math.floor(from * weeks * 7)
    return { chapter, minutes: minutes[i], from, part: minutes[i] / total, date: short.format(first + startDay * DAY) }
  })
  return { rows, total, weeks, end: long.format(first + (Math.ceil(weeks * 7) - 1) * DAY) }
}
