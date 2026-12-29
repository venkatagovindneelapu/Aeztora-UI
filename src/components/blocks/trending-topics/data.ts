/** Sample photos. Put your own in their place. */
export type Range = "day" | "week" | "month"
export const ranges: { id: Range; name: string }[] = [
  { id: "day", name: "Today" },
  { id: "week", name: "Week" },
  { id: "month", name: "Month" },
]

export interface Trend {
  name: string
  why: string
  photos: string[]
  /** Posts per step of the range, oldest first. */
  counts: Record<Range, number[]>
  /** Posts in the same range before this one. */
  before: Record<Range, number>
}

export const trends: Trend[] = [
  { name: "First light", why: "Sunrise is at 6:12 and the sky is clear until noon", photos: ["ridge", "sail-3", "house-2"], counts: { day: [4, 9, 31, 48, 22, 12, 9, 7], week: [38, 41, 52, 60, 88, 71, 62], month: [180, 240, 310, 412] }, before: { day: 81, week: 340, month: 1010 } },
  { name: "Boat repair", why: "The boat club turns a hull on Saturday", photos: ["hull", "brush", "tide-boats"], counts: { day: [2, 3, 6, 11, 14, 19, 26, 32], week: [22, 26, 31, 30, 38, 54, 62], month: [120, 160, 190, 263] }, before: { day: 44, week: 171, month: 690 } },
  { name: "Wood firing", why: "Three kilns were lit this week", photos: ["speckled-mug", "workshop", "bowl"], counts: { day: [3, 4, 6, 8, 7, 9, 8, 7], week: [19, 24, 40, 33, 27, 25, 20], month: [140, 210, 260, 188] }, before: { day: 60, week: 162, month: 650 } },
  { name: "Cold water", why: "Lake Varrin is down to nine degrees", photos: ["lake", "wave", "fjord"], counts: { day: [12, 18, 15, 9, 6, 5, 4, 3], week: [30, 28, 34, 41, 36, 22, 18], month: [260, 290, 240, 209] }, before: { day: 88, week: 236, month: 1104 } },
  { name: "Sunday loaves", why: "Most ovens are lit between seven and nine", photos: ["bread", "bread-board", "tins"], counts: { day: [1, 2, 4, 5, 6, 6, 7, 5], week: [12, 14, 13, 18, 26, 47, 103], month: [220, 231, 228, 233] }, before: { day: 30, week: 218, month: 871 } },
]
