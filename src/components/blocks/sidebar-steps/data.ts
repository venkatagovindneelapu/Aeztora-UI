export type StepId = "bank" | "receipts" | "things" | "tax" | "sign"
export const steps: { id: StepId; name: string; note: string; minutes: number }[] = [
  { id: "bank", name: "Match the bank", note: "Four payments have no invoice yet. Say what they were.", minutes: 5 },
  { id: "receipts", name: "Sort the receipts", note: "Look at each one and choose where it belongs.", minutes: 4 },
  { id: "things", name: "What you own", note: "Tools and machines lose value each year. Tell us what is still here.", minutes: 3 },
  { id: "tax", name: "Put money aside", note: "Choose how much of the profit you keep for tax.", minutes: 2 },
  { id: "sign", name: "Close the year", note: "Read it once more. After this the numbers of 2026 stay as they are.", minutes: 1 },
]

export const payments = [
  { id: "p1", who: "Ferrow Timber", when: "14 March", amount: -640, fits: ["Material", "Private"] },
  { id: "p2", who: "City parking", when: "2 June", amount: -38, fits: ["Travel", "Private"] },
  { id: "p3", who: "R. Halloran", when: "19 August", amount: 1250, fits: ["Sale", "Loan"] },
  { id: "p4", who: "Mill Street Cafe", when: "30 October", amount: -56, fits: ["Client lunch", "Private"] },
]

// Sample photos. Put your own in their place.
export const receipts = [
  { id: "r1", name: "Two flat brushes", when: "3 February", amount: 42, photo: "brush", alt: "Two flat brushes on a wooden table" },
  { id: "r2", name: "Desk lamp for the bench", when: "21 April", amount: 129, photo: "lamp-desk", alt: "A black desk lamp next to a laptop" },
  { id: "r3", name: "Tiles for the show room", when: "8 September", amount: 310, photo: "tiles", alt: "Patterned tiles" },
]
export const shelves = ["Material", "Equipment", "Building"]

export const things = [
  { id: "t1", name: "Table saw", bought: 2023, value: 1800, lost: 600 },
  { id: "t2", name: "Van", bought: 2022, value: 7400, lost: 1850 },
  { id: "t3", name: "Laptop", bought: 2024, value: 420, lost: 420 },
]

/** Money that came in and went out in 2026, without the open payments, receipts and lost value. */
export const income = 84200
export const costs = 47180
export const money = (amount: number) => amount.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })

export type Answers = { payments: Record<string, string>; receipts: Record<string, string>; things: Record<string, string>; tax: number; taxSeen: boolean; signed: string }
export const empty: Answers = { payments: {}, receipts: {}, things: {}, tax: 25, taxSeen: false, signed: "" }

export function profitOf(answers: Answers) {
  const matched = payments.filter((payment) => answers.payments[payment.id] && !["Private", "Loan"].includes(answers.payments[payment.id])).reduce((sum, payment) => sum + payment.amount, 0)
  const paid = receipts.filter((receipt) => answers.receipts[receipt.id]).reduce((sum, receipt) => sum + receipt.amount, 0)
  // What is still here loses its share. What is gone loses all that was left of it.
  const lost = things.filter((thing) => answers.things[thing.id]).reduce((sum, thing) => sum + (answers.things[thing.id] === "Gone" ? thing.value : thing.lost), 0)
  return income - costs + matched - paid - lost
}

/** How much of a step is done, from 0 to 1. */
export const doneOf = (answers: Answers): Record<StepId, number> => ({
  bank: Object.keys(answers.payments).length / payments.length,
  receipts: Object.keys(answers.receipts).length / receipts.length,
  things: Object.keys(answers.things).length / things.length,
  tax: answers.taxSeen ? 1 : 0,
  sign: answers.signed ? 1 : 0,
})
