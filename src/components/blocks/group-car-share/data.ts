export type Seat = { x: number; y: number }
export type Car = { id: string; name: string; from: string; leaves: string; note: string; driver: string; tone: string; seats: number; riders: (string | null)[] }

/** Where people sit, in percent of the car seen from above. The driver sits in front on the right. */
export const layouts: Record<number, { driver: Seat; seats: Seat[]; long: boolean }> = {
  4: { driver: { x: 68, y: 43 }, seats: [{ x: 32, y: 43 }, { x: 32, y: 67 }, { x: 68, y: 67 }], long: false },
  5: { driver: { x: 68, y: 42 }, seats: [{ x: 32, y: 42 }, { x: 24, y: 67 }, { x: 50, y: 67 }, { x: 76, y: 67 }], long: false },
  7: { driver: { x: 68, y: 33 }, seats: [{ x: 32, y: 33 }, { x: 24, y: 55 }, { x: 50, y: 55 }, { x: 76, y: 55 }, { x: 32, y: 78 }, { x: 68, y: 78 }], long: true },
}

export const you = "Solveig"

export const firstCars: Car[] = [
  { id: "van", name: "The choir bus", from: "Tram depot, Eastgate", leaves: "Friday 16:15", note: "Room for tents on the roof. We sing.", driver: "Tomas", tone: "text-chart-3", seats: 7, riders: ["Lena", "Okke", "Wanjiru", null, "Reto", null] },
  { id: "red", name: "Little red", from: "Outside the library", leaves: "Friday 17:30", note: "Small bags only, please.", driver: "Henrietta", tone: "text-chart-4", seats: 4, riders: ["Ivo", null, null] },
  { id: "wagon", name: "The dog car", from: "Mill bridge", leaves: "Saturday 7:00", note: "Biscuit takes the middle seat. He is kind.", driver: "Calum", tone: "text-chart-2", seats: 5, riders: ["Nadia", null, "Biscuit", null] },
]

export const yourCar: Car = { id: "yours", name: "Your car", from: "Your own door", leaves: "Friday 18:00", note: "Change the time and the place in the group.", driver: you, tone: "text-chart-1", seats: 5, riders: [null, null, null, null] }

export const waitingAtFirst = [you, "Uma", "Leif", "Ximena", "Desmond"]
