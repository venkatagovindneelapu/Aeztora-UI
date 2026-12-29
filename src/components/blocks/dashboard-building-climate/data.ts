/** An office block on a clear day in October. Put the sensors of your own building in their place. */
export type Floor = { id: string; name: string; tenant: string; seats: number; /** Glass on the south side, from 0 to 1. */ glass: number; /** Fresh air per person: under 1 is not enough. */ air: number; set: number }

export const floors: Floor[] = [
  { id: "7", name: "7", tenant: "Canteen and terrace", seats: 90, glass: 0.9, air: 1.1, set: 21 },
  { id: "6", name: "6", tenant: "Pilar & Dean, architects", seats: 42, glass: 0.95, air: 0.9, set: 22 },
  { id: "5", name: "5", tenant: "Meeting floor", seats: 74, glass: 0.6, air: 0.55, set: 21.5 },
  { id: "4", name: "4", tenant: "Kestrel Insurance", seats: 66, glass: 0.55, air: 0.85, set: 21.5 },
  { id: "3", name: "3", tenant: "Kestrel Insurance", seats: 70, glass: 0.5, air: 0.85, set: 21.5 },
  { id: "2", name: "2", tenant: "Lark Radio", seats: 38, glass: 0.3, air: 1, set: 20.5 },
  { id: "1", name: "1", tenant: "Dentist and physio", seats: 24, glass: 0.25, air: 1.2, set: 22 },
  { id: "0", name: "G", tenant: "Lobby and bike shop", seats: 30, glass: 0.7, air: 1.6, set: 20 },
]

export const COMFORT = { low: 20, high: 24, air: 1000 }
export const hours = Array.from({ length: 24 }, (_, i) => i)

const presence = [0, 0, 0, 0, 0, 0, 0.03, 0.18, 0.58, 0.86, 0.94, 0.92, 0.7, 0.8, 0.93, 0.9, 0.76, 0.42, 0.16, 0.06, 0.03, 0.01, 0, 0]
const lunch = [0, 0, 0, 0, 0, 0, 0.05, 0.12, 0.14, 0.2, 0.28, 0.72, 0.98, 0.86, 0.3, 0.22, 0.15, 0.1, 0.04, 0, 0, 0, 0, 0]
export const outside = (hour: number) => 9.5 + 5.5 * Math.sin(((hour - 9) / 24) * 2 * Math.PI)
/** How high the sun stands, from 0 at the horizon to 1. */
export const sunHeight = (hour: number) => Math.max(0, Math.sin(((hour - 6.5) / 11.5) * Math.PI))

export type Reading = { warm: number; air: number; people: number; power: number }

export function read(floor: Floor, set: number, hour: number): Reading {
  const people = Math.round(floor.seats * (floor.id === "7" ? lunch : presence)[hour])
  const sun = sunHeight(hour) * floor.glass
  // Rooms are kept cooler at night and need until nine to be warm again.
  const night = hour < 6 || hour > 20 ? 2.6 : hour < 9 ? (9 - hour) * 0.8 : 0
  const warm = set - night + sun * 3.1 * Math.min(1, Math.max(0, hour - 9) / 5) + (people / floor.seats) * 0.7
  const before = Math.round(floor.seats * (floor.id === "7" ? lunch : presence)[Math.max(0, hour - 1)])
  const air = 430 + (((people + before) / 2 / floor.seats) * 480) / floor.air
  // Heating against the cold outside, cooling against the sun.
  const heating = Math.max(0, set - night - outside(hour) - sun * 5) * 1.05
  const cooling = Math.max(0, sun * 9 + outside(hour) - set + 3) * 0.9
  return { warm: Math.round(warm * 10) / 10, air: Math.round(air / 10) * 10, people, power: Math.round((heating + cooling + people * 0.09) * 10) / 10 }
}

export type Trouble = "warm" | "cold" | "air"
export function trouble({ warm, air, people }: Reading): Trouble | null {
  if (people < 3) return null
  if (warm > COMFORT.high) return "warm"
  if (warm < COMFORT.low) return "cold"
  return air > COMFORT.air ? "air" : null
}
export const troubleWords: Record<Trouble, string> = { warm: "Too warm", cold: "Too cold", air: "Stale air" }

/** Grey when it is right, amber when it is warm, blue when it is cold. */
export function tint(warm: number) {
  const off = warm - 21.7
  const share = Math.round(Math.min(1, Math.max(0, Math.abs(off) - 0.4) / 2.6) * 92)
  return `color-mix(in oklab, var(${off > 0 ? "--chart-2" : "--chart-1"}) ${share}%, color-mix(in oklab, var(--foreground) 16%, var(--background)))`
}

export const count = (people: number) => (people === 1 ? "one person" : `${people} people`)
export const clock = (hour: number) => `${((hour + 11) % 12) + 1} ${hour < 12 ? "am" : "pm"}`
export const degrees = (value: number) => `${value.toFixed(1)}°`
