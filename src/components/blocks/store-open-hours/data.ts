// Sample photos. Put your own in their place.
export const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
export const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
/** The scale runs from six in the morning to midnight, in minutes. */
export const FROM = 360
export const TO = 1440

export const products = [
  { id: "stool", name: "Oak stool", photo: "stool" },
  { id: "table", name: "Side table", photo: "table" },
  { id: "chair", name: "Low chair", photo: "chair-3" },
]

type Span = [number, number]
export type Shop = { id: string; name: string; street: string; walk: number; photo: string; alt: string; hours: Span[][]; stock: Record<string, number> }

const h = (from: number, to: number): Span => [from * 60, to * 60]
const week = (all: Span[], sat: Span[], sun: Span[], thu = all) => [all, all, all, thu, all, sat, sun]

export const shops: Shop[] = [
  { id: "quay", name: "Rope Quay", street: "Rope Quay 12, next to the ferry", walk: 6, photo: "harbour", alt: "Canal with sailing boats and trees", hours: week([h(9, 18)], [h(9, 17)], []), stock: { stool: 4, table: 0, chair: 1 } },
  { id: "station", name: "Central Station", street: "West hall, beside platform 1", walk: 9, photo: "clock", alt: "Clock on a station building", hours: week([h(6.5, 22)], [h(7.5, 22)], [h(9, 21)]), stock: { stool: 1, table: 2, chair: 0 } },
  { id: "mews", name: "Glover Mews", street: "Glover Mews 3, ring the bell", walk: 14, photo: "street", alt: "Cobbled lane with plants in front of brick houses", hours: week([h(8, 12), h(14, 18.5)], [h(9, 13)], []), stock: { stool: 2, table: 5, chair: 3 } },
  { id: "roofs", name: "Old Market", street: "Under the arches, stall 40 to 44", walk: 18, photo: "old-town", alt: "Roofs of an old market town from above", hours: week([h(10, 19)], [h(8, 19)], [h(11, 16)], [h(10, 21)]), stock: { stool: 0, table: 3, chair: 2 } },
  { id: "works", name: "The Works", street: "Kiln Road 80, free parking", walk: 41, photo: "facade", alt: "Dark modern building lit up at dusk", hours: week([h(12, 21)], [h(10, 21)], [h(12, 18)]), stock: { stool: 11, table: 9, chair: 6 } },
]

export function clock(minutes: number) {
  const all = minutes % 1440
  return `${Math.floor(all / 60)}:${String(all % 60).padStart(2, "0")}`
}

/** Open or not at this minute, and the words for it. */
export function stateAt(shop: Shop, day: number, minute: number) {
  const spans = shop.hours[day]
  const now = spans.find(([from, to]) => minute >= from && minute < to)
  if (now) return { open: true, text: `Open until ${clock(now[1])}`, soon: now[1] - minute <= 60 }
  const next = spans.find(([from]) => from > minute)
  if (next) return { open: false, text: `Opens at ${clock(next[0])}`, soon: false }
  for (let ahead = 1; ahead <= 7; ahead++) {
    const later = shop.hours[(day + ahead) % 7][0]
    if (later) return { open: false, text: `Opens ${dayNames[(day + ahead) % 7]} at ${clock(later[0])}`, soon: false }
  }
  return { open: false, text: "Closed", soon: false }
}
