export type Stop = {
  name: string
  /** Working days lost before this stop is done. */
  days: number
  /** Kept stops stay on the straight line. */
  kept?: string
}

/** How a new laptop used to arrive, counted at one company of 140 people. */
export const stops: Stop[] = [
  { name: "You ask", days: 0, kept: "You pick one" },
  { name: "Find the form", days: 1 },
  { name: "Finance asks which budget", days: 3 },
  { name: "Back to your manager", days: 2 },
  { name: "Manager signs", days: 1, kept: "Manager says yes" },
  { name: "Wait for Thursday", days: 4 },
  { name: "Get three quotes", days: 5 },
  { name: "The cheapest is sold out", days: 2 },
  { name: "Buyer is on leave", days: 6 },
  { name: "Somebody orders it", days: 1 },
  { name: "It arrives", days: 1, kept: "It arrives" },
]

export type Point = [x: number, y: number]
export type Shape = {
  width: number
  height: number
  /** The tangled thread. Points with a stop carry its number. */
  knot: { at: Point; stop?: number; side?: "top" | "bottom" | "left" | "right" }[]
  line: { from: Point; to: Point }
}

/** Wide screens: from left to right. */
export const wide: Shape = {
  width: 1200,
  height: 430,
  line: { from: [70, 215], to: [1130, 215] },
  knot: [
    { at: [70, 215], stop: 0, side: "bottom" },
    { at: [170, 120] },
    { at: [270, 70], stop: 1, side: "top" },
    { at: [350, 190] },
    { at: [255, 310], stop: 2, side: "bottom" },
    { at: [180, 240] },
    { at: [330, 130] },
    { at: [470, 95], stop: 3, side: "top" },
    { at: [540, 210] },
    { at: [455, 330], stop: 4, side: "bottom" },
    { at: [400, 220] },
    { at: [560, 130] },
    { at: [670, 70], stop: 5, side: "top" },
    { at: [730, 200] },
    { at: [640, 320], stop: 6, side: "bottom" },
    { at: [580, 260] },
    { at: [720, 150] },
    { at: [850, 110], stop: 7, side: "top" },
    { at: [900, 230] },
    { at: [830, 345], stop: 8, side: "bottom" },
    { at: [770, 260] },
    { at: [930, 160] },
    { at: [1030, 90], stop: 9, side: "top" },
    { at: [1080, 170] },
    { at: [1000, 215], stop: 10, side: "bottom" },
  ],
}

/** Phones: from top to bottom. */
export const tall: Shape = {
  width: 360,
  height: 620,
  line: { from: [40, 30], to: [40, 590] },
  knot: [
    { at: [40, 30], stop: 0, side: "right" },
    { at: [120, 70] },
    { at: [70, 105], stop: 1, side: "right" },
    { at: [20, 80] },
    { at: [60, 160], stop: 2, side: "right" },
    { at: [130, 190] },
    { at: [75, 215], stop: 3, side: "right" },
    { at: [20, 195] },
    { at: [55, 268], stop: 4, side: "right" },
    { at: [135, 295] },
    { at: [80, 322], stop: 5, side: "right" },
    { at: [22, 300] },
    { at: [60, 375], stop: 6, side: "right" },
    { at: [128, 400] },
    { at: [78, 428], stop: 7, side: "right" },
    { at: [20, 408] },
    { at: [55, 480], stop: 8, side: "right" },
    { at: [130, 505] },
    { at: [75, 532], stop: 9, side: "right" },
    { at: [24, 515] },
    { at: [45, 575], stop: 10, side: "right" },
  ],
}

/** How far the thread is pulled when this stop slips off. Kept stops never do. */
export const slipsAt = (stop: number) => {
  const loose = stops.map((item, at) => (item.kept ? -1 : at)).filter((at) => at >= 0)
  return stops[stop].kept ? 2 : ((loose.indexOf(stop) + 1) / loose.length) * 0.86
}
