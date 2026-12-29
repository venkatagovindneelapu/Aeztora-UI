/** Two high waters a day, twelve hours and twenty-five minutes apart. Sample numbers, not for sailing. */
export interface Harbour {
  id: string
  name: string
  /** The hour of the first high water. */
  high: number
  /** Middle height and how far it goes up and down, in metres. */
  middle: number
  swing: number
}

export const HARBOURS: Harbour[] = [
  { id: "harra", name: "Port Harra", high: 1.9, middle: 2.7, swing: 1.8 },
  { id: "skerries", name: "Outer Skerries", high: 1.2, middle: 2.3, swing: 1.4 },
  { id: "kell", name: "Kell Point", high: 2.6, middle: 3.1, swing: 2.3 },
  { id: "sandhaven", name: "Sandhaven", high: 3.4, middle: 2.2, swing: 1.6 },
]

const TURN = 12.42
export const TOP = 5.6

export const height = ({ high, middle, swing }: Harbour, hour: number) => middle + swing * Math.cos((2 * Math.PI * (hour - high)) / TURN)

export const rising = ({ high }: Harbour, hour: number) => (((hour - high) % TURN) + TURN) % TURN > TURN / 2

/** High and low waters of the day. */
export const turns = (harbour: Harbour) =>
  [0, 1, 2, 3].map((i) => ({ hour: harbour.high + (i * TURN) / 2, high: i % 2 === 0 })).filter((turn) => turn.hour < 24)

export function writeHour(hour: number) {
  const minutes = Math.round(hour * 60) % 1440
  const h = Math.floor(minutes / 60)
  return `${h % 12 || 12}:${String(minutes % 60).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`
}

/** The curve in a view of 1200 by 160. */
export function curve(harbour: Harbour) {
  return Array.from({ length: 97 }, (_, i) => {
    const hour = i / 4
    return `${i ? "L" : "M"}${(hour * 50).toFixed(0)} ${(160 - (height(harbour, hour) / TOP) * 160).toFixed(1)}`
  }).join("")
}
