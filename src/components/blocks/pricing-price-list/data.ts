import type { Currency } from "@/components/ui/currency-switch"

/** Your own price in each currency. They win over the rates below. */
export type Prices = Record<string, number>

// Sample rates. They are only used for a currency without a price of its own.
export const currencies: Currency[] = [
  { code: "USD", name: "US dollars", rate: 1 },
  { code: "EUR", name: "Euros", rate: 0.92 },
  { code: "GBP", name: "Pounds", rate: 0.79 },
  { code: "JPY", name: "Yen", rate: 151 },
]

export type Plan = {
  id: string
  name: string
  who: string
  /** A month, paid monthly. */
  month: Prices
  facts: { label: string; value: string }[]
  holds: string[]
  button: string
}

export const plans: Plan[] = [
  {
    id: "sketch",
    name: "Sketch",
    who: "One person, one project at a time",
    month: { USD: 0, EUR: 0, GBP: 0, JPY: 0 },
    facts: [{ label: "Projects", value: "1" }, { label: "Drawings", value: "50" }, { label: "People", value: "You" }],
    holds: ["Open PDF and DWG", "Notes on the drawing", "Works without a signal"],
    button: "Start for free",
  },
  {
    id: "site",
    name: "Site",
    who: "A crew that builds from the same drawings",
    month: { USD: 48, EUR: 42, GBP: 36, JPY: 6600 },
    facts: [{ label: "Projects", value: "12" }, { label: "Drawings", value: "No limit" }, { label: "People", value: "15" }],
    holds: ["Everything in Sketch", "Old and new version side by side", "Photos pinned to the plan", "A daily report by email"],
    button: "Try Site for 21 days",
  },
  {
    id: "firm",
    name: "Firm",
    who: "Several sites, one way of working",
    month: { USD: 180, EUR: 162, GBP: 138, JPY: 25200 },
    facts: [{ label: "Projects", value: "No limit" }, { label: "Drawings", value: "No limit" }, { label: "People", value: "No limit" }],
    holds: ["Everything in Site", "Rules for who may release a drawing", "One sign-in for the company", "Someone to call, in your language"],
    button: "Try Firm for 21 days",
  },
]

/** Paid once a year, twelve months cost as much as ten. */
export const YEAR_MONTHS = 10
/** The same prices, by the month, for people who pay a year ahead. */
export const yearly = (prices: Prices) => Object.fromEntries(Object.entries(prices).map(([code, price]) => [code, (price * YEAR_MONTHS) / 12]))
