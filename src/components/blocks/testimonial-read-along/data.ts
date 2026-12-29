import { samplePhoto } from "@/lib/sample-photos"

export type Part = { text: string; photo: string; alt: string; caption: string; side: "left" | "right"; shape: string }

/** The quote in four breaths. Put two stars around the words that get the marker. Sample photos: put your own in their place. */
export const parts: Part[] = [
  {
    text: "I cook for sixty-two people on an island with one ferry. If the flour is not on it, there is no bread until Thursday.",
    photo: samplePhoto("ferry"),
    alt: "A white passenger ferry on calm water",
    caption: "The only one",
    side: "right",
    shape: "aspect-4/3",
  },
  {
    text: "I used to order by feeling. I had **four kilos of capers** and no onions. My husband made a painting of the capers.",
    photo: samplePhoto("jar"),
    alt: "An empty glass jar with a metal lid",
    caption: "One of the caper jars",
    side: "left",
    shape: "aspect-square",
  },
  {
    text: "Now the list writes itself while I wash up. It knows that it rains, that the school comes on Monday, and that **I always forget lemons**.",
    photo: samplePhoto("still-2"),
    alt: "Lemons on a round stone plate",
    caption: "Never again",
    side: "right",
    shape: "aspect-4/5",
  },
  {
    text: "The bread was on the ferry every week this winter. Every week. **I have started to sleep on Wednesdays.**",
    photo: samplePhoto("bread"),
    alt: "A dark loaf cut open on baking paper",
    caption: "A Tuesday loaf",
    side: "left",
    shape: "aspect-4/3",
  },
]

export type Word = {
  text: string
  marked: boolean
  /** Whether a space follows. A full stop after marked words sticks to them. */
  space: boolean
  /** Whether the marker runs on to the next word. */
  runs: boolean
}

/** Cuts a part into words and remembers which ones are marked. */
export function toWords(text: string): Word[] {
  const words = text.split("**").flatMap((piece, at) => piece.split(/(\s+)/).filter(Boolean).map((word) => ({ word, marked: at % 2 === 1 })))
  return words.flatMap(({ word, marked }, at) => {
    if (!word.trim()) return []
    const space = at < words.length - 1 && !words[at + 1].word.trim()
    return [{ text: word, marked, space, runs: marked && space && words[at + 1].marked }]
  })
}
