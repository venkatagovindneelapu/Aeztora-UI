/*
 * Sample text for a made-up shop. List the cookies your own site really sets, with their real names and times,
 * and let somebody who knows the law of your country read it before you publish.
 */
export type KindId = "needed" | "comfort" | "counting" | "adverts"

export const kinds: { id: KindId; name: string; text: string; locked?: boolean }[] = [
  { id: "needed", name: "Needed", text: "Without these there is no basket", locked: true },
  { id: "comfort", name: "Comfort", text: "Remembers what you set" },
  { id: "counting", name: "Counting", text: "Tells us which pages are bad" },
  { id: "adverts", name: "Adverts", text: "Read by others, not by us" },
]

export type Note = { name: string; value: string; kind: KindId; means: string; reader: string; life: string }
export type Moment = {
  id: string
  day?: string
  time: string
  you: string
  /** A sample photo and its description. */
  photo?: { name: string; alt: string }
  notes: Note[]
  /** What happens with the kind of note, and without it. */
  effect?: { kind: KindId; on: string; off: string }
}

export const moments: Moment[] = [
  {
    id: "open",
    day: "Tuesday",
    time: "20:04",
    you: "You open the shop.",
    notes: [{ name: "visit", value: "4f81c2", kind: "needed", means: "A number, so the pages you open belong together.", reader: "Only us", life: "Until you close the browser" }],
  },
  {
    id: "look",
    time: "20:06",
    you: "You turn the page dark and the prices to euros.",
    notes: [
      { name: "look", value: "dark", kind: "comfort", means: "You like it dark.", reader: "Only us", life: "1 year" },
      { name: "money", value: "eur", kind: "comfort", means: "You count in euros.", reader: "Only us", life: "1 year" },
    ],
    effect: { kind: "comfort", on: "Every page after this one is dark.", off: "It works until you leave. Then it is forgotten." },
  },
  {
    id: "basket",
    time: "20:11",
    you: "You put the black desk lamp in the basket.",
    photo: { name: "lamp-desk", alt: "A black desk lamp shines on a white desk with a laptop" },
    notes: [{ name: "basket", value: "desk-lamp:1", kind: "needed", means: "One desk lamp.", reader: "Only us", life: "14 days" }],
  },
  {
    id: "browse",
    time: "20:12",
    you: "You look at three more and read about bulbs.",
    notes: [{ name: "pages", value: "5", kind: "counting", means: "You saw five pages. Not who you are.", reader: "Only us", life: "30 days" }],
    effect: { kind: "counting", on: "We learn that the page about bulbs sends people away.", off: "We do not know you were on it." },
  },
  {
    id: "leave",
    time: "20:20",
    you: "You close the shop and read the news.",
    notes: [{ name: "adv_id", value: "77-a09e", kind: "adverts", means: "Somebody looked at lamps.", reader: "Sidelight Ads", life: "90 days" }],
    effect: { kind: "adverts", on: "The desk lamp is there too, next to the weather.", off: "The news shows the same adverts to you as to everyone." },
  },
  {
    id: "return",
    day: "Thursday",
    time: "08:15",
    you: "You come back, and the lamp still lies in the basket.",
    notes: [],
    effect: { kind: "comfort", on: "The page is dark and the price is in euros.", off: "The page is light again and the price is in kroner." },
  },
]

export const noteCount = moments.reduce((sum, moment) => sum + moment.notes.length, 0)
