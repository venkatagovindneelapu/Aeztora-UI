export type Plant = { id: string; name: string; tint: string; heart: string; leaves: number; long: number; wide: number; apart: number; kilos: number; months: number[] }

/** How each plant looks from above, what a square metre gives and when you can pick it. */
export const plants: Plant[] = [
  { id: "tomato", name: "Tomatoes", tint: "fill-success/70", heart: "fill-destructive", leaves: 5, long: 17, wide: 6, apart: 46, kilos: 5.2, months: [6, 7, 8, 9] },
  { id: "basil", name: "Basil", tint: "fill-success", heart: "fill-success", leaves: 4, long: 11, wide: 6, apart: 30, kilos: 0.9, months: [5, 6, 7, 8] },
  { id: "carrot", name: "Carrots", tint: "fill-success/60", heart: "fill-chart-2", leaves: 9, long: 11, wide: 1.6, apart: 26, kilos: 3.8, months: [6, 7, 8, 9, 10] },
  { id: "onion", name: "Onions", tint: "fill-chart-3", heart: "fill-foreground/70", leaves: 3, long: 13, wide: 1.8, apart: 26, kilos: 3.1, months: [6, 7, 8] },
  { id: "bean", name: "Beans", tint: "fill-chart-3/80", heart: "fill-warning", leaves: 6, long: 12, wide: 5, apart: 34, kilos: 1.6, months: [6, 7, 8, 9] },
  { id: "lettuce", name: "Lettuce", tint: "fill-success/45", heart: "fill-success", leaves: 11, long: 15, wide: 5.5, apart: 38, kilos: 2.4, months: [4, 5, 6, 8, 9] },
  { id: "cabbage", name: "Cabbage", tint: "fill-brand/45", heart: "fill-success/80", leaves: 8, long: 21, wide: 10, apart: 54, kilos: 4.6, months: [0, 1, 9, 10, 11] },
]

export type Bed = { id: string; metres: number; place: string }
export const beds: Bed[] = [
  { id: "A", metres: 6, place: "col-span-2 row-span-3" },
  { id: "B", metres: 4, place: "col-span-4" },
  { id: "C", metres: 4, place: "col-span-2 row-span-2" },
  { id: "D", metres: 4, place: "col-span-2 row-span-2" },
  { id: "E", metres: 6, place: "col-span-3 row-span-2" },
  { id: "F", metres: 2, place: "row-span-2" },
  { id: "G", metres: 4, place: "col-span-2 row-span-2" },
]

/** Beds that lie side by side, and the spot between them in percent of the garden. */
export const borders: { beds: [string, string]; x: number; y: number }[] = [
  { beds: ["A", "B"], x: 33.3, y: 10 }, { beds: ["A", "C"], x: 33.3, y: 40 }, { beds: ["A", "E"], x: 16.7, y: 60 },
  { beds: ["B", "C"], x: 50, y: 20 }, { beds: ["B", "D"], x: 83.3, y: 20 }, { beds: ["C", "D"], x: 66.7, y: 40 },
  { beds: ["C", "E"], x: 41.7, y: 60 }, { beds: ["C", "F"], x: 58.3, y: 60 }, { beds: ["D", "G"], x: 83.3, y: 60 },
  { beds: ["E", "F"], x: 50, y: 80 }, { beds: ["F", "G"], x: 66.7, y: 80 },
]

const pairs: Record<string, [boolean, string]> = {
  "basil+tomato": [true, "Basil keeps the flies off the tomatoes."],
  "carrot+onion": [true, "Onions hide the smell of the carrots."],
  "bean+cabbage": [true, "Beans feed the soil for the cabbage."],
  "bean+carrot": [true, "Beans leave nitrogen for the carrots."],
  "carrot+lettuce": [true, "Lettuce keeps the carrot bed damp."],
  "lettuce+onion": [true, "Slugs do not like to cross the onions."],
  "bean+onion": [false, "Onions hold the beans back."],
  "cabbage+tomato": [false, "Cabbage and tomatoes want the same food."],
  "cabbage+onion": [false, "Onions slow the cabbage down."],
}
export const neighbours = (a: string | null, b: string | null) => (a && b ? pairs[[a, b].sort().join("+")] : undefined)

export const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
export const firstPlan: Record<string, string | null> = { A: "tomato", B: "basil", C: "carrot", D: null, E: "lettuce", F: "onion", G: "bean" }
