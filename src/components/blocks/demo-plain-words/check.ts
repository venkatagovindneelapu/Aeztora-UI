/** Stiff words and what people say. */
export const plain: Record<string, string> = {
  "in order to": "to",
  "with regard to": "about",
  "at this point in time": "now",
  "in the event that": "if",
  "prior to": "before",
  "due to the fact that": "because",
  "a number of": "some",
  utilise: "use",
  utilize: "use",
  commence: "start",
  terminate: "end",
  facilitate: "help",
  endeavour: "try",
  purchase: "buy",
  assistance: "help",
  additional: "more",
  sufficient: "enough",
  approximately: "about",
  subsequently: "later",
  obtain: "get",
  require: "need",
  regarding: "about",
  inform: "tell",
  furthermore: "also",
}

const pattern = new RegExp(`\\b(${Object.keys(plain).join("|")})\\b`, "gi")

export type Piece = { text: string; kind: "plain" | "stiff" | "long" | "both"; swap?: string }
export type Sentence = { text: string; words: number; long: boolean }

/** More words than this in one breath and readers go back to the start. */
export const LONG = 20

export const countWords = (text: string) => text.match(/[\p{L}\p{N}'’-]+/gu)?.length ?? 0

const split = (text: string) => text.match(/[^.!?\n]*[.!?\n]+\s*|[^.!?\n]+$/g) ?? []

export const sentencesOf = (text: string): Sentence[] =>
  split(text)
    .map((part) => ({ text: part.trim(), words: countWords(part), long: countWords(part) > LONG }))
    .filter((part) => part.words > 0)

/** Keeps the first letter large when it was large. */
const likeBefore = (before: string, after: string) =>
  before[0] === before[0].toUpperCase() ? after[0].toUpperCase() + after.slice(1) : after

/** The same text cut into pieces, so the marks can be drawn behind it. */
export function piecesOf(text: string): Piece[] {
  return split(text).flatMap((part) => {
    const long = countWords(part) > LONG
    return part.split(pattern).filter(Boolean).map((piece): Piece => {
      const swap = plain[piece.toLowerCase()]
      if (swap) return { text: piece, kind: long ? "both" : "stiff", swap }
      return { text: piece, kind: long ? "long" : "plain" }
    })
  })
}

export const swapOne = (text: string, word: string) =>
  text.replace(new RegExp(`\\b${word}\\b`, "gi"), (found) => likeBefore(found, plain[word]))

export const swapAll = (text: string) => text.replace(pattern, (found) => likeBefore(found, plain[found.toLowerCase()]))

/** Each stiff word once, in the order of the text. */
export const stiffWords = (text: string) => [...new Set((text.match(pattern) ?? []).map((word) => word.toLowerCase()))]

export const sample = `Dear resident, we would like to inform you that works to the lift will commence on Monday 3 March and that, due to the fact that a number of parts have to come from abroad, they will require approximately three weeks.

The stairs stay open. In the event that you need assistance with shopping, ring Tomas on the ground floor. He is strong and he likes biscuits.

Please contact us prior to Friday if you want to obtain a key to the goods lift.`
