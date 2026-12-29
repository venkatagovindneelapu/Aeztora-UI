export type Payer = "us" | "customer"

export interface Cost {
  id: string
  name: string
  note: string
  quoted: number
  actual: number
  /** Who pays when it costs more than quoted. */
  payer: Payer
}

/** What the customer agreed to pay, in euros. */
export const price = 4620

export const costs: Cost[] = [
  { id: "freight", name: "Sea freight", note: "Two trailers, Saltvik to Tormouth", quoted: 2480, actual: 2480, payer: "us" },
  { id: "fuel", name: "Fuel surcharge", note: "Head seas, 1.9 t extra", quoted: 310, actual: 372, payer: "us" },
  { id: "plug", name: "Reefer power", note: "Two plugs, 20 hours", quoted: 180, actual: 201, payer: "customer" },
  { id: "cooler", name: "Spare cooler", note: "Trailer RT 2211, not in the quote", quoted: 0, actual: 240, payer: "us" },
  { id: "ports", name: "Port fees", note: "Saltvik and Tormouth", quoted: 305, actual: 305, payer: "us" },
  { id: "road", name: "Road transport", note: "At both ends, 58 km", quoted: 460, actual: 418, payer: "us" },
  { id: "wait", name: "Driver waiting", note: "2 h 10 at the fish hall", quoted: 0, actual: 98, payer: "customer" },
  { id: "customs", name: "Customs", note: "One declaration", quoted: 95, actual: 95, payer: "us" },
]

export const euro = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "EUR", maximumFractionDigits: 0 })

/** With a plus or a real minus sign in front. */
export const change = (value: number) => (value === 0 ? "€0" : `${value > 0 ? "+" : "−"}${euro(Math.abs(value))}`)
