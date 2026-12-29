export type Billing = "monthly" | "yearly"

export type Plan = {
  id: string
  name: string
  text: string
  /** Dollars a month, when paid each month. Paying yearly costs ten of these. */
  price: number
  /** What the price counts, such as "a person". Leave it out for a flat price. */
  per?: string
  action: string
  facts: { name: string; value: string }[]
  /** The line above the list: what the plan before it already covers. */
  lead: string
  features: string[]
  /** The plan most people should take. It is lifted off the tray. */
  recommended?: boolean
}

/** Months you pay for when you pay for a year. */
const MONTHS_PAID = 10

export const plans: Plan[] = [
  {
    id: "solo",
    name: "Solo",
    text: "For one person with a handful of clients.",
    price: 12,
    action: "Start with Solo",
    facts: [
      { name: "People", value: "Just you" },
      { name: "Clients", value: "5" },
      { name: "Time kept", value: "1 year" },
      { name: "We answer", value: "In 2 days" },
    ],
    lead: "You get",
    features: [
      "Timers on Mac, Windows and phone",
      "Invoices built from your hours",
      "Export everything as a spreadsheet",
    ],
  },
  {
    id: "studio",
    name: "Studio",
    text: "For a team that bills by the hour or the project.",
    price: 18,
    per: "a person",
    action: "Start with Studio",
    facts: [
      { name: "People", value: "2 to 25" },
      { name: "Clients", value: "No limit" },
      { name: "Time kept", value: "5 years" },
      { name: "We answer", value: "The same day" },
    ],
    lead: "Everything in Solo, and",
    features: [
      "Budgets that warn you at 80%",
      "Timesheets you approve each Friday",
      "Hours sent to your accounts app",
      "Private notes on every client",
    ],
    recommended: true,
  },
  {
    id: "agency",
    name: "Agency",
    text: "For several teams with their own rates.",
    price: 30,
    per: "a person",
    action: "Start with Agency",
    facts: [
      { name: "People", value: "No limit" },
      { name: "Clients", value: "No limit" },
      { name: "Time kept", value: "For good" },
      { name: "We answer", value: "In an hour" },
    ],
    lead: "Everything in Studio, and",
    features: [
      "Rates by client, project and role",
      "Single sign-on and an audit log",
      "Forecasts from next month's bookings",
      "A person who moves your old data",
    ],
  },
]

export function priceOf(plan: Plan, billing: Billing) {
  const year = plan.price * MONTHS_PAID
  return billing === "monthly"
    ? { month: plan.price, year: plan.price * 12, saved: 0 }
    : { month: year / 12, year, saved: plan.price * 12 - year }
}
