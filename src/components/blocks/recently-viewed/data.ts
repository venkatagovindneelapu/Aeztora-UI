export interface Product {
  name: string
  photo: string
  price: number
  was?: number
}

export interface Viewed extends Product {
  id: string
  when: string
  note: string
  /** What goes with it, and why. */
  next: (Product & { why: string })[]
}

/** What this visitor looked at last. Sample photos. Put your own in their place. */
export const viewed: Viewed[] = [
  {
    id: "kettle",
    name: "Gooseneck kettle, 0.9 L",
    photo: "gooseneck",
    price: 64,
    when: "12 minutes ago",
    note: "Still 14 in stock, with you tomorrow.",
    next: [
      { name: "Ceramic dripper, size 02", photo: "dripper", price: 18, why: "Bought together most" },
      { name: "Hand coffee grinder", photo: "grinder", price: 49, why: "From the same maker" },
      { name: "House blend beans, 1 kg", photo: "beans", price: 21, why: "Roasted on Monday" },
      { name: "Electric gooseneck kettle", photo: "gooseneck-top", price: 119, was: 139, why: "Heats by itself" },
    ],
  },
  {
    id: "stool",
    name: "Bar stool, pine",
    photo: "stool",
    price: 59,
    when: "Today, 9:40",
    note: "Seat at 65 cm. A set of two saves £10.",
    next: [
      { name: "Work stool, white", photo: "chair-2", price: 69, why: "Same height, painted" },
      { name: "Dining chair, walnut", photo: "chair-1", price: 129, why: "With a back" },
      { name: "Side table with shelf", photo: "table", price: 89, why: "Same warm wood" },
      { name: "Arm lamp, black", photo: "lamp-desk", price: 54, why: "Seen in the same room" },
    ],
  },
  {
    id: "pack",
    name: "Hiking pack, 45 L",
    photo: "pack",
    price: 139,
    when: "Yesterday",
    note: "Back length fits 44 to 52 cm.",
    next: [
      { name: "Down sleeping bag", photo: "sleeping-bag", price: 98, why: "Fits the lower pocket" },
      { name: "Two person tent, 2.1 kg", photo: "tent", price: 189, was: 239, why: "On offer until 14:00" },
      { name: "Headlamp, 400 lumen", photo: "headlamp", price: 35, why: "Bought together most" },
      { name: "Camp stove, folding", photo: "stove", price: 44, why: "Weighs 90 grams" },
    ],
  },
  {
    id: "throw",
    name: "Wool throw, blue grey",
    photo: "throw",
    price: 54,
    was: 72,
    when: "Yesterday",
    note: "£18 less than when you looked.",
    next: [
      { name: "Fringed blanket, sand", photo: "blanket", price: 64, why: "Same weaver" },
      { name: "Linen towels, set of 3", photo: "towel", price: 39, why: "Same colours" },
      { name: "Twisted candles, set of 4", photo: "candle", price: 16, why: "Often in the same parcel" },
      { name: "Bedside lamp, copper", photo: "lamp-bedside", price: 74, why: "Seen in the same room" },
    ],
  },
  {
    id: "knife",
    name: "Chef's knife, 20 cm",
    photo: "knife",
    price: 79,
    when: "Sunday",
    note: "Sharpened for free, once a year.",
    next: [
      { name: "Oak cutting board", photo: "board", price: 32, why: "Kind to the edge" },
      { name: "Round acacia board", photo: "bread-board", price: 24, why: "For bread and cheese" },
      { name: "Carbon steel pan, 26 cm", photo: "pan", price: 45, was: 59, why: "On offer until 14:00" },
      { name: "Pepper mill, 22 cm", photo: "mill", price: 29, why: "Bought together most" },
    ],
  },
  {
    id: "teapot",
    name: "Clay teapot, 600 ml",
    photo: "teapot",
    price: 42,
    when: "Sunday",
    note: "Two cups, made to be used every day.",
    next: [
      { name: "Speckled cups, set of 4", photo: "speckled-mug", price: 34, why: "Same clay" },
      { name: "Storage tins, set of 4", photo: "tins", price: 27, why: "Keeps tea dry" },
      { name: "Dotted pitcher, 1.2 L", photo: "pitcher", price: 31, why: "For cold tea" },
      { name: "Stone plates, set of 4", photo: "plate", price: 36, was: 44, why: "Often in the same parcel" },
    ],
  },
]
