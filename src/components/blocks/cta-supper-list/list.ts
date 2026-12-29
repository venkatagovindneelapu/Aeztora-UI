export type Line = { id: string; name: string; amount: string; price: number; plates: number; paidBy?: string }

/** One place at the table costs $1.50. Together the lines feed 84 people. */
export const lines: Line[] = [
  { id: "lentils", name: "Lentils", amount: "9 kg, the small green ones", price: 24, plates: 16, paidBy: "Ruth" },
  { id: "bread", name: "Bread", amount: "12 loaves from Hamid, at half price", price: 30, plates: 20 },
  { id: "carrots", name: "Carrots and onions", amount: "14 kg, mud included", price: 18, plates: 12 },
  { id: "apples", name: "Apples", amount: "for a crumble the size of a door", price: 18, plates: 12 },
  { id: "butter", name: "Butter and oats", amount: "5 kg together", price: 12, plates: 8 },
  { id: "stock", name: "Stock and spices", amount: "cumin runs out first", price: 12, plates: 8 },
  { id: "tea", name: "Tea and milk", amount: "two rounds each", price: 12, plates: 8, paidBy: "the choir" },
]
export const TABLES = 7
export const SEATS = 12
