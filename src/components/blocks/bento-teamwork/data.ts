export const people = {
  ada: { name: "Ada Okafor", initials: "AO", color: "var(--chart-1)" },
  ines: { name: "Ines Moreau", initials: "IM", color: "var(--chart-4)" },
  tobias: { name: "Tobias Falk", initials: "TF", color: "var(--chart-3)" },
  priya: { name: "Priya Nair", initials: "PN", color: "var(--chart-5)" },
  joon: { name: "Joon Park", initials: "JP", color: "var(--chart-2)" },
}

export type PersonId = keyof typeof people

export const you: PersonId = "ada"

export type Message = { id: string; who: PersonId; time: string; text: string }

export type Thread = { id: string; words: string; messages: Message[]; answer: Omit<Message, "id"> }

export const threads: Thread[] = [
  {
    id: "stones",
    words: "numbered the stones",
    messages: [
      { id: "s1", who: "priya", time: "09:12", text: "Do we have a source for the numbers? I would love a photo of one." },
      { id: "s2", who: "tobias", time: "09:30", text: "The museum has six of them, with the paint still on." },
      { id: "s3", who: "priya", time: "09:31", text: "Then the portrait of 214 has to be on this spread." },
    ],
    answer: { who: "priya", time: "now", text: "Lovely. I will book the museum for Friday." },
  },
  {
    id: "metres",
    words: "four hundred metres",
    messages: [
      { id: "m1", who: "joon", time: "10:04", text: "The 1912 survey says 380. Do we round it, or print the number?" },
      { id: "m2", who: "ines", time: "10:05", text: "Print the number. Somebody always measures." },
      { id: "m3", who: "joon", time: "10:09", text: "Somebody already did. I have her letter here." },
    ],
    answer: { who: "joon", time: "now", text: "Changed to 380 in draft 5." },
  },
]

export const columns = [
  { id: "write", title: "Writing" },
  { id: "layout", title: "Layout" },
  { id: "done", title: "Ready to print" },
]

export const tasks: Record<string, { title: string; pages: string; who: PersonId }> = {
  tides: { title: "Proof the tide tables", pages: "p. 64", who: "joon" },
  essay: { title: "Cut the harbour essay to 900 words", pages: "p. 22", who: "ines" },
  ferry: { title: "Pick the ferry crew portraits", pages: "p. 38", who: "priya" },
  cover: { title: "Set the cover line", pages: "Cover", who: "tobias" },
  letters: { title: "Letters to the editor", pages: "p. 6", who: "ada" },
  map: { title: "Map of the old and the new quay", pages: "p. 24", who: "tobias" },
}

export const firstBoard: Record<string, string[]> = {
  write: ["tides", "essay"],
  layout: ["ferry", "cover"],
  done: ["letters", "map"],
}

export type Plan = { title: string; time: string; who: PersonId[] }

/** October 2026, which starts on a Thursday. */
export const month = { name: "October 2026", days: 31, offset: 3, today: 14 }

export const plans: Record<number, Plan> = {
  7: { title: "Cover meeting", time: "11:00", who: ["ines", "tobias"] },
  14: { title: "Layout review", time: "10:00", who: ["tobias", "ada", "priya"] },
  16: { title: "Museum shoot", time: "13:30", who: ["priya", "joon"] },
  22: { title: "Proofs come back", time: "09:00", who: ["ines", "ada"] },
  27: { title: "Files to the printer", time: "17:00", who: ["tobias"] },
  30: { title: "Launch at the net loft", time: "19:00", who: ["ada", "ines", "tobias", "priya", "joon"] },
}

export type Note = {
  id: number
  who: PersonId
  kind: "mention" | "comment" | "board" | "date"
  text: string
  target: string
  time: string
  unread: boolean
}

/** Newest first. */
export const firstNotes: Note[] = [
  { id: 10, who: "ines", kind: "mention", text: "asked you about", target: "the opening line", time: "3 min", unread: true },
  { id: 9, who: "tobias", kind: "board", text: "moved to Layout", target: "Set the cover line", time: "12 min", unread: true },
  { id: 8, who: "joon", kind: "comment", text: "commented on", target: "four hundred metres", time: "26 min", unread: true },
  { id: 7, who: "priya", kind: "date", text: "changed the time of", target: "Museum shoot", time: "1 h", unread: false },
  { id: 6, who: "priya", kind: "comment", text: "commented on", target: "numbered the stones", time: "1 h", unread: false },
  { id: 5, who: "tobias", kind: "mention", text: "wants your eye on", target: "spread 38 to 39", time: "2 h", unread: false },
  { id: 4, who: "ines", kind: "board", text: "finished", target: "Contents page", time: "3 h", unread: false },
  { id: 3, who: "joon", kind: "board", text: "moved to Writing", target: "Proof the tide tables", time: "Tue", unread: false },
  { id: 2, who: "tobias", kind: "date", text: "added", target: "Files to the printer", time: "Mon", unread: false },
  { id: 1, who: "ines", kind: "comment", text: "commented on", target: "the map on page 24", time: "Mon", unread: false },
]

/** Where each person goes on the spread, in percent, and what they do there. */
export const walks: Record<Exclude<PersonId, "ada">, { x: number; y: number; does: string }[]> = {
  ines: [
    { x: 24, y: 22, does: "rewriting the headline" },
    { x: 14, y: 40, does: "reading the first paragraph" },
    { x: 34, y: 34, does: "tightening the headline" },
  ],
  tobias: [
    { x: 80, y: 78, does: "moving the caption" },
    { x: 66, y: 70, does: "cropping the drawing" },
    { x: 88, y: 60, does: "checking the margin" },
  ],
  priya: [
    { x: 63, y: 26, does: "choosing a sky" },
    { x: 84, y: 24, does: "counting the masts" },
    { x: 72, y: 42, does: "looking at the quay" },
  ],
  joon: [
    { x: 38, y: 80, does: "checking a date" },
    { x: 18, y: 72, does: "fixing a comma" },
    { x: 30, y: 62, does: "checking 380 metres" },
  ],
}
