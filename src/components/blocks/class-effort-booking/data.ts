/** Effort from 0 to 10, one number for every five minutes of the class. */
export type Lesson = { id: string; name: string; with: string; day: "Today" | "Tomorrow"; time: string; effort: number[]; credits: number; left: number; waiting?: number }

/** Sample classes. Put your own in their place. */
export const lessons: Lesson[] = [
  { id: "stretch", name: "Slow stretch", with: "Oriane", day: "Today", time: "17:15", effort: [1, 1, 2, 2, 2, 3, 2, 2, 1], credits: 1, left: 6 },
  { id: "row", name: "Rowing in waves", with: "Emeka", day: "Today", time: "18:00", effort: [2, 4, 8, 4, 9, 4, 9, 5, 10, 3, 1], credits: 2, left: 2 },
  { id: "climb", name: "One long climb", with: "Hedda", day: "Today", time: "18:30", effort: [2, 3, 4, 5, 6, 7, 7, 8, 9, 9, 4, 2], credits: 2, left: 0, waiting: 3 },
  { id: "strong", name: "Heavy, slow, twice", with: "Otis", day: "Today", time: "19:15", effort: [2, 3, 7, 7, 3, 2, 7, 8, 3, 2], credits: 1, left: 4 },
  { id: "breathe", name: "Mostly lying down", with: "Signe", day: "Today", time: "20:30", effort: [1, 1, 1, 2, 1, 1, 0, 0], credits: 1, left: 9 },
  { id: "early", name: "Before work", with: "Emeka", day: "Tomorrow", time: "06:30", effort: [2, 4, 5, 6, 6, 5, 3], credits: 1, left: 5 },
  { id: "stairs", name: "Eleven floors", with: "Hedda", day: "Tomorrow", time: "12:10", effort: [3, 9, 3, 9, 3, 10, 2], credits: 1, left: 1 },
  { id: "dance", name: "Dance till you laugh", with: "Mirela", day: "Tomorrow", time: "18:00", effort: [2, 4, 5, 7, 5, 6, 8, 6, 7, 8, 4, 2], credits: 2, left: 3 },
  { id: "back", name: "Good for your back", with: "Oriane", day: "Tomorrow", time: "19:00", effort: [1, 2, 3, 4, 3, 4, 4, 3, 2, 1], credits: 1, left: 0, waiting: 1 },
]

export const moods = [
  { effort: 1.3, name: "Worn out" },
  { effort: 2.6, name: "A bit tired" },
  { effort: 4.2, name: "Fine" },
  { effort: 5.4, name: "Fresh" },
  { effort: 6.6, name: "Ready for anything" },
]

export const average = (lesson: Lesson) => lesson.effort.reduce((sum, value) => sum + value, 0) / lesson.effort.length
export const CREDITS = 6
