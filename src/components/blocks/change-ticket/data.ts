/** Sample booking on a night ferry. Prices are for one person, cabins are for all of you. */
export const sailings = [
  { id: "thu", day: "Thu 24 June", fare: 58 },
  { id: "fri", day: "Fri 25 June", fare: 79 },
  { id: "sat", day: "Sat 26 June", fare: 84 },
  { id: "sun", day: "Sun 27 June", fare: 61 },
  { id: "mon", day: "Mon 28 June", fare: 49 },
]
export const cabins = [
  { id: "seat", name: "Sleeping chair", price: 0, sleeps: 6 },
  { id: "inside", name: "Inside cabin", price: 68, sleeps: 4 },
  { id: "window", name: "Cabin with a window", price: 112, sleeps: 2 },
]
export type Trip = { sailing: string; people: number; cabin: string }
export const old: Trip = { sailing: "fri", people: 2, cabin: "inside" }

export const priceOf = (trip: Trip) => sailings.find((item) => item.id === trip.sailing)!.fare * trip.people + cabins.find((item) => item.id === trip.cabin)!.price

/** What comes back when you cancel this many days before. */
export const rules = [
  { from: 14, back: 100 },
  { from: 7, back: 75 },
  { from: 2, back: 40 },
  { from: 0, back: 0 },
]
export const DAYS = 21
export const backAt = (days: number) => rules.find((rule) => days >= rule.from)!.back
