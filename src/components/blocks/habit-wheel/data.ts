export type Habit = { id: string; name: string; short: string; when: string; fill: string; days: string }

/** One mark for each day so far: 1 is done, 0 is not. Today is the 19th. */
export const habits: Habit[] = [
  { id: "scales", name: "Sing scales for ten minutes", short: "Scales", when: "Before breakfast", fill: "fill-chart-1", days: "1101111011110111110" },
  { id: "walk", name: "Walk to the rehearsal", short: "Walk", when: "Leave at 18:20", fill: "fill-chart-3", days: "1011110110110101111" },
  { id: "phone", name: "Phone out of the bedroom", short: "Phone", when: "At ten", fill: "fill-chart-2", days: "0111001111011110110" },
  { id: "score", name: "Learn one page by heart", short: "Page", when: "On the train", fill: "fill-chart-5", days: "1110111011111011011" },
]

export const today = 19
export const daysInMonth = 31
/** 1 December 2026 is a Tuesday. */
const names = ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday", "Monday"]
export const weekday = (day: number) => names[(day - 1) % 7]

export type Marks = Record<string, boolean[]>
export const firstMarks: Marks = Object.fromEntries(habits.map((habit) => [habit.id, Array.from({ length: daysInMonth }, (_, i) => habit.days[i] === "1")]))

/** The run that is still going. Today does not break it before the day is over. */
export function streak(marks: boolean[]) {
  let day = marks[today - 1] ? today : today - 1
  let run = 0
  while (day > 0 && marks[day - 1]) {
    run++
    day--
  }
  return run
}

export function best(marks: boolean[]) {
  let top = 0
  let run = 0
  for (const done of marks) {
    run = done ? run + 1 : 0
    top = Math.max(top, run)
  }
  return top
}
