/** Every line knows how much time a reader needs to have before it shows: 1 is ten seconds, 2 a minute, 3 all the time in the world. */
export type Level = 1 | 2 | 3
export type Line = { text: string; level: Level }
export type Job = { years: string; role: string; place: string; level: Level; lines: Line[] }

export const intro: Line[] = [
  { level: 1, text: "I run kitchens that open on time." },
  { level: 2, text: "Eleven openings in nine years, from a canteen for 900 people to a counter with six stools." },
  { level: 3, text: "I started as a dishwasher, and I still start every first day at the sink. You learn there what is wrong with a kitchen." },
]
export const jobs: Job[] = [
  {
    years: "2022 to now",
    role: "Head of openings",
    place: "Tallow & Pine, eight restaurants",
    level: 1,
    lines: [
      { level: 2, text: "Opened five places, all within four days of the date on the poster." },
      { level: 2, text: "Cut food waste from 11 to 4 percent with one whiteboard per kitchen." },
      { level: 3, text: "Wrote the opening book: 64 pages, one of them blank, for what I forgot." },
      { level: 3, text: "The one that was late was late because of me. I had trusted a drawing and not a tape measure." },
    ],
  },
  {
    years: "2018 to 2022",
    role: "Kitchen manager",
    place: "Harrow Hospital canteen",
    level: 1,
    lines: [
      { level: 2, text: "900 lunches a day, 41 people, and nobody left in the last two years." },
      { level: 3, text: "Moved the soup next to the door. The queue got nine minutes shorter." },
      { level: 3, text: "Learned to cook without salt and to argue without shouting." },
    ],
  },
  {
    years: "2015 to 2018",
    role: "Sous chef",
    place: "Osteria Lume",
    level: 2,
    lines: [
      { level: 2, text: "Ran the pass on 180 covers a night." },
      { level: 3, text: "Trained six cooks. Three run their own kitchens now and one runs a bookshop." },
    ],
  },
  { years: "2013 to 2015", role: "Dishwasher, then cook", place: "The Quiet Goose", level: 3, lines: [{ level: 3, text: "Eleven weeks at the sink. On a Friday the grill cook did not come, and I did." }] },
]
export const facts: { name: string; level: Level; lines: Line[] }[] = [
  { name: "Speaks", level: 1, lines: [{ level: 1, text: "English, Portuguese" }, { level: 3, text: "Kitchen Italian, which is mostly verbs" }] },
  { name: "Papers", level: 2, lines: [{ level: 2, text: "Food safety, level 4" }, { level: 2, text: "First aid, until 2028" }, { level: 3, text: "Forklift, do not ask" }] },
  { name: "Looking for", level: 1, lines: [{ level: 1, text: "One big opening, from April" }, { level: 2, text: "Lisbon, Porto or on a ship" }] },
  { name: "Outside the kitchen", level: 3, lines: [{ level: 3, text: "Two hens, one allotment, a slow marathon every autumn" }] },
]
export const lengths = [
  { level: 1, name: "10 seconds" },
  { level: 2, name: "1 minute" },
  { level: 3, name: "5 minutes" },
] as const

const count = (text: string) => text.split(/\s+/).length
export function wordsAt(level: Level) {
  const lines = (list: Line[]) => list.reduce((sum, line) => sum + (line.level <= level ? count(line.text) : 0), 0)
  return (
    lines(intro) +
    jobs.reduce((sum, job) => sum + (job.level <= level ? count(`${job.years} ${job.role} ${job.place}`) + lines(job.lines) : 0), 0) +
    facts.reduce((sum, fact) => sum + (fact.level <= level ? count(fact.name) + lines(fact.lines) : 0), 0)
  )
}
