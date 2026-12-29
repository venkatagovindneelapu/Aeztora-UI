/** Everything that can be changed. The section itself is drawn with these values. */
export type Look = {
  corner: number
  gap: number
  line: number
  accent: "brand" | "chart-2" | "chart-3" | "chart-4" | "chart-5"
  weight: number
  size: number
  height: "flat" | "raised" | "floating" | "overlay"
  align: "left" | "center"
  light: boolean
}

export const first: Look = { corner: 0, gap: 12, line: 1, accent: "brand", weight: 600, size: 20, height: "raised", align: "left", light: true }

/** A look to jump to, so the first press already shows how far it goes. */
export const looks: { name: string; look: Look }[] = [
  { name: "Workshop", look: first },
  { name: "Playroom", look: { corner: 22, gap: 16, line: 0, accent: "chart-4", weight: 700, size: 22, height: "overlay", align: "center", light: true } },
  { name: "Archive", look: { corner: 2, gap: 0, line: 1, accent: "chart-2", weight: 400, size: 24, height: "flat", align: "left", light: false } },
]

export const accents = [
  { id: "brand", name: "Blue", chip: "bg-brand" },
  { id: "chart-2", name: "Amber", chip: "bg-chart-2" },
  { id: "chart-3", name: "Teal", chip: "bg-chart-3" },
  { id: "chart-4", name: "Red", chip: "bg-chart-4" },
  { id: "chart-5", name: "Violet", chip: "bg-chart-5" },
] as const

export const heights = [
  { id: "flat", name: "Flat", shadow: "none" },
  { id: "raised", name: "Low", shadow: "var(--layer-raised)" },
  { id: "floating", name: "Mid", shadow: "var(--layer-floating)" },
  { id: "overlay", name: "High", shadow: "var(--layer-overlay)" },
] as const

export const code = (look: Look) => `corner ${look.corner}
gap ${look.gap}
line ${look.line}
accent ${accents.find((item) => item.id === look.accent)!.name.toLowerCase()}
title ${look.weight} ${look.size}
height ${look.height}`
