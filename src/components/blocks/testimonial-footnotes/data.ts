import { samplePhoto } from "@/lib/sample-photos"

export type Note = {
  value: string
  label: string
  source: string
  /** The measurements behind the number, oldest first. */
  bars: number[]
  /** How many of the last bars come after the change. */
  since: number
}

// Sample photo. Put your own in its place.
export const photo = samplePhoto("hull")

/** The quote in pieces. A piece with `note` is proved by that footnote. */
export const quote: { text: string; note?: number }[] = [
  { text: "We used to " },
  { text: "lose a whole day every week to the phone", note: 0 },
  { text: ". Now the yard answers for itself. The crew sees which boat is next, " },
  { text: "owners see photos of their own hull", note: 1 },
  { text: ", and the winter list was " },
  { text: "full by the first week of September", note: 2 },
  { text: ". I have " },
  { text: "not bought a whiteboard since", note: 3 },
  { text: "." },
]

export const notes: Note[] = [
  {
    value: "1.2 hours",
    label: "On the phone each week. It was 7.9 hours in January.",
    source: "Phone bill, January to June 2026",
    bars: [7.9, 7.6, 8.1, 7.4, 4.2, 2.6, 1.9, 1.4, 1.3, 1.2],
    since: 6,
  },
  {
    value: "4,310",
    label: "Photos sent to 163 owners, about 26 for every boat.",
    source: "Keelbook export, 30 June 2026",
    bars: [0, 0, 0, 0, 180, 420, 690, 810, 1040, 1170],
    since: 6,
  },
  {
    value: "118 of 118",
    label: "Winter places sold, nine weeks earlier than the year before.",
    source: "Storage contracts, 2025 and 2026",
    bars: [31, 44, 52, 58, 71, 86, 97, 104, 113, 118],
    since: 6,
  },
  {
    value: "1",
    label: "Whiteboard left. It holds up a shelf in the paint shed.",
    source: "Gustav, asked twice",
    bars: [5, 5, 5, 4, 4, 3, 2, 1, 1, 1],
    since: 6,
  },
]
