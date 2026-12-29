export type Billing = "monthly" | "yearly"

/** Everything the one plan holds. Three groups of four, so the grid stays even. */
export const groups = [
  {
    id: "show",
    title: "Show the work",
    items: [
      { name: "Galleries without a cap", detail: "Any number, full size" },
      { name: "Your own domain", detail: "Certificate set up for you" },
      { name: "Nine layouts", detail: "Swap them any time" },
      { name: "Private links", detail: "A code and an end date" },
    ],
  },
  {
    id: "sell",
    title: "Sell it",
    items: [
      { name: "Client proofing", detail: "They star, you get the list" },
      { name: "Print store", detail: "We take 0% of sales" },
      { name: "Digital downloads", detail: "Sized and watermarked" },
      { name: "Invoices and deposits", detail: "Paid out every Friday" },
    ],
  },
  {
    id: "keep",
    title: "Keep it safe",
    items: [
      { name: "Raw file backup", detail: "2 TB in two countries" },
      { name: "Right-click guard", detail: "And an invisible mark" },
      { name: "Export everything", detail: "One zip, your folders" },
      { name: "A person to write to", detail: "Answers inside a day" },
    ],
  },
]

export const questions = [
  {
    q: "Is there really only one plan?",
    a: "Yes. No storage ladder, no gallery cap and no business plan that hides the good parts.",
  },
  {
    q: "What happens after the 14 days?",
    a: "We ask for a card. Say no and your site stays up, read-only, for 60 days while you export.",
  },
  {
    q: "Do you take a cut of print sales?",
    a: "No. The lab charges its price, you set yours, and the difference reaches you on Friday.",
  },
]

export const MONTHLY = 16
export const YEARLY_A_MONTH = 13
export const TRIAL_DAYS = 14
