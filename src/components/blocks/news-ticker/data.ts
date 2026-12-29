export interface Moment {
  /** Minutes after midnight, so the line can place it. */
  at: number
  time: string
  headline: string
}

/** The last one is the newest. */
export const moments: Moment[] = [
  { at: 275, time: "04:35", headline: "Brenna Rose arrives at dead low water and turns back to sea" },
  { at: 380, time: "06:20", headline: "Waves come over the Long Arm. Fish Street is closed" },
  { at: 445, time: "07:25", headline: "Gust of 71 knots at Stack Point, the strongest since 2013" },
  { at: 520, time: "08:40", headline: "Lifeboat leaves with a doctor for a passenger on board" },
  { at: 582, time: "09:42", headline: "Pilot goes out. The ferry will try to enter at high water" },
]

export const START = 240
export const END = 648
export const nextEvent = { time: "10:48", label: "High water" }
