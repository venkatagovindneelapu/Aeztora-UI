export type Limit = "questions" | "files" | "images" | "voice"

export const limits: { id: Limit; name: string; unit: string; max: number; step: number; perMonth: number; short: string }[] = [
  { id: "questions", name: "Questions", unit: "a day", max: 120, step: 2, perMonth: 30, short: "questions" },
  { id: "files", name: "Files it reads", unit: "a month", max: 400, step: 5, perMonth: 1, short: "files" },
  { id: "images", name: "Images it draws", unit: "a month", max: 240, step: 5, perMonth: 1, short: "images" },
  { id: "voice", name: "Minutes of talking", unit: "a month", max: 600, step: 10, perMonth: 1, short: "minutes" },
]

export interface Plan {
  id: string
  name: string
  note: string
  /** Euros a month, paid monthly and paid for a year at once. */
  monthly: number
  yearly: number
  holds: Record<Limit, number>
  button: string
}

export const plans: Plan[] = [
  { id: "open", name: "Open", note: "No card, no end date", monthly: 0, yearly: 0, holds: { questions: 300, files: 10, images: 5, voice: 15 }, button: "Start for free" },
  { id: "daily", name: "Daily", note: "One person, every day", monthly: 18, yearly: 15, holds: { questions: 1800, files: 250, images: 120, voice: 300 }, button: "Choose Daily" },
  { id: "studio", name: "Studio", note: "Deep model and long files", monthly: 60, yearly: 50, holds: { questions: 6000, files: 1500, images: 600, voice: 1500 }, button: "Choose Studio" },
]

export const habits: { id: string; name: string; use: Record<Limit, number> }[] = [
  { id: "some", name: "Now and then", use: { questions: 6, files: 5, images: 5, voice: 10 } },
  { id: "daily", name: "Every day", use: { questions: 34, files: 90, images: 40, voice: 120 } },
  { id: "work", name: "All day at work", use: { questions: 90, files: 320, images: 60, voice: 240 } },
]
