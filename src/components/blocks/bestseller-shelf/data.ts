export interface Ranked {
  name: string
  photo: string
  price: number
  was?: number
  rating: number
  reviews: number
  /** Places it moved since last week. 0 means it stayed. */
  moved: number | "new"
}

/** One top list per department. Sample photos. Put your own in their place. */
export const lists: { id: string; name: string; items: Ranked[] }[] = [
  {
    id: "kitchen",
    name: "Kitchen",
    items: [
      { name: "Carbon steel pan, 26 cm", photo: "pan", price: 45, was: 59, rating: 4.8, reviews: 3120, moved: 2 },
      { name: "Oak cutting board", photo: "board", price: 32, rating: 4.7, reviews: 1874, moved: 0 },
      { name: "Chef's knife, 20 cm", photo: "knife", price: 79, rating: 4.9, reviews: 2406, moved: -2 },
      { name: "Mixing bowl, 3 L", photo: "bowl", price: 22, rating: 4.6, reviews: 958, moved: 4 },
      { name: "Speckled cups, set of 4", photo: "speckled-mug", price: 34, rating: 4.8, reviews: 641, moved: "new" },
      { name: "Pepper mill, 22 cm", photo: "mill", price: 29, rating: 4.7, reviews: 1290, moved: -1 },
      { name: "Glass jars, set of 6", photo: "jar", price: 14, rating: 4.5, reviews: 2210, moved: -2 },
      { name: "Stone plates, set of 4", photo: "plate", price: 36, was: 44, rating: 4.6, reviews: 733, moved: 1 },
    ],
  },
  {
    id: "coffee",
    name: "Coffee and tea",
    items: [
      { name: "House blend beans, 1 kg", photo: "beans", price: 21, rating: 4.7, reviews: 5120, moved: 0 },
      { name: "Gooseneck kettle, 0.9 L", photo: "gooseneck", price: 64, rating: 4.8, reviews: 1284, moved: 3 },
      { name: "Hand coffee grinder", photo: "grinder", price: 49, rating: 4.6, reviews: 2033, moved: -1 },
      { name: "Ceramic dripper, size 02", photo: "dripper", price: 18, rating: 4.9, reviews: 1760, moved: 1 },
      { name: "Clay teapot, 600 ml", photo: "teapot", price: 42, rating: 4.8, reviews: 512, moved: "new" },
      { name: "Storage tins, set of 4", photo: "tins", price: 27, rating: 4.4, reviews: 388, moved: -3 },
      { name: "Electric gooseneck kettle", photo: "gooseneck-top", price: 119, was: 139, rating: 4.7, reviews: 902, moved: 2 },
      { name: "White mug, 330 ml", photo: "mug", price: 7, rating: 4.5, reviews: 3401, moved: -2 },
    ],
  },
  {
    id: "outdoor",
    name: "Outdoor",
    items: [
      { name: "Two person tent, 2.1 kg", photo: "tent", price: 189, was: 239, rating: 4.8, reviews: 1467, moved: 5 },
      { name: "Headlamp, 400 lumen", photo: "headlamp", price: 35, rating: 4.7, reviews: 2918, moved: -1 },
      { name: "Hiking pack, 45 L", photo: "pack", price: 139, rating: 4.8, reviews: 804, moved: 1 },
      { name: "Camp stove, folding", photo: "stove", price: 44, rating: 4.6, reviews: 1120, moved: -2 },
      { name: "Down sleeping bag", photo: "sleeping-bag", price: 98, rating: 4.7, reviews: 659, moved: 0 },
      { name: "Enamel mug, 350 ml", photo: "enamel", price: 9.5, rating: 4.9, reviews: 4022, moved: 1 },
      { name: "Storm lantern, red", photo: "lantern", price: 26, rating: 4.5, reviews: 571, moved: "new" },
      { name: "Gas burner with pot", photo: "gas", price: 72, rating: 4.6, reviews: 316, moved: -1 },
    ],
  },
  {
    id: "home",
    name: "Home",
    items: [
      { name: "Wool throw, blue grey", photo: "throw", price: 54, was: 72, rating: 4.8, reviews: 1932, moved: 6 },
      { name: "Reading lamp, cream", photo: "lamp-head", price: 68, was: 85, rating: 4.7, reviews: 1105, moved: 1 },
      { name: "Soap bars, box of 6", photo: "soap", price: 19, rating: 4.6, reviews: 2780, moved: -2 },
      { name: "Bar stool, pine", photo: "stool", price: 59, rating: 4.5, reviews: 847, moved: 0 },
      { name: "Twisted candles, set of 4", photo: "candle", price: 16, rating: 4.7, reviews: 690, moved: 3 },
      { name: "Lounge chair, ash", photo: "chair-3", price: 349, rating: 4.9, reviews: 274, moved: "new" },
      { name: "Blue bottle vase", photo: "vase", price: 28, rating: 4.6, reviews: 455, moved: -3 },
      { name: "Linen towels, set of 3", photo: "towel", price: 39, rating: 4.8, reviews: 1218, moved: -1 },
    ],
  },
]
