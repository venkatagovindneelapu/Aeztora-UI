export type Tone = "ink" | "blue" | "green" | "amber" | "red" | "violet"

export const tones: { id: Tone; name: string; line: string }[] = [
  { id: "ink", name: "Grey", line: "bg-foreground/40" },
  { id: "blue", name: "Blue", line: "bg-chart-1" },
  { id: "green", name: "Green", line: "bg-chart-2" },
  { id: "amber", name: "Amber", line: "bg-chart-3" },
  { id: "red", name: "Red", line: "bg-chart-4" },
  { id: "violet", name: "Violet", line: "bg-chart-5" },
]

export const lineOf = (tone: Tone) => tones.find((item) => item.id === tone)?.line

export type Tag = {
  id: string
  name: string
  /** How many times it is used. */
  uses: number
  tone: Tone
  last: string
}

export const firstTags: Tag[] = [
  { id: "regular", name: "regular", uses: 412, tone: "blue", last: "Today" },
  { id: "window", name: "window table", uses: 186, tone: "green", last: "Today" },
  { id: "nuts", name: "nut allergy", uses: 94, tone: "red", last: "Yesterday" },
  { id: "birthday", name: "birthday", uses: 268, tone: "amber", last: "Today" },
  { id: "regulars", name: "Regulars", uses: 121, tone: "ink", last: "3 October" },
  { id: "highchair", name: "high chair", uses: 73, tone: "green", last: "Sunday" },
  { id: "wine", name: "wine club", uses: 157, tone: "violet", last: "Friday" },
  { id: "allergy-nuts", name: "allergy: nuts", uses: 38, tone: "ink", last: "12 June" },
  { id: "press", name: "press", uses: 11, tone: "ink", last: "9 November" },
  { id: "gluten", name: "no gluten", uses: 139, tone: "red", last: "Today" },
  { id: "dog", name: "brings a dog", uses: 52, tone: "green", last: "Saturday" },
  { id: "bday", name: "bday", uses: 27, tone: "ink", last: "2 May" },
  { id: "late", name: "often late", uses: 31, tone: "amber", last: "Wednesday" },
  { id: "corner", name: "quiet corner", uses: 88, tone: "green", last: "Yesterday" },
  { id: "anniversary", name: "anniversary", uses: 64, tone: "amber", last: "Friday" },
  { id: "cash", name: "pays cash", uses: 19, tone: "ink", last: "Tuesday" },
]

/** Tags that seem to say the same thing. The first one is the name to keep. */
export const alike: string[][] = [
  ["regular", "regulars"],
  ["nuts", "allergy-nuts"],
  ["birthday", "bday"],
]

/** The size of a word on the board, in rem. Area grows with use, so twice the use looks twice as big. */
export const sizeOf = (uses: number, most: number) => 0.8 + 4.2 * Math.sqrt(uses / most)
