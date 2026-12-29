export const products = [
  { id: "pillow", name: "a pillow", price: 85 },
  { id: "mattress", name: "a mattress", price: 940 },
  { id: "bed", name: "a bed with drawers", price: 1260 },
]

/** The promise in two numbers: everything back for 100 days, then a little less every day for two years. */
export const FULL_DAYS = 100
export const LAST_DAY = 730

export function refund(price: number, days: number) {
  if (days <= FULL_DAYS) return price
  return Math.round(price * (1 - (days - FULL_DAYS) / (LAST_DAY - FULL_DAYS)))
}

const ones = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ")
const tens = "- - twenty thirty forty fifty sixty seventy eighty ninety".split(" ")

/** Writes a whole number under ten thousand in words, the way it goes on a cheque. */
export function inWords(value: number): string {
  if (value < 20) return ones[value]
  if (value < 100) return tens[Math.floor(value / 10)] + (value % 10 ? `-${ones[value % 10]}` : "")
  if (value < 1000) return `${ones[Math.floor(value / 100)]} hundred${value % 100 ? ` ${inWords(value % 100)}` : ""}`
  return `${inWords(Math.floor(value / 1000))} thousand${value % 1000 ? ` ${inWords(value % 1000)}` : ""}`
}
