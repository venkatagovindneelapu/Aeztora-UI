import type { Picture } from "./pictures"

export const kinds = [
  { id: "cooking", name: "Cooking" },
  { id: "table", name: "On the table" },
  { id: "tools", name: "Tools" },
  { id: "storage", name: "Storage and linen" },
]

/** Glaze colors, mixed from theme tokens so they hold up in light and dark. */
export const colors = [
  { id: "clay", name: "Clay", value: "color-mix(in oklab, var(--chart-4) 45%, var(--chart-2))" },
  { id: "ochre", name: "Ochre", value: "var(--chart-2)" },
  { id: "pine", name: "Pine", value: "var(--chart-3)" },
  { id: "sea", name: "Sea", value: "var(--chart-1)" },
  { id: "plum", name: "Plum", value: "var(--chart-5)" },
  { id: "stone", name: "Stone", value: "color-mix(in oklab, var(--muted-foreground) 55%, var(--muted))" },
]

/** Oak has one color, so it is not in the filter. */
const oak = { id: "oak", name: "Oak", value: "color-mix(in oklab, var(--chart-2) 50%, var(--muted))" }

export const colorOf = (id: string) => colors.find((color) => color.id === id) ?? oak

export type Product = {
  id: Picture
  name: string
  kind: string
  colors: string[]
  /** One price, or one for each size. The first is the lowest. */
  sizes: { name: string; price: number }[]
  /** How many are left. Zero is sold out. */
  stock: number
  /** Days since it arrived in the shop. */
  age: number
}

const one = (price: number) => [{ name: "", price }]

export const products: Product[] = [
  { id: "kettle", name: "Stove kettle", kind: "cooking", colors: ["clay", "pine", "stone"], sizes: one(64), stock: 22, age: 9 },
  { id: "mug", name: "Everyday mug", kind: "table", colors: ["ochre", "sea", "pine", "plum"], sizes: one(16), stock: 140, age: 300 },
  {
    id: "bowl",
    name: "Mixing bowl",
    kind: "cooking",
    colors: ["sea", "stone", "clay"],
    sizes: [{ name: "1 qt", price: 22 }, { name: "2 qt", price: 28 }, { name: "4 qt", price: 36 }],
    stock: 48,
    age: 210,
  },
  { id: "teapot", name: "Round teapot", kind: "table", colors: ["pine", "ochre"], sizes: one(48), stock: 3, age: 120 },
  { id: "knife", name: "Cook's knife, 8 in", kind: "tools", colors: ["plum", "stone"], sizes: one(72), stock: 15, age: 64 },
  {
    id: "jar",
    name: "Storage jar",
    kind: "storage",
    colors: ["ochre", "clay", "pine"],
    sizes: [{ name: "16 oz", price: 18 }, { name: "32 oz", price: 24 }],
    stock: 60,
    age: 20,
  },
  {
    id: "pan",
    name: "Iron pan",
    kind: "cooking",
    colors: ["stone", "sea"],
    sizes: [{ name: "8 in", price: 42 }, { name: "10 in", price: 54 }, { name: "12 in", price: 68 }],
    stock: 31,
    age: 400,
  },
  { id: "plate", name: "Dinner plate", kind: "table", colors: ["sea", "clay", "stone", "ochre"], sizes: one(20), stock: 88, age: 290 },
  { id: "mill", name: "Pepper mill", kind: "tools", colors: ["plum", "ochre", "pine"], sizes: one(38), stock: 0, age: 75 },
  { id: "pitcher", name: "Water pitcher", kind: "table", colors: ["stone", "sea"], sizes: one(42), stock: 12, age: 5 },
  {
    id: "board",
    name: "Oak board",
    kind: "tools",
    colors: ["oak"],
    sizes: [{ name: "12 in", price: 34 }, { name: "18 in", price: 58 }],
    stock: 19,
    age: 180,
  },
  { id: "towel", name: "Dish towels, pair", kind: "storage", colors: ["clay", "sea", "plum"], sizes: one(18), stock: 75, age: 33 },
]

export const sorts = [
  { value: "featured", label: "Featured" },
  { value: "new", label: "Newest" },
  { value: "low", label: "Lowest price" },
  { value: "high", label: "Highest price" },
]

export const PRICE_MAX = 80

export const money = (value: number) => `$${value}`
