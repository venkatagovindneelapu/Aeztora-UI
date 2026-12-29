export interface Line {
  id: string
  count: number
  name: string
  /** In cents, for the whole line. */
  cents: number
}

export const lines: Line[] = [
  { id: "bread", count: 1, name: "Bread and brown butter", cents: 650 },
  { id: "oysters", count: 6, name: "Oysters, mignonette", cents: 2100 },
  { id: "beet", count: 1, name: "Beetroot, smoked curd", cents: 1150 },
  { id: "mussels", count: 1, name: "Mussels in cider", cents: 1950 },
  { id: "hake", count: 1, name: "Hake, white beans", cents: 2650 },
  { id: "gnocchi", count: 1, name: "Gnocchi, chanterelles", cents: 2200 },
  { id: "lamb", count: 1, name: "Lamb shoulder for two", cents: 4400 },
  { id: "wine", count: 1, name: "Bottle of Gamay", cents: 3800 },
  { id: "juice", count: 2, name: "Apple and verjuice", cents: 1100 },
  { id: "tart", count: 2, name: "Lemon tart", cents: 1700 },
]

export const people = ["Odile", "Marcus", "Sunita", "Bram"]

/** Who had what when the bill arrives. Two lines are left for the visitor. */
export const start: Record<string, string[]> = {
  bread: [...people],
  oysters: ["Odile", "Marcus"],
  beet: ["Sunita"],
  mussels: ["Marcus"],
  hake: ["Odile"],
  gnocchi: ["Sunita"],
  lamb: ["Bram"],
  wine: ["Odile", "Marcus", "Bram"],
  juice: [],
  tart: [],
}

export const total = lines.reduce((sum, line) => sum + line.cents, 0)
export const euros = (cents: number) => (cents / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })

/** Shares an amount without losing a cent: the first ones pay the cents that are left over. */
export function shareOf(cents: number, among: string[], person: string) {
  const place = among.indexOf(person)
  if (place < 0) return 0
  return Math.floor(cents / among.length) + (place < cents % among.length ? 1 : 0)
}

/** What everybody owes in cents, tip included. The cents of the tip go to those who are closest to one more. */
export function owed(had: Record<string, string[]>, tip: number) {
  const food = people.map((name) => lines.reduce((sum, line) => sum + shareOf(line.cents, had[line.id], name), 0))
  const exact = food.map((cents) => (cents * tip) / 100)
  const share = exact.map(Math.floor)
  let left = Math.round(exact.reduce((sum, cents) => sum + cents, 0)) - share.reduce((sum, cents) => sum + cents, 0)
  const order = people.map((_, i) => i).sort((a, b) => exact[b] - share[b] - (exact[a] - share[a]))
  for (const i of order) if (left-- > 0) share[i]++
  return Object.fromEntries(people.map((name, i) => [name, food[i] + share[i]]))
}

const TEETH = 24
/** The torn edges of a paper bill. */
export const torn = `polygon(${[...Array.from({ length: TEETH + 1 }, (_, i) => `${((i / TEETH) * 100).toFixed(2)}% ${i % 2 ? 0 : 7}px`), ...Array.from({ length: TEETH + 1 }, (_, i) => `${(100 - (i / TEETH) * 100).toFixed(2)}% calc(100% - ${i % 2 ? 0 : 7}px)`)].join(", ")})`
