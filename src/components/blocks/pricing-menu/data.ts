import { samplePhoto } from "@/lib/sample-photos"

export type Dish = { id: string; name: string; note: string; price: number; photo: string; alt: string; /** Which part of the photo stays in view. */ focus?: string }
export type Course = { name: string; dishes: Dish[] }

// Sample photos. Put your own in their place.
export const courses: Course[] = [
  {
    name: "To begin",
    dishes: [
      { id: "bread", name: "Sourdough and brown butter", note: "Baked at five the same day", price: 7, photo: samplePhoto("bread"), alt: "Half a loaf of dark crusted sourdough in paper" },
      { id: "lemons", name: "Raw fennel, lemon, sea salt", note: "Cut at the table", price: 11, photo: samplePhoto("still-3"), alt: "A white bowl full of lemons" },
    ],
  },
  {
    name: "From the fire",
    dishes: [
      { id: "garden", name: "Asparagus and lettuce hearts", note: "From our garden, grilled over oak", price: 26, photo: samplePhoto("bread-board"), alt: "Asparagus, lettuce and tomatoes around a round wooden board", focus: "92% 50%" },
      { id: "whole", name: "Whatever the kitchen has", note: "One large dish for everyone", price: 34, photo: samplePhoto("kitchen"), alt: "A quiet kitchen with open shelves and grey cupboards" },
    ],
  },
  {
    name: "To end",
    dishes: [
      { id: "tart", name: "Lemon tart, burnt top", note: "With sour cream", price: 9, photo: samplePhoto("still-2"), alt: "Lemons on a pale wooden plate" },
      { id: "coffee", name: "Filter coffee", note: "Poured slowly, one pot for four", price: 5, photo: samplePhoto("pour"), alt: "Coffee poured into a white cup" },
      { id: "tea", name: "Black tea from the clay pot", note: "Refilled as long as you stay", price: 6, photo: samplePhoto("teapot"), alt: "A brown clay teapot on a wooden tray" },
    ],
  },
]

export const evenings = [
  { name: "Short", dishes: ["bread", "garden"] },
  { name: "Long", dishes: ["bread", "garden", "tart", "coffee"] },
  { name: "All night", dishes: ["bread", "lemons", "garden", "whole", "tart", "coffee", "tea"] },
]

/** The room costs this much for a small table, and nothing from this many guests on. */
export const ROOM = { price: 120, freeFrom: 12 }
