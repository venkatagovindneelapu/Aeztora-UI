export type Satellite = {
  id: string
  name: string
  orbit: string
  /** Where it comes up and goes down, in degrees from north. */
  rise: number
  set: number
  /** The highest point of the pass: degrees above the horizon, and in which direction. */
  top: { up: number; toward: number }
  /** Seconds until the next pass. */
  next: number
  /** The most minutes one pass can give. */
  minutes: number
}

export const satellites: Satellite[] = [
  { id: "kestrel", name: "Kestrel 2", orbit: "540 km", rise: 204, set: 22, top: { up: 58, toward: 292 }, next: 221, minutes: 9 },
  { id: "moth", name: "Moth 1", orbit: "610 km", rise: 318, set: 128, top: { up: 31, toward: 44 }, next: 1064, minutes: 11 },
  { id: "anvil", name: "Anvil 7", orbit: "480 km", rise: 96, set: 268, top: { up: 74, toward: 182 }, next: 2538, minutes: 7 },
]

export const pricePerMinute = 4

/** Four dishes at each place, from north to south. */
export const places = [
  "Longyearbyen", "Kiruna", "Inuvik", "Reykjavik", "Lerwick", "Riga", "Punta Umbria", "Heraklion",
  "Kona", "Nouadhibou", "Quito", "Malindi", "Darwin", "Windhoek", "Dunedin", "Ushuaia",
]

/** f: free, b: busy, y: yours. One letter per dish, four per place. */
export const dishes = "fbffffbfffyfbfffffbbfffffbffffffbffffbfffffbffffffyffffbbfffffff"

/** Terabytes brought down in every half hour of the last day. */
export const downloads = [
  0.14, 0.17, 0.12, 0.09, 0.16, 0.22, 0.31, 0.28, 0.19, 0.15, 0.21, 0.34, 0.42, 0.39, 0.27, 0.2,
  0.18, 0.26, 0.37, 0.48, 0.44, 0.3, 0.23, 0.19, 0.25, 0.33, 0.29, 0.21, 0.16, 0.2, 0.32, 0.46,
  0.51, 0.4, 0.28, 0.22, 0.17, 0.24, 0.35, 0.43, 0.38, 0.26, 0.2, 0.15, 0.19, 0.27, 0.36, 0.41,
]
