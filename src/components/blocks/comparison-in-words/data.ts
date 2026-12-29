import { samplePhoto } from "@/lib/sample-photos"

export type SpecId = "weight" | "seat" | "price" | "width" | "minutes" | "holds" | "years"
export type Seat = { id: string; name: string; kind: string; photo: string; alt: string } & Record<SpecId, number>

// Sample photos. Put your own in their place.
export const seats: Seat[] = [
  { id: "alma", name: "Alma", kind: "Dining chair", photo: samplePhoto("chair-1"), alt: "A dark wooden dining chair with a cream seat", weight: 6, seat: 46, price: 245, width: 47, minutes: 12, holds: 130, years: 10 },
  { id: "birk", name: "Birk", kind: "Counter stool", photo: samplePhoto("chair-2"), alt: "A white wooden counter stool against a blue wall", weight: 4, seat: 63, price: 119, width: 40, minutes: 20, holds: 110, years: 10 },
  { id: "loma", name: "Loma", kind: "Armchair", photo: samplePhoto("chair-3"), alt: "A low armchair with a beige cushion and an oak frame", weight: 13, seat: 40, price: 690, width: 76, minutes: 0, holds: 130, years: 25 },
  { id: "tove", name: "Tove", kind: "Bar stool", photo: samplePhoto("stool"), alt: "A tall bar stool in honey coloured wood with a round seat", weight: 5, seat: 75, price: 165, width: 36, minutes: 0, holds: 110, years: 25 },
]

type Rule = {
  id: SpecId
  /** The word for the side with the higher number, and the one with the lower number. The good side gets the line. */
  good: { word: string; when: "more" | "less" }
  unit: string
  same: string
  /** What one everyday thing measures. */
  thing: { size: number; one: string; many: string }
}

export const rules: Rule[] = [
  { id: "price", good: { word: "Cheaper", when: "less" }, unit: "€", same: "Same price", thing: { size: 3.5, one: "one coffee on the way to work", many: "coffees on the way to work" } },
  { id: "weight", good: { word: "Lighter", when: "less" }, unit: "kg", same: "Same weight", thing: { size: 1, one: "a carton of milk", many: "cartons of milk" } },
  { id: "seat", good: { word: "Higher", when: "more" }, unit: "cm", same: "Same height", thing: { size: 2, one: "the width of a thumb", many: "thumbs on top of each other" } },
  { id: "width", good: { word: "Narrower", when: "less" }, unit: "cm", same: "Same width", thing: { size: 8, one: "the width of a hand", many: "hands side by side" } },
  { id: "minutes", good: { word: "Ready sooner", when: "less" }, unit: "min", same: "Same time to build", thing: { size: 4, one: "one song", many: "songs with a screwdriver" } },
  { id: "holds", good: { word: "Stronger", when: "more" }, unit: "kg", same: "Holds the same", thing: { size: 20, one: "a six-year-old on your lap", many: "six-year-olds on your lap" } },
  { id: "years", good: { word: "Longer promise", when: "more" }, unit: "years", same: "Same promise", thing: { size: 1, one: "one more winter", many: "more winters" } },
]

const numbers = ["", "", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"]
export const write = (value: number, unit: string) => (unit === "€" ? `€${value}` : `${value} ${unit}`)

export function compare(left: Seat, right: Seat) {
  const lines = rules.map((rule) => {
    const gap = Math.abs(left[rule.id] - right[rule.id])
    const leftWins = rule.good.when === "less" ? left[rule.id] < right[rule.id] : left[rule.id] > right[rule.id]
    const count = Math.max(1, Math.round(gap / rule.thing.size))
    return {
      rule,
      gap,
      side: leftWins ? ("left" as const) : ("right" as const),
      words: count === 1 ? rule.thing.one : `${numbers[count] ?? count} ${rule.thing.many}`,
    }
  })
  return { differ: lines.filter((line) => line.gap > 0), same: lines.filter((line) => line.gap === 0) }
}
