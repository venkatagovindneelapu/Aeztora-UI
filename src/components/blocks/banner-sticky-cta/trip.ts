export interface Day {
  from: string
  to: string
  km: number
  hours: string
  text: string
  /** Height above the sea along the way, in metres, at nine even steps. */
  heights: number[]
}

export const days: Day[] = [
  { from: "Pontebello", to: "Malga Nera", km: 11.2, hours: "5 h", text: "Out of the village by the mill path. The last hour is larch wood, and the hut has a cold spring.", heights: [780, 900, 1060, 1180, 1120, 1240, 1380, 1490, 1460] },
  { from: "Malga Nera", to: "Sella Alta", km: 13.6, hours: "6 h", text: "Above the trees by eleven. Lunch at the shepherd’s wall, then a long easy traverse with the lake below.", heights: [1460, 1580, 1720, 1690, 1840, 1990, 2120, 2080, 2010] },
  { from: "Sella Alta", to: "Casera Lunga", km: 12.1, hours: "6 h", text: "The first pass. A chain helps you over ten steep metres, and everything after that is meadow.", heights: [2010, 2160, 2290, 2410, 2340, 2190, 2050, 1930, 1870] },
  { from: "Casera Lunga", to: "Bivacco Corvo", km: 14.8, hours: "7 h", text: "Down to the river, over the plank bridge and up again. Eight bunks tonight, all of them yours.", heights: [1870, 1760, 1690, 1810, 1980, 2130, 2260, 2290, 2240] },
  { from: "Bivacco Corvo", to: "Rifugio Tre Venti", km: 10.4, hours: "6 h", text: "The high day. Start in the dark, stand on Cima Serrata for the sun, be at the hut for soup.", heights: [2240, 2380, 2560, 2715, 2620, 2450, 2290, 2180, 2105] },
  { from: "Rifugio Tre Venti", to: "Malga Piccola", km: 13.9, hours: "5 h", text: "A soft one on purpose. Limestone, then wildflowers, then a cheese room you should not walk past.", heights: [2105, 2190, 2080, 1940, 1820, 1890, 1780, 1690, 1620] },
  { from: "Malga Piccola", to: "Serrata station", km: 15.7, hours: "5 h", text: "All downhill, through chestnuts, to a platform with a bar. The 16:12 waits for nobody.", heights: [1620, 1510, 1360, 1200, 1080, 930, 820, 710, 640] },
]

export const PRICE = 1240

export const starts = [
  { id: "june", name: "June 14", places: 5 },
  { id: "july", name: "July 5", places: 2 },
  { id: "august", name: "August 30", places: 9 },
]

export type Start = (typeof starts)[number]

export const totalKm = days.reduce((sum, day) => sum + day.km, 0)

/** Metres walked up and down in a day. */
export function climb({ heights }: Day) {
  let up = 0
  let down = 0
  heights.slice(1).forEach((height, i) => {
    const step = height - heights[i]
    if (step > 0) up += step
    else down -= step
  })
  return { up, down }
}

export const metres = (value: number) => `${value.toLocaleString("en-US")} m`

/** The scale of the whole walk. The space above the highest point is for its flag. */
const whole = { low: 400, high: 3250 }

/** 0 at the top of the drawing, 100 at the bottom. */
export const level = (height: number, { low, high } = whole) => Math.round((1 - (height - low) / (high - low)) * 1000) / 10

/** The ground of one day in a box of 100 by 100, as an area and as its top line. Alone, a day gets a scale of its own. */
export function ground({ heights }: Day, alone = false) {
  const scale = alone ? { low: Math.min(...heights) - 160, high: Math.max(...heights) + 20 } : whole
  const line = heights.map((height, i) => `${i ? "L" : "M"}${i * 12.5} ${level(height, scale)}`).join("")
  return { line, area: `${line}L100 100L0 100Z` }
}
