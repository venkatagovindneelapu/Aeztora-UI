export type PlanId = "start" | "team" | "scale"

export const plans: { id: PlanId; name: string; price: string; month: number; share: number; note: string }[] = [
  { id: "start", name: "Start", price: "1% of your bill", month: 0, share: 1, note: "To see where the money goes" },
  { id: "team", name: "Team", price: "$290 and 0.4%", month: 290, share: 0.4, note: "To do something about it" },
  { id: "scale", name: "Scale", price: "$890 and 0.15%", month: 890, share: 0.15, note: "To make it everybody's job" },
]

/** What each plan has. False means it is not in it. */
export const features: { name: string; note: string; start: string | false; team: string | false; scale: string | false }[] = [
  { name: "Cost map", note: "Your bill as one picture", start: "Every resource", team: "Every resource", scale: "Every resource" },
  { name: "Advice", note: "What to change, and what it saves", start: "Five a month", team: "No limit", scale: "No limit" },
  { name: "Cloud accounts", note: "From any provider", start: "1", team: "12", scale: "No limit" },
  { name: "History", note: "How far back you can look", start: "90 days", team: "2 years", scale: "Everything" },
  { name: "New numbers", note: "How often the bill is read", start: "Every day", team: "Every hour", scale: "Every 5 minutes" },
  { name: "Gates", note: "Stop a leak with one switch", start: false, team: "No limit", scale: "No limit" },
  { name: "Schedules", note: "Machines that sleep at night", start: false, team: "No limit", scale: "No limit" },
  { name: "Approvals", note: "A yes before it costs more", start: false, team: "One person", scale: "Chains and stand-ins" },
  { name: "Price on a pull request", note: "Before the code is merged", start: false, team: "All repositories", scale: "All repositories" },
  { name: "Your own roles", note: "Who may see what", start: false, team: false, scale: "No limit" },
  { name: "Your own rates", note: "For discounts you agreed yourself", start: false, team: false, scale: "Up to 40 price lists" },
  { name: "An engineer you know", note: "The same person every time", start: false, team: false, scale: "Answers in an hour" },
  { name: "People", note: "Everyone who wants to look", start: "No limit", team: "No limit", scale: "No limit" },
]
