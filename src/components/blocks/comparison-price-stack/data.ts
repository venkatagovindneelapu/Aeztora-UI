export type Part = {
  id: string
  name: string
  /** Euros of one 250 g bag. */
  ours: number
  theirs: number
  why: string
}

/** From the ground up, in the order the money is spent. */
export const parts: Part[] = [
  {
    id: "farmer",
    name: "The farmer",
    ours: 4.2,
    theirs: 0.55,
    why: "We pay the Kirundi co-operative before the harvest and print the price on the bag. A supermarket buys at the exchange price of the day.",
  },
  {
    id: "ship",
    name: "Ship and customs",
    ours: 0.9,
    theirs: 0.4,
    why: "Eleven weeks by sea for both of us. They fill the ship, we share a container with two other roasters.",
  },
  {
    id: "roast",
    name: "Roasting",
    ours: 2.6,
    theirs: 0.7,
    why: "Twelve kilos at a time, fourteen minutes each, with somebody standing next to it. A factory roasts four tonnes an hour.",
  },
  {
    id: "bag",
    name: "Bag and label",
    ours: 0.8,
    theirs: 0.35,
    why: "A paper bag that goes in the paper bin. It costs more than foil and keeps coffee fresh for eight weeks, not a year.",
  },
  {
    id: "shop",
    name: "Shop and post",
    ours: 2.2,
    theirs: 2.1,
    why: "Here we are almost the same. A shelf costs money, and so does a postman.",
  },
  {
    id: "tax",
    name: "Tax",
    ours: 1.05,
    theirs: 0.4,
    why: "A fixed share of the price, so the dearer bag pays more.",
  },
  {
    id: "left",
    name: "What is left",
    ours: 2.25,
    theirs: 1,
    why: "It pays for the next roaster and for bad years. Last year three of us shared 9,400 euros of it.",
  },
]

export const total = (key: "ours" | "theirs") => parts.reduce((sum, part) => sum + part[key], 0)

export const euro = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "EUR" }).format(value)
