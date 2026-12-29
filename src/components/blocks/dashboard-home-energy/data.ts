/** One sunny day in September in a house with panels and a battery. Put the readings of your own meters in their place. */
export type ApplianceId = "wash" | "dishes" | "car"
export type Appliance = { id: ApplianceId; name: string; power: number; hours: number }

export const appliances: Appliance[] = [
  { id: "car", name: "Charge the car", power: 3.6, hours: 3 },
  { id: "wash", name: "Washing machine", power: 1.1, hours: 2 },
  { id: "dishes", name: "Dishwasher", power: 0.9, hours: 2 },
]
export type Starts = Record<ApplianceId, number>
export const usual: Starts = { car: 18, wash: 19, dishes: 20 }

const sun = [0, 0, 0, 0, 0, 0, 0.1, 0.6, 1.5, 2.7, 3.9, 4.8, 5.2, 5.1, 4.5, 3.6, 2.5, 1.3, 0.4, 0, 0, 0, 0, 0]
const base = [0.3, 0.3, 0.3, 0.3, 0.3, 0.4, 0.9, 1.2, 0.8, 0.5, 0.4, 0.5, 0.8, 0.5, 0.4, 0.4, 0.6, 1.1, 1.6, 1.4, 1.0, 0.8, 0.5, 0.4]

/** Dollars for a kilowatt-hour from the grid. Evenings cost more, and what you sell pays less. */
export const buyPrice = (hour: number) => (hour >= 17 && hour < 21 ? 0.42 : hour < 6 ? 0.16 : 0.27)
export const SELL = 0.08
export const BATTERY = { size: 9.6, power: 3.2, start: 1.6 }

export type Hour = {
  hour: number
  sun: number
  house: number
  /** Into the battery when above zero, out of it when below. */
  battery: number
  /** From the grid when above zero, sold to it when below. */
  grid: number
  /** Charge at the end of the hour, in kilowatt-hours. */
  charge: number
  cost: number
}

/** The house uses the sun first, then the battery, and only then the grid. */
export function playDay(starts: Starts): Hour[] {
  let charge = BATTERY.start
  return sun.map((made, hour) => {
    const running = appliances.filter((item) => hour >= starts[item.id] && hour < starts[item.id] + item.hours)
    const house = base[hour] + running.reduce((sum, item) => sum + item.power, 0)
    const spare = made - house
    const battery = spare > 0 ? Math.min(spare, BATTERY.power, BATTERY.size - charge) : -Math.min(-spare, BATTERY.power, charge)
    charge += battery
    const grid = -(spare - battery)
    return { hour, sun: made, house, battery, grid: Math.abs(grid) < 0.001 ? 0 : grid, charge, cost: grid > 0 ? grid * buyPrice(hour) : grid * SELL }
  })
}

export const total = (day: Hour[], read: (hour: Hour) => number) => day.reduce((sum, hour) => sum + read(hour), 0)
export const clock = (hour: number) => `${((hour + 11) % 12) + 1} ${hour % 24 < 12 ? "am" : "pm"}`
export const kw = (power: number) => `${Math.abs(power).toFixed(1)} kW`
