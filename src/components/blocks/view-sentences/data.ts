/* Sample photos. Put your own in their place. */
export type Prop = { id: string; name: string; alt: string; photo: string; kind: string; era: string; room: string; shelf: string; out?: string }
export type Field = "kind" | "era" | "room" | "state"
export type Words = Record<Field, string>
export type View = { id: string; name: string; words: Words }

export const ANY = "any"
/** The words you can choose. The first one of each means no filter. */
export const choices: Record<Field, { label: string; options: [value: string, word: string][] }> = {
  kind: { label: "What", options: [[ANY, "everything"], ["seat", "all seats"], ["light", "all lights"], ["kitchen", "kitchen things"], ["cloth", "cloth"], ["odd", "odd things"]] },
  era: { label: "How old", options: [[ANY, "of any age"], ["old", "older than 1950"], ["mid", "from the 1950s to 1970s"], ["new", "made today"]] },
  room: { label: "Where", options: [[ANY, "every room"], ["attic", "the attic"], ["cellar", "the cellar"], ["van", "the van"]] },
  state: { label: "Free or not", options: [[ANY, "free or not"], ["in", "free to take"], ["out", "out on loan"]] },
}

export const things: Prop[] = [
  { id: "p1", name: "Storm lantern", alt: "Burning oil lantern on stones by a lake", photo: "lantern", kind: "light", era: "old", room: "attic", shelf: "A3" },
  { id: "p2", name: "Dining chair", alt: "Wooden chair with a pale seat", photo: "chair-1", kind: "seat", era: "mid", room: "attic", shelf: "A9" },
  { id: "p3", name: "Milking stool", alt: "White wooden stool on a blue ground", photo: "chair-2", kind: "seat", era: "old", room: "cellar", shelf: "C1", out: "Village hall, until May 9" },
  { id: "p4", name: "Reading chair", alt: "Low armchair with wooden arms", photo: "chair-3", kind: "seat", era: "mid", room: "attic", shelf: "A10" },
  { id: "p5", name: "Bar stool", alt: "Tall round wooden stool", photo: "stool", kind: "seat", era: "new", room: "van", shelf: "V2" },
  { id: "p6", name: "Ship's barometer", alt: "Brass barometer in the dark", photo: "barometer", kind: "odd", era: "old", room: "cellar", shelf: "C4" },
  { id: "p7", name: "Clay teapot", alt: "Small red teapot on a tray", photo: "teapot", kind: "kitchen", era: "old", room: "cellar", shelf: "C7" },
  { id: "p8", name: "Hob kettle", alt: "Steel kettle with a black handle", photo: "kettle", kind: "kitchen", era: "mid", room: "cellar", shelf: "C7" },
  { id: "p9", name: "Desk lamp, cream", alt: "Cream desk lamp with a curved neck", photo: "lamp-head", kind: "light", era: "mid", room: "attic", shelf: "A4", out: "Studio 2, until April 30" },
  { id: "p10", name: "Coffee mill", alt: "Hand mill full of coffee beans", photo: "grinder", kind: "kitchen", era: "old", room: "van", shelf: "V1" },
  { id: "p11", name: "Fringed blanket", alt: "Pile of woven blankets with fringes", photo: "blanket", kind: "cloth", era: "old", room: "attic", shelf: "A1" },
  { id: "p12", name: "Four red candles", alt: "Four burning twisted red candles", photo: "candle", kind: "light", era: "new", room: "van", shelf: "V4" },
  { id: "p13", name: "Blue bottle vase", alt: "Dark blue vase with a long neck", photo: "vase", kind: "odd", era: "mid", room: "cellar", shelf: "C5" },
  { id: "p14", name: "Side table with books", alt: "Small wooden table with books inside", photo: "table", kind: "odd", era: "mid", room: "attic", shelf: "A8" },
  { id: "p15", name: "Linen towels", alt: "Folded linen towels", photo: "towel", kind: "cloth", era: "new", room: "cellar", shelf: "C2" },
  { id: "p16", name: "Enamel mug", alt: "White enamel mug with a dark rim", photo: "enamel", kind: "kitchen", era: "mid", room: "van", shelf: "V1", out: "Film crew, until May 2" },
]

export const everything: Words = { kind: ANY, era: ANY, room: ANY, state: ANY }
export const firstViews: View[] = [
  { id: "all", name: "The whole store", words: everything },
  { id: "act2", name: "Farmhouse, act two", words: { kind: ANY, era: "old", room: ANY, state: "in" } },
  { id: "seats", name: "Seats", words: { ...everything, kind: "seat" } },
  { id: "loan", name: "To collect", words: { ...everything, state: "out" } },
]

export const matches = (thing: Prop, words: Words) =>
  (words.kind === ANY || thing.kind === words.kind) && (words.era === ANY || thing.era === words.era) && (words.room === ANY || thing.room === words.room) && (words.state === ANY || (words.state === "out") === !!thing.out)
export const same = (a: Words, b: Words) => (Object.keys(a) as Field[]).every((field) => a[field] === b[field])
