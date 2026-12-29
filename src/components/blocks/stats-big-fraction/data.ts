export const tops = [
  { id: "roads", name: "Roads", amount: 6_268_080, text: "Roads and paths, with the salt in winter" },
  { id: "schools", name: "Schools", amount: 9_876_400, text: "Nine schools, from the heating to the chalk" },
  { id: "library", name: "Library", amount: 1_157_200, text: "One library and the bus that carries it around" },
  { id: "parks", name: "Parks", amount: 2_314_350, text: "Fourteen parks and every bench in them" },
] as const

export const bottoms = [
  { id: "person", name: "A person", count: 48_216, text: "people live here", each: "a year for every person in Averby" },
  { id: "home", name: "A home", count: 21_905, text: "homes with a front door", each: "a year for every home in Averby" },
  { id: "pupil", name: "A pupil", count: 6_184, text: "children who go to school here", each: "a year for every pupil in Averby" },
] as const

/** Things people know the price of, from dear to cheap. The first one that fits into the answer is used. */
const things = [
  { price: 420, one: "one used bicycle", many: "used bicycles" },
  { price: 95, one: "one pair of winter boots", many: "pairs of winter boots" },
  { price: 34, one: "one tank of heating gas", many: "tanks of heating gas" },
  { price: 11.5, one: "one cinema ticket", many: "cinema tickets" },
  { price: 3.2, one: "one loaf of bread", many: "loaves of bread" },
]

export function inThings(amount: number) {
  const thing = things.find((item) => amount >= item.price) ?? things[things.length - 1]
  const count = Math.max(1, Math.round(amount / thing.price))
  return count === 1 ? thing.one : `${count} ${thing.many}`
}
