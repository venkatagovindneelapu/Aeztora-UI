/** Every sample photo is 4 by 3. */
export const PHOTO_RATIO = 4 / 3

export interface Point {
  x: number
  y: number
}

export interface Photo {
  name: string
  alt: string
  /** What must stay in the picture, and where it is: left, top, width and height from 0 to 1. */
  subject: string
  box: [number, number, number, number]
}

// Sample photos. Put your own in their place.
export const photos: Photo[] = [
  { name: "island", alt: "A lit lighthouse on a cliff under a night sky", subject: "The lighthouse", box: [0.68, 0.12, 0.11, 0.45] },
  { name: "lamp-desk", alt: "A black desk lamp shining over a laptop on a white desk", subject: "The lamp", box: [0.7, 0.26, 0.22, 0.42] },
  { name: "pine-2", alt: "The moon in a blue evening sky above red pines", subject: "The moon", box: [0.24, 0.24, 0.18, 0.24] },
  { name: "sail-3", alt: "A two-masted ship in front of a low orange sun", subject: "The ship", box: [0.26, 0.1, 0.44, 0.78] },
  { name: "lighthouse", alt: "A white lighthouse on a dark rocky coast in bad weather", subject: "The lighthouse", box: [0.9, 0.24, 0.08, 0.34] },
]

export interface Format {
  id: string
  name: string
  size: string
  ratio: number
}

export const formats = {
  banner: { id: "banner", name: "Banner", size: "1500 × 500", ratio: 3 },
  story: { id: "story", name: "Story", size: "1080 × 1920", ratio: 9 / 16 },
  square: { id: "square", name: "Square", size: "1080 × 1080", ratio: 1 },
  wide: { id: "wide", name: "Video", size: "1280 × 720", ratio: 16 / 9 },
  portrait: { id: "portrait", name: "Portrait", size: "1080 × 1350", ratio: 4 / 5 },
} satisfies Record<string, Format>

export const list: Format[] = Object.values(formats)

export const middle: Point = { x: 0.5, y: 0.5 }

export const centre = ({ box: [x, y, w, h] }: Photo): Point => ({ x: x + w / 2, y: y + h / 2 })

const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), max)

/** The part of the photo a format shows: as large as it can be, with the point as near to the middle as the edges allow. */
export function crop(ratio: number, point: Point) {
  const width = Math.min(1, ratio / PHOTO_RATIO)
  const height = Math.min(1, PHOTO_RATIO / ratio)
  return { width, height, left: clamp(point.x - width / 2, 1 - width), top: clamp(point.y - height / 2, 1 - height) }
}

/** Is the whole subject inside the crop? A hair of tolerance keeps the edges fair. */
export function keeps(ratio: number, point: Point, { box: [x, y, w, h] }: Photo) {
  const cut = crop(ratio, point)
  const hair = 0.01
  return x >= cut.left - hair && y >= cut.top - hair && x + w <= cut.left + cut.width + hair && y + h <= cut.top + cut.height + hair
}
