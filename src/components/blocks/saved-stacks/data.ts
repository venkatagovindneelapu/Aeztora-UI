// Sample photos. Put your own in their place.
export type Print = { id: string; photo: string; title: string; by: string; stack: string | null }

export const firstStacks = [
  { id: "cabin", name: "A cabin one day" },
  { id: "water", name: "On the water" },
  { id: "table", name: "For the table" },
  { id: "high", name: "High up" },
]

export const firstPrints: Print[] = [
  { id: "p1", photo: "cabin", title: "Red house, end of the road", by: "Leif", stack: "cabin" },
  { id: "p2", photo: "house-2", title: "Lights on at four", by: "Kirsten", stack: "cabin" },
  { id: "p3", photo: "forest", title: "The lake behind it", by: "Leif", stack: "cabin" },
  { id: "p4", photo: "stove", title: "Breakfast without a kitchen", by: "Marta", stack: "cabin" },
  { id: "p5", photo: "blanket", title: "Four blankets, no heating", by: "Oona", stack: "cabin" },
  { id: "p6", photo: "tide-boats", title: "Waiting for water", by: "Rhona", stack: "water" },
  { id: "p7", photo: "wave", title: "One second before", by: "Kai", stack: "water" },
  { id: "p8", photo: "sail-1", title: "First day with the new sail", by: "Rhona", stack: "water" },
  { id: "p9", photo: "buoy", title: "Buoy A, and who lives there", by: "Joaquin", stack: "water" },
  { id: "p10", photo: "speckled-mug", title: "The cup from the market", by: "Mina", stack: "table" },
  { id: "p11", photo: "bread", title: "Loaf number 40", by: "Odile", stack: "table" },
  { id: "p12", photo: "still-3", title: "Seven lemons from Ana", by: "Ana", stack: "table" },
  { id: "p13", photo: "plate", title: "A plate with a brown edge", by: "Mina", stack: "table" },
  { id: "p14", photo: "house-3", title: "The valley at five", by: "Reto", stack: "high" },
  { id: "p15", photo: "ridge", title: "We were late, luckily", by: "Leif", stack: "high" },
  { id: "p16", photo: "fjord", title: "Seven waterfalls", by: "Ingrid", stack: "high" },
  { id: "n1", photo: "spiral-stairs", title: "112 steps, counted twice", by: "Gustav", stack: null },
  { id: "n2", photo: "teapot", title: "Tea for one", by: "Yuki", stack: null },
  { id: "n3", photo: "island", title: "Our night on the island", by: "Kai", stack: null },
  { id: "n4", photo: "kettle", title: "Older than me", by: "Marta", stack: null },
]
