export type Round = {
  id: string
  name: string
  unit: string
  /** True when the lower number wins. */
  low?: boolean
  ours: number
  halden: number
  corvo: number
}

export const us = "Fernway 4"
export const rivals = [
  { id: "halden", name: "Halden C2" },
  { id: "corvo", name: "Corvo Lite" },
] as const
export type RivalId = (typeof rivals)[number]["id"]

export const rounds: Round[] = [
  { id: "range", name: "Range on one charge", unit: "km", ours: 95, halden: 80, corvo: 55 },
  { id: "weight", name: "Weight", unit: "kg", low: true, ours: 23.4, halden: 21.1, corvo: 14.8 },
  { id: "brakes", name: "Stop from 25 km/h in rain", unit: "m", low: true, ours: 5.1, halden: 5.9, corvo: 7.4 },
  { id: "price", name: "Price", unit: "€", low: true, ours: 2890, halden: 2490, corvo: 1990 },
  { id: "charge", name: "Charge to 80%", unit: "h", low: true, ours: 2.4, halden: 3.5, corvo: 2.1 },
  { id: "load", name: "Carries", unit: "kg", ours: 160, halden: 140, corvo: 110 },
  { id: "hill", name: "Steepest hill", unit: "%", ours: 18, halden: 16, corvo: 9 },
  { id: "warranty", name: "Warranty", unit: "years", ours: 6, halden: 2, corvo: 3 },
  { id: "hall", name: "Length in the hall", unit: "cm", low: true, ours: 182, halden: 176, corvo: 158 },
  { id: "noise", name: "Motor noise", unit: "dB", low: true, ours: 41, halden: 46, corvo: 38 },
  { id: "parts", name: "Spare parts kept for", unit: "years", ours: 15, halden: 7, corvo: 5 },
  { id: "light", name: "Front light", unit: "lux", ours: 80, halden: 100, corvo: 40 },
]

export const write = (value: number, unit: string) =>
  unit === "€" ? `€${value.toLocaleString("en-US")}` : `${value.toLocaleString("en-US")} ${unit}`

export const weWin = (round: Round, rival: RivalId) => (round.low ? round.ours < round[rival] : round.ours > round[rival])
