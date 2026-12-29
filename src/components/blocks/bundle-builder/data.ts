export interface Choice {
  id: string
  name: string
  note: string
  photo: string
  price: number
}

/** One product per step. Sample photos. Put your own in their place. */
export const steps: { id: string; title: string; choices: Choice[] }[] = [
  {
    id: "water",
    title: "Heat the water",
    choices: [
      { id: "gooseneck", name: "Gooseneck kettle", note: "0.9 L, slow and exact", photo: "gooseneck", price: 64 },
      { id: "electric", name: "Electric kettle", note: "Holds the heat you set", photo: "gooseneck-top", price: 119 },
      { id: "stove", name: "Stove kettle", note: "2 L, whistles", photo: "kettle", price: 38 },
    ],
  },
  {
    id: "brew",
    title: "Brew it",
    choices: [
      { id: "dripper", name: "Ceramic dripper", note: "One to three cups", photo: "dripper", price: 18 },
      { id: "teapot", name: "Clay teapot", note: "600 ml, with tray", photo: "teapot", price: 42 },
      { id: "pitcher", name: "Dotted pitcher", note: "For cold brew, 1.2 L", photo: "pitcher", price: 31 },
    ],
  },
  {
    id: "beans",
    title: "Start fresh",
    choices: [
      { id: "beans", name: "House blend beans", note: "1 kg, roasted Monday", photo: "beans", price: 21 },
      { id: "grinder", name: "Hand grinder", note: "Steel burrs", photo: "grinder", price: 49 },
      { id: "tins", name: "Storage tins", note: "Set of 4 that seal", photo: "tins", price: 27 },
    ],
  },
  {
    id: "cup",
    title: "Pour a cup",
    choices: [
      { id: "speckled", name: "Speckled cups", note: "Set of 4", photo: "speckled-mug", price: 34 },
      { id: "enamel", name: "Enamel mug", note: "For the garden too", photo: "enamel", price: 9.5 },
      { id: "white", name: "White mug", note: "330 ml", photo: "mug", price: 7 },
    ],
  },
]

/** Percent off the whole set, by how many pieces are in it. */
export const DISCOUNT = [0, 0, 5, 10, 15]

export const money = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "GBP" })
