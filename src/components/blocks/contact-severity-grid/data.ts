export type PlanId = "standard" | "care" | "always"

export const plans: { id: PlanId; name: string; hours: string }[] = [
  { id: "standard", name: "Standard", hours: "Weekdays, 9 to 17" },
  { id: "care", name: "Care", hours: "Every day, 7 to 22" },
  { id: "always", name: "Always", hours: "Day and night" },
]

export const impact = [
  { name: "One person", note: "The rest keeps working" },
  { name: "A team", note: "A shift or a site is held up" },
  { name: "Everyone", note: "The whole company stands still" },
]

export const urgency = [
  { name: "It can wait", note: "There is a way around" },
  { name: "Today", note: "It costs us time by the hour" },
  { name: "Right now", note: "Nothing moves until it is solved" },
]

export type Level = 1 | 2 | 3 | 4

/** Rows are impact from small to large, columns are urgency. */
export const matrix: Level[][] = [
  [4, 4, 3],
  [4, 3, 2],
  [3, 2, 1],
]

export const levels: Record<
  Level,
  { name: string; answer: Record<PlanId, string>; updates: string; road: string; address: string; href: string; who: { name: string; job: string }[]; example: string }
> = {
  1: { name: "Everything stops", answer: { standard: "2 h", care: "30 min", always: "10 min" }, updates: "Every 30 minutes, by phone", road: "Call the red line", address: "0800 555 0119", href: "tel:08005550119", who: [{ name: "Emeka Dahl", job: "Engineer on duty" }, { name: "Marit Oslund", job: "Head of operations" }, { name: "Viktor Reuss", job: "Writes your updates" }], example: "No till in any shop can take a payment." },
  2: { name: "Work is blocked", answer: { standard: "6 h", care: "2 h", always: "45 min" }, updates: "Every 2 hours, by mail", road: "Call support", address: "0800 555 0112", href: "tel:08005550112", who: [{ name: "Emeka Dahl", job: "Engineer on duty" }, { name: "Priya Lowe", job: "Knows your set-up" }], example: "The warehouse can pick, but no label comes out." },
  3: { name: "Work is slower", answer: { standard: "1 day", care: "8 h", always: "4 h" }, updates: "Once a day, by mail", road: "Open a chat", address: "Chat in the app", href: "#chat", who: [{ name: "Priya Lowe", job: "Knows your set-up" }], example: "Reports take ten minutes instead of one." },
  4: { name: "A question", answer: { standard: "3 days", care: "2 days", always: "1 day" }, updates: "When there is an answer", road: "Write to us", address: "help@tillwork.example", href: "mailto:help@tillwork.example", who: [{ name: "Leif Arden", job: "Answers questions" }], example: "Can the receipt show our new logo?" },
}
