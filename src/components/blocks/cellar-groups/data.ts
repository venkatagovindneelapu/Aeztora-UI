export type Lot = { id: string; cheese: string; room: string; maker: string; ready: string; made: string; wheels: number; kilos: number; price: number; turned: number }
export type Key = "room" | "cheese" | "maker" | "ready"

export const keys: Record<Key, string> = { room: "Room", cheese: "Cheese", maker: "Dairy", ready: "Ready" }
/* Kilos are per wheel, the price is per kilo, `turned` is days since the last turn. */
const row = (id: string, room: string, cheese: string, maker: string, made: string, ready: string, wheels: number, kilos: number, price: number, turned: number): Lot => ({ id, room, cheese, maker, made, ready, wheels, kilos, price, turned })

export const lots: Lot[] = [
  row("A-118", "North tunnel", "Hollow Blue", "Bracken Farm", "Jun 3", "Now", 14, 2.4, 26, 1),
  row("A-121", "North tunnel", "Hollow Blue", "Bracken Farm", "Aug 12", "This winter", 18, 2.4, 26, 3),
  row("A-130", "North tunnel", "Drover", "Upper Fold", "Feb 20", "Now", 9, 8, 19, 2),
  row("A-133", "North tunnel", "Drover", "Upper Fold", "May 8", "This winter", 12, 8, 19, 6),
  row("A-137", "North tunnel", "Ash Round", "Pippin Dairy", "Sep 1", "Now", 22, 0.9, 31, 1),
  row("B-204", "Deep room", "Old Drover", "Upper Fold", "Mar 2025", "Now", 7, 8.5, 34, 5),
  row("B-209", "Deep room", "Old Drover", "Upper Fold", "Sep 2025", "Next year", 11, 8.5, 34, 9),
  row("B-212", "Deep room", "Drover", "Bracken Farm", "Jan 14", "Now", 10, 8, 21, 4),
  row("B-215", "Deep room", "Hollow Blue", "Pippin Dairy", "Jul 19", "This winter", 16, 2.2, 27, 2),
  row("B-220", "Deep room", "Old Drover", "Bracken Farm", "Nov 2025", "Next year", 8, 8.5, 35, 8),
  row("C-302", "Gate cellar", "Ash Round", "Pippin Dairy", "Aug 25", "Now", 26, 0.9, 31, 2),
  row("C-306", "Gate cellar", "Ash Round", "Bracken Farm", "Sep 9", "This winter", 24, 0.9, 30, 1),
  row("C-311", "Gate cellar", "Hollow Blue", "Bracken Farm", "Sep 15", "Next year", 20, 2.4, 26, 7),
  row("C-314", "Gate cellar", "Drover", "Upper Fold", "Jun 30", "Next year", 13, 8, 19, 3),
]
/** Wheels want a turn at least once a week. */
export const LATE = 7

export const sums = (list: Lot[]) => ({
  wheels: list.reduce((sum, lot) => sum + lot.wheels, 0),
  kilos: list.reduce((sum, lot) => sum + lot.wheels * lot.kilos, 0),
  value: list.reduce((sum, lot) => sum + lot.wheels * lot.kilos * lot.price, 0),
  late: list.filter((lot) => lot.turned >= LATE).length,
})
export function groupBy(list: Lot[], key: Key) {
  const groups = new Map<string, Lot[]>()
  for (const lot of list) groups.set(lot[key], [...(groups.get(lot[key]) ?? []), lot])
  const order = ["Now", "This winter", "Next year"]
  return [...groups.entries()].sort(([a], [b]) => (key === "ready" ? order.indexOf(a) - order.indexOf(b) : a.localeCompare(b)))
}
export const kilos = (value: number) => Math.round(value).toLocaleString("en-US") + " kg"
export const money = (value: number) => "$" + Math.round(value).toLocaleString("en-US")
