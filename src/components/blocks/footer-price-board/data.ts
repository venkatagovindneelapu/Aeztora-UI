export interface Region {
  city: string
  code: string
  /** Dollars for one machine of two cores, for an hour. */
  price: number
  /** Change since yesterday, in percent. */
  change: number
  /** Grams of carbon for the same hour. */
  carbon: number
  line: number[]
}

/** Sample prices. Fill this from your own feed. */
export const regions: Region[] = [
  { city: "Oslo", code: "north-1", price: 0.0384, change: -2.1, carbon: 3, line: [44, 43, 45, 42, 41, 42, 40, 39, 40, 38] },
  { city: "Dublin", code: "west-1", price: 0.0462, change: 0.4, carbon: 41, line: [45, 46, 45, 47, 46, 45, 46, 46, 46, 46] },
  { city: "Frankfurt", code: "central-2", price: 0.0518, change: 1.8, carbon: 58, line: [47, 48, 48, 49, 50, 49, 50, 51, 51, 52] },
  { city: "Ohio", code: "us-east-3", price: 0.0416, change: -0.6, carbon: 72, line: [42, 42, 43, 42, 42, 41, 42, 42, 42, 42] },
  { city: "Oregon", code: "us-west-2", price: 0.0421, change: -1.2, carbon: 19, line: [45, 44, 44, 43, 44, 43, 43, 42, 43, 42] },
  { city: "São Paulo", code: "south-1", price: 0.0634, change: 3.2, carbon: 14, line: [57, 58, 57, 59, 60, 60, 61, 62, 61, 63] },
  { city: "Singapore", code: "asia-4", price: 0.0541, change: 0.9, carbon: 84, line: [52, 53, 53, 52, 53, 54, 53, 54, 54, 54] },
  { city: "Sydney", code: "oceania-1", price: 0.0573, change: -0.3, carbon: 96, line: [58, 57, 58, 58, 57, 58, 57, 57, 57, 57] },
]

export const cores = [2, 8, 32]

export const links = [
  { title: "Product", items: [{ label: "Cost map", href: "#product" }, { label: "Dashboard", href: "#app" }, { label: "Prices", href: "#pricing" }] },
  { title: "Learn", items: [{ label: "Documentation", href: "#docs" }, { label: "A year at Tidemill Hotels", href: "#customers" }, { label: "Start here", href: "#home" }] },
]
