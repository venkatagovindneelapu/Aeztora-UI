export type Task = { id: string; text: string; found: string; seconds: number }

/** What the program does at the end of a month. It stops at the task with this id. */
export const stopsAt = "odd"

export const tasks: Task[] = [
  { id: "bank", text: "Read the bank", found: "318 payments", seconds: 4 },
  { id: "till", text: "Match the till to the card machine", found: "28 days, all equal", seconds: 11 },
  { id: "bills", text: "Find the bill for every payment", found: "61 of 62", seconds: 38 },
  { id: "chase", text: "Ask the roaster for the missing one", found: "Came in 20 minutes", seconds: 6 },
  { id: "wages", text: "Add wages for five people", found: "€7,412.60", seconds: 9 },
  { id: "odd", text: "Sort one payment nobody can explain", found: "", seconds: 3 },
  { id: "vat", text: "Work out the sales tax", found: "€1,864.30", seconds: 5 },
  { id: "close", text: "Close February", found: "Locked and sent", seconds: 2 },
]
export const question = tasks.findIndex((task) => task.id === stopsAt)

/** The lines of the month. Each one is known once `after` tasks are done. */
export const lines = [
  { id: "sales", name: "Sales", amount: 21480, after: 1 },
  { id: "stock", name: "Stock", amount: -6214.3, after: 4 },
  { id: "wages", name: "Wages", amount: -7412.6, after: 5 },
  { id: "rent", name: "Rent", amount: -1850, after: 2 },
  { id: "energy", name: "Energy", amount: -616.5, after: 3 },
  { id: "repairs", name: "Repairs", amount: 0, after: 3 },
] as const

export const odd = { name: "Kolberg Service", amount: 184.2 }

/** `line` is where the payment goes. Without one it stays out of the books. */
export const answers = [
  { id: "repair", label: "Fridge repair", put: "Repairs", line: "repairs" },
  { id: "stock", label: "Milk and cream", put: "Stock", line: "stock" },
  { id: "private", label: "It was private", put: "Not the café", line: null },
] as const
export type Answer = (typeof answers)[number]

export const euro = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "EUR" })
