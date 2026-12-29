/** The colours come from the theme, so they fit light and dark. Swap in your own paints. */
export const paints = [
  { id: "sound", name: "Ness Sound", wall: "fill-chart-1", chip: "bg-chart-1" },
  { id: "rust", name: "Slipway", wall: "fill-chart-2", chip: "bg-chart-2" },
  { id: "kelp", name: "Kelp", wall: "fill-chart-3", chip: "bg-chart-3" },
  { id: "buoy", name: "Buoy", wall: "fill-chart-4", chip: "bg-chart-4" },
  { id: "dusk", name: "Heather", wall: "fill-chart-5", chip: "bg-chart-5" },
]

/** One litre covers eleven square metres. */
const SPREAD = 11
export const DOOR = 1.9
export const WINDOW = 1.6

export type Tin = { litres: number; price: number }
const tins: Tin[] = [
  { litres: 5, price: 74 },
  { litres: 2.5, price: 42 },
  { litres: 1, price: 21 },
]

export type Room = { width: number; depth: number; height: number; doors: number; windows: number; coats: number }

export function paintFor(room: Room) {
  const walls = 2 * (room.width + room.depth) * room.height
  const area = Math.max(0, walls - room.doors * DOOR - room.windows * WINDOW)
  const litres = (area * room.coats) / SPREAD
  return { area, litres, tins: cheapest(litres) }
}

/** Tries every mix of tins that holds enough and keeps the cheapest one. */
function cheapest(litres: number): Tin[] {
  let best: Tin[] = []
  let price = Infinity
  const most = Math.ceil(litres / 5)
  for (let big = 0; big <= most; big++)
    for (let half = 0; half <= 2; half++)
      for (let small = 0; small <= 2; small++) {
        if (big * 5 + half * 2.5 + small < litres - 0.001) continue
        const mix = [...Array(big).fill(tins[0]), ...Array(half).fill(tins[1]), ...Array(small).fill(tins[2])] as Tin[]
        const cost = mix.reduce((sum, tin) => sum + tin.price, 0)
        if (cost < price) {
          price = cost
          best = mix
        }
      }
  return best
}

export const write = (value: number, decimals = 1) => value.toLocaleString("en-US", { maximumFractionDigits: decimals })
