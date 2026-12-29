export type Item = { name: string; each: number; unit: string; shelf: string; home?: boolean }

/** Amounts for one person. */
export const items: Item[] = [
  { name: "Chicken thighs", each: 1.5, unit: "", shelf: "Butcher" },
  { name: "Lemons", each: 0.5, unit: "", shelf: "Fruit" },
  { name: "White beans", each: 90, unit: "g", shelf: "Tins" },
  { name: "Flour", each: 70, unit: "g", shelf: "Baking", home: true },
  { name: "Yoghurt", each: 45, unit: "g", shelf: "Cold" },
  { name: "Olive oil", each: 12, unit: "ml", shelf: "Baking", home: true },
]

export type Task = { name: string; dish: string; start: number; length: number; hands: boolean; row: number; tone: string }

/** Minutes before dinner. Cooking for more people makes some of them longer. */
export const plan = (guests: number): Task[] => {
  const more = Math.max(0, guests - 4)
  return [
    { name: "Mix the dough", dish: "Flatbread", start: 118 + more * 2, length: 14, hands: true, row: 0, tone: "bg-chart-2 text-foreground dark:text-background" },
    { name: "Dough rests", dish: "Flatbread", start: 104 + more * 2, length: 76, hands: false, row: 0, tone: "bg-chart-2 text-foreground dark:text-background" },
    { name: "Fry the bread", dish: "Flatbread", start: 22 + more * 3, length: 16 + more * 3, hands: true, row: 0, tone: "bg-chart-2 text-foreground dark:text-background" },
    { name: "Brown the chicken", dish: "Chicken", start: 84 + more * 3, length: 16 + more * 2, hands: true, row: 1, tone: "bg-chart-4 text-background" },
    { name: "In the oven", dish: "Chicken", start: 66, length: 52, hands: false, row: 1, tone: "bg-chart-4 text-background" },
    { name: "Slice lemons", dish: "Beans", start: 60, length: 8, hands: true, row: 2, tone: "bg-[color-mix(in_oklab,var(--chart-3)_86%,var(--background))] text-foreground dark:bg-chart-3 dark:text-background" },
    { name: "Beans simmer", dish: "Beans", start: 50, length: 36, hands: false, row: 2, tone: "bg-[color-mix(in_oklab,var(--chart-3)_86%,var(--background))] text-foreground dark:bg-chart-3 dark:text-background" },
  ]
}

export const dishes = ["Flatbread", "Chicken", "Beans"]
export const clock = (minutes: number) => `${String(Math.floor(minutes / 60) % 24).padStart(2, "0")}:${String(Math.round(minutes) % 60).padStart(2, "0")}`

/** 1.5 becomes 1 1/2, and grams are rounded to what a kitchen scale can show. */
export function amount(item: Item, guests: number) {
  const value = item.each * guests
  if (item.unit) return value >= 1000 ? `${(value / 1000).toFixed(1)} ${item.unit === "g" ? "kg" : "l"}` : `${Math.round(value / 5) * 5} ${item.unit}`
  const whole = Math.floor(value)
  return value - whole >= 0.5 ? `${whole || ""}½` : `${whole}`
}
