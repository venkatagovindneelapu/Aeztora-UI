export interface Glaze {
  id: string
  name: string
  note: string
  heat: string
  /** Colours come from the theme, so the section follows a change of theme. */
  surface: string
  fill: string
}

/** Six glazes of one mug. The mug is a photo of a white one, printed over in the colour. */
export const glazes: Glaze[] = [
  { id: "ochre", name: "OCHRE", note: "Iron from a brick pit near Vejle. It breaks to brown at the rim, where the glaze runs thin.", heat: "1,240 °C", surface: "bg-chart-2", fill: "fill-chart-2" },
  { id: "rowan", name: "ROWAN", note: "The hardest one to get right. One kiln in five comes out brown and we keep those for ourselves.", heat: "1,225 °C", surface: "bg-chart-4", fill: "fill-chart-4" },
  { id: "fjord", name: "FJORD", note: "Cobalt, and very little of it. Half a gram colours a whole shelf of mugs.", heat: "1,260 °C", surface: "bg-chart-1", fill: "fill-chart-1" },
  { id: "patina", name: "PATINA", note: "Copper, cooled slowly over two nights. No two are the same green, so order a pair together.", heat: "1,235 °C", surface: "bg-chart-3", fill: "fill-chart-3" },
  { id: "heather", name: "HEATHER", note: "Manganese over a white slip. It looks grey before breakfast and purple in the sun.", heat: "1,250 °C", surface: "bg-chart-5", fill: "fill-chart-5" },
  { id: "chalk", name: "CHALK", note: "No colour at all, only ash and feldspar. Tea stains wash off it with cold water.", heat: "1,280 °C", surface: "bg-foreground", fill: "fill-foreground" },
]

export const price = 28
