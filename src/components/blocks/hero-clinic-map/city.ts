/** The map is a small grid of streets, turned a little. A place stands on a crossing: [column, row]. */
export type Crossing = [number, number]

export const WIDTH = 1280
export const HEIGHT = 760

export const spot = ([column, row]: Crossing) => ({ x: -110 + column * 92 + row * 13, y: 40 + row * 84 - column * 9 })

export const path = (crossings: Crossing[]) =>
  crossings
    .map((crossing, index) => {
      const { x, y } = spot(crossing)
      return `${index ? "L" : "M"}${x} ${y}`
    })
    .join("")

export const you: Crossing = [8, 5]

export type Place = {
  id: string
  name: string
  kind: string
  at: Crossing
  /** The way there from where you are. */
  way: Crossing[]
  walk: number
  drive: number
  wait: number
  open: string
}

export const places: Place[] = [
  { id: "childrens", name: "Birch Lane", kind: "Children's clinic", at: [11, 3], way: [[8, 5], [10, 5], [10, 3], [11, 3]], walk: 14, drive: 5, wait: 12, open: "until 22:00" },
  { id: "urgent", name: "Canal Street", kind: "Urgent care", at: [6, 3], way: [[8, 5], [8, 4], [6, 4], [6, 3]], walk: 11, drive: 6, wait: 24, open: "until midnight" },
  { id: "walkin", name: "Market Hall", kind: "Walk-in clinic", at: [7, 7], way: [[8, 5], [8, 6], [7, 6], [7, 7]], walk: 8, drive: 4, wait: 35, open: "until 20:00" },
  { id: "dental", name: "Orchard Road", kind: "Emergency dentist", at: [5, 6], way: [[8, 5], [5, 5], [5, 6]], walk: 12, drive: 5, wait: 15, open: "until 21:00" },
  { id: "hospital", name: "Eastmoor General", kind: "Emergency department", at: [7, 1], way: [[8, 5], [8, 2], [7, 2], [7, 1]], walk: 19, drive: 7, wait: 95, open: "always" },
  { id: "pharmacy", name: "Bell Corner", kind: "Pharmacy", at: [10, 2], way: [[8, 5], [8, 3], [10, 3], [10, 2]], walk: 13, drive: 6, wait: 5, open: "until 19:00" },
]

export type Trouble = { id: string; words: string; go: string[]; advice: string; urgent?: boolean }

export const troubles: Trouble[] = [
  { id: "fever", words: "My child has a fever", go: ["childrens", "urgent", "hospital"], advice: "Bring water and something for them to hold. Tell the desk if they are under three months." },
  { id: "cut", words: "A cut that keeps bleeding", go: ["urgent", "hospital"], advice: "Press on it with a clean cloth the whole way there. Leave anything stuck in it alone." },
  { id: "ankle", words: "I twisted my ankle", go: ["urgent", "walkin", "hospital"], advice: "Canal Street has an X-ray until ten. Keep the foot up in the car." },
  { id: "tooth", words: "A tooth I cannot sleep with", go: ["dental", "urgent"], advice: "The dentist treats the pain today and books the rest." },
  { id: "rash", words: "A rash that is spreading", go: ["walkin", "pharmacy", "urgent"], advice: "A pharmacist looks first and sends you on if it needs a doctor. Take a photo now." },
  { id: "chest", words: "Pain in my chest", go: ["hospital"], advice: "Do not drive. Call 112 now and unlock your front door.", urgent: true },
]
