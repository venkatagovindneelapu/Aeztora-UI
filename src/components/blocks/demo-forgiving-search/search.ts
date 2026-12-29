export interface Thing {
  name: string
  photo: string
  price: number
  /** Other words people use for it. */
  also: string[]
}

export type Reach = "strict" | "kind" | "loose"

export interface Hit {
  thing: Thing
  score: number
  /** Why it was found, in a few words. */
  why: string
}

/** How many letters have to change to get from one word to the other. Two swapped letters count as one. */
function apart(a: string, b: string) {
  const grid = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)])
  for (let j = 0; j <= b.length; j++) grid[0][j] = j
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      grid[i][j] = Math.min(grid[i - 1][j] + 1, grid[i][j - 1] + 1, grid[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) grid[i][j] = Math.min(grid[i][j], grid[i - 2][j - 2] + 1)
    }
  return grid[a.length][b.length]
}

/** A rough English sound of a word: silent letters go, letters that sound alike become one. */
const sound = (word: string) =>
  word
    .replace(/^kn/, "n")
    .replace(/^wr/, "r")
    .replace(/ght/g, "t")
    .replace(/ph/g, "f")
    .replace(/ck|c(?=[aouklrt]|$)|q/g, "k")
    .replace(/c(?=[eiy])/g, "s")
    .replace(/[aeiouyhw]+/g, "")
    .replace(/(.)\1+/g, "$1")

const simple = (text: string) => text.toLowerCase().normalize("NFD").replace(/[^a-z0-9 ]/g, "")
const NOISE = new Set(["a", "an", "the", "for", "to", "of", "with", "in", "my", "some", "and"])
/** Longer words may hold more mistakes. */
const allowed = (word: string, reach: Reach) => (reach === "strict" || word.length < 4 ? 0 : Math.min(reach === "kind" ? 2 : 3, Math.floor(word.length / (reach === "kind" ? 3 : 2.2))))

function match(word: string, target: string, reach: Reach): [number, string] | undefined {
  if (target === word) return [10, "Spelled the same"]
  if (target.startsWith(word)) return [8, "Starts the same"]
  if (reach === "strict") return
  // Half a word can be wrong too, so the start of the target counts as well.
  const gap = Math.min(apart(word, target), word.length > 3 ? apart(word, target.slice(0, word.length)) + 0.5 : 9)
  if (gap <= allowed(word, reach)) return [7 - gap, Math.ceil(gap) === 1 ? "1 letter off" : `${Math.ceil(gap)} letters off`]
  if (word.length > 2 && sound(word).length > 1 && sound(word) === sound(target)) return [5, "Sounds the same"]
}

/** Finds things for a few typed words. Every word has to lead somewhere. */
export function search(text: string, things: Thing[], reach: Reach): Hit[] {
  const words = simple(text).split(" ").filter((word) => word && !NOISE.has(word))
  if (!words.length) return []
  return things
    .flatMap((thing) => {
      let score = 0
      let weakest: [number, string] = [99, ""]
      for (const word of words) {
        const own = simple(thing.name).split(" ").flatMap((target) => [match(word, target, reach)])
        const other = thing.also.map((target) => {
          const hit = match(word, target, reach)
          return hit ? ([hit[0] - 2.5, hit[0] >= 8 ? `Also called ${target}` : `Close to ${target}`] as [number, string]) : undefined
        })
        const best = [...own, ...(reach === "strict" ? [] : other)].filter((hit) => hit !== undefined).sort((a, b) => b[0] - a[0])[0]
        if (!best) return []
        score += best[0]
        if (best[0] < weakest[0]) weakest = best
      }
      return [{ thing, score, why: weakest[1] }]
    })
    .sort((a, b) => b.score - a.score)
}

// Sample photos. Put your own in their place.
export const things: Thing[] = [
  { name: "Stovetop kettle", photo: "kettle", price: 58, also: ["water", "boiler", "tea"] },
  { name: "Chef's knife", photo: "knife", price: 94, also: ["blade", "cutter"] },
  { name: "Spotted jug", photo: "pitcher", price: 36, also: ["pitcher", "carafe", "water"] },
  { name: "Desk lamp", photo: "lamp-desk", price: 79, also: ["light", "reading"] },
  { name: "Coffee grinder", photo: "grinder", price: 64, also: ["mill", "beans"] },
  { name: "Wool throw", photo: "throw", price: 88, also: ["blanket", "plaid"] },
  { name: "Frying pan", photo: "pan", price: 49, also: ["skillet"] },
  { name: "Clay teapot", photo: "teapot", price: 72, also: ["pot", "tea"] },
  { name: "White mug", photo: "mug", price: 14, also: ["cup", "coffee"] },
  { name: "Camping lantern", photo: "lantern", price: 45, also: ["light", "oil"] },
  { name: "Reading chair", photo: "chair-3", price: 320, also: ["armchair", "seat"] },
  { name: "Glass jar", photo: "jar", price: 9, also: ["pot", "storage"] },
  { name: "Chopping board", photo: "board", price: 34, also: ["cutting", "wood"] },
  { name: "Pouring kettle", photo: "gooseneck", price: 86, also: ["coffee", "gooseneck"] },
  { name: "Bar stool", photo: "stool", price: 110, also: ["seat", "chair"] },
  { name: "Tapered candles", photo: "candle", price: 16, also: ["light", "wax"] },
  { name: "Cream bowl", photo: "bowl", price: 22, also: ["dish", "salad"] },
  { name: "Head torch", photo: "headlamp", price: 42, also: ["flashlight", "light", "lamp"] },
  { name: "Linen towels", photo: "towel", price: 28, also: ["cloth", "napkin"] },
  { name: "Coffee dripper", photo: "dripper", price: 24, also: ["filter"] },
  { name: "Blue vase", photo: "vase", price: 52, also: ["flowers", "bottle"] },
  { name: "Paint brushes", photo: "brush", price: 19, also: ["painting"] },
  { name: "Soap bars", photo: "soap", price: 12, also: ["wash", "bath"] },
  { name: "Side table", photo: "table", price: 140, also: ["bedside", "nightstand"] },
]

export const tries = ["ketel", "nife", "skillet", "cofee grindr", "lite for reading", "flashlihgt"]
