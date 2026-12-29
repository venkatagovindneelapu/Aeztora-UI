import { samplePhoto } from "@/lib/sample-photos"

/** Sample photos of things a child can name. Put your own in their place. */
export const pictures = [
  { id: "lemons", name: "Lemons", src: samplePhoto("still-3") },
  { id: "boat", name: "Boat", src: samplePhoto("sail-1") },
  { id: "moon", name: "Moon", src: samplePhoto("moon") },
  { id: "tent", name: "Tent", src: samplePhoto("tent") },
  { id: "teapot", name: "Teapot", src: samplePhoto("teapot") },
  { id: "flowers", name: "Flowers", src: samplePhoto("still-4") },
  { id: "bread", name: "Bread", src: samplePhoto("bread") },
  { id: "wave", name: "Wave", src: samplePhoto("wave") },
  { id: "box", name: "Box", src: samplePhoto("box") },
]
export type Picture = (typeof pictures)[number]
export const pictureOf = (id: string) => pictures.find((one) => one.id === id)

/** A sample class. The order of the pictures is checked by your server, not in the page. */
export const pupils = [
  { name: "Mila", tone: "bg-chart-1", key: ["boat", "moon", "bread"] },
  { name: "Otis", tone: "bg-chart-2", key: ["tent", "wave", "lemons"] },
  { name: "Amara", tone: "bg-chart-3", key: ["flowers", "teapot", "boat"] },
  { name: "Jun", tone: "bg-chart-4", key: ["moon", "box", "tent"] },
  { name: "Carys", tone: "bg-chart-5", key: ["bread", "lemons", "wave"] },
  { name: "Teodor", tone: "bg-chart-1", key: ["box", "boat", "flowers"] },
]

export const today = [
  { time: "9:00", what: "Reading corner" },
  { time: "10:15", what: "Playground" },
  { time: "10:45", what: "Numbers with Ms Hart" },
]
