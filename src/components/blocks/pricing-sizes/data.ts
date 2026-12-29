import { samplePhoto } from "@/lib/sample-photos"

export type Rhythm = "week" | "fortnight" | "month"

/** How often the box comes. Boxes that come more often cost less each. */
export const rhythms: { id: Rhythm; name: string; less: number; perMonth: number; note: string }[] = [
  { id: "week", name: "Weekly", less: 0.1, perMonth: 52 / 12, note: "10% less for each box" },
  { id: "fortnight", name: "Every 2 weeks", less: 0.05, perMonth: 26 / 12, note: "5% less for each box" },
  { id: "month", name: "Monthly", less: 0, perMonth: 1, note: "The full price for each box" },
]

export type Size = { id: string; name: string; feeds: string; kilos: number; price: number; /** Width of the box in centimetres. The pictures keep this scale. */ width: number; height: number }

export const sizes: Size[] = [
  { id: "small", name: "Small", feeds: "For one or two people", kilos: 3, price: 20, width: 24, height: 21 },
  { id: "medium", name: "Medium", feeds: "For three or four people", kilos: 6, price: 34, width: 34, height: 30 },
  { id: "large", name: "Large", feeds: "For five and more", kilos: 11, price: 54, width: 46, height: 41 },
]

/** What lies in each box this week, in the order small, medium, large. */
export const contents: { name: string; /** One and several. */ unit: [string, string]; amounts: [number, number, number] }[] = [
  { name: "Potatoes", unit: ["kg", "kg"], amounts: [1, 2, 4] },
  { name: "Carrots with their tops", unit: ["bunch", "bunches"], amounts: [1, 2, 3] },
  { name: "Savoy cabbage", unit: ["head", "heads"], amounts: [1, 1, 2] },
  { name: "Leeks", unit: ["stalk", "stalks"], amounts: [2, 4, 7] },
  { name: "Lemons from Sicily", unit: ["piece", "pieces"], amounts: [2, 4, 6] },
  { name: "Apples", unit: ["kg", "kg"], amounts: [0, 1, 2] },
  { name: "Mushrooms", unit: ["g", "g"], amounts: [0, 250, 500] },
  { name: "A surprise from the field", unit: ["piece", "pieces"], amounts: [0, 0, 1] },
]

// Sample photo. Put your own in its place.
export const boxPhoto = samplePhoto("box")
