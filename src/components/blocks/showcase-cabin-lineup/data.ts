export interface Cabin {
  id: string
  name: string
  /** Everything is in centimetres. */
  width: number
  height: number
  door: number
  /** Clear height inside, at the highest point. */
  inside: number
  floor: string
  price: number
  days: string
  use: string
  /** Left edge on the drawing. */
  x: number
}

/** The four cabins from left to right on one ground line. */
export const cabins: Cabin[] = [
  { id: "nook", name: "Nook", width: 240, height: 265, door: 196, inside: 238, floor: "5 m²", price: 9800, days: "1 day", use: "A desk and a door you can close.", x: 170 },
  { id: "halm", name: "Halm", width: 320, height: 340, door: 205, inside: 296, floor: "9 m²", price: 14600, days: "2 days", use: "A guest bed, a stove and a chair.", x: 520 },
  { id: "loft", name: "Loft", width: 400, height: 452, door: 205, inside: 408, floor: "14 m²", price: 21900, days: "4 days", use: "Two sleep upstairs, four eat below.", x: 950 },
  { id: "long", name: "Long", width: 580, height: 318, door: 215, inside: 252, floor: "24 m²", price: 38500, days: "6 days", use: "A small house with its own shower.", x: 1460 },
]

export const SHEET = { width: 2130, height: 640, ground: 520 }
