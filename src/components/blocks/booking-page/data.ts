import { addDays, format } from "date-fns"

/** Parts of the drawn bike that a job works on. */
export type Part = "wheels" | "brakes" | "drive" | "frame"

export type Service = {
  id: string
  name: string
  text: string
  minutes: number
  price: number
  parts: Part[]
}

export const shop = {
  name: "Truewheel Workshop",
  place: "14 Canal Yard, Bristol",
  phone: "0117 496 0182",
  opens: 9 * 60,
  closes: 17 * 60 + 30,
}

export const services: Service[] = [
  { id: "check", name: "Safety check", text: "Every bolt, cable and tyre, with a written list of what comes next.", minutes: 30, price: 32, parts: ["frame"] },
  { id: "brakes", name: "Brake tune", text: "New cables or a bleed, pads set square, levers where your hands are.", minutes: 45, price: 48, parts: ["brakes"] },
  { id: "wheels", name: "Wheel truing", text: "Both wheels straight and round again, spokes brought up to tension.", minutes: 60, price: 54, parts: ["wheels"] },
  { id: "drive", name: "Chain and gears", text: "New chain, clean cassette, and gears that change on the first click.", minutes: 60, price: 66, parts: ["drive"] },
  { id: "full", name: "Full service", text: "Stripped, cleaned, greased and built up again. It leaves like new.", minutes: 180, price: 165, parts: ["wheels", "brakes", "drive", "frame"] },
]

/** The first day people can book. Work this out from the real date in your product. */
const FIRST = new Date(2027, 2, 8)

export type Day = { key: string; date: Date; open: boolean }

/** Two weeks from Monday to Saturday. The shop is closed on Wednesdays. */
export const days: Day[] = Array.from({ length: 13 }, (_, i) => addDays(FIRST, i))
  .filter((date) => date.getDay() !== 0)
  .map((date) => ({ key: format(date, "yyyy-MM-dd"), date, open: date.getDay() !== 3 }))

/** What is already taken, in minutes after midnight, per day of the list above. */
const taken: [from: number, to: number][][] = [
  [[540, 660], [840, 900]],
  [[540, 630], [840, 900]],
  [],
  [[600, 660], [720, 780], [960, 1050]],
  [[540, 1020]],
  [[540, 780], [870, 930]],
  [[570, 600], [900, 990]],
  [[540, 660]],
  [],
  [[690, 750], [810, 840]],
  [[540, 600], [660, 720], [900, 960]],
  [[540, 690]],
]

/** Start times where the whole job fits before the next one and before closing. */
export function timesOn(day: Day, minutes: number) {
  const index = days.indexOf(day)
  if (!day.open || index < 0) return []
  const times: number[] = []
  for (let start = shop.opens; start + minutes <= shop.closes; start += 30)
    if (taken[index].every(([from, to]) => start + minutes <= from || start >= to)) times.push(start)
  return times
}

export function clock(minutes: number) {
  const hour = Math.floor(minutes / 60)
  return `${hour % 12 || 12}:${`${minutes % 60}`.padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}`
}

export function length(minutes: number) {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return [hours && `${hours} hr`, rest && `${rest} min`].filter(Boolean).join(" ")
}

export const money = (amount: number) =>
  amount.toLocaleString("en-US", { style: "currency", currency: "GBP", maximumFractionDigits: 0 })

export type Details = { name: string; email: string; phone: string; bike: string; note: string }

export const noDetails: Details = { name: "", email: "", phone: "", bike: "", note: "" }

export type Booking = {
  service?: Service
  day?: Day
  time?: number
  details: Details
}
