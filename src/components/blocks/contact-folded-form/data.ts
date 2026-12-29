export type Answers = { work: string; boat: string; length: number; month: string; more: string; name: string; phone: string }

export const empty: Answers = { work: "", boat: "", length: 9, month: "", more: "", name: "", phone: "" }

export const works = ["It leaks", "Engine", "Paint", "Mast and rig", "Winter bed"]

/** Free places in the shed per month. Zero means the shed is full. */
export const months = [
  { name: "Jan", free: 0 },
  { name: "Feb", free: 1 },
  { name: "Mar", free: 0 },
  { name: "Apr", free: 2 },
  { name: "May", free: 4 },
  { name: "Jun", free: 5 },
]

export const folds = [
  { id: "work", title: "What does she need?" },
  { id: "boat", title: "Tell us about the boat" },
  { id: "month", title: "When can she come?" },
  { id: "more", title: "What else should we know?" },
  { id: "you", title: "Who do we ring?" },
] as const

/** What is still missing on a fold. Nothing means you may go on. */
export function missing(step: number, answers: Answers): { field: keyof Answers; text: string } | undefined {
  if (step === 0 && !answers.work) return { field: "work", text: "Pick one. If it is two things, take the worse one." }
  if (step === 1 && !answers.boat.trim()) return { field: "boat", text: "Give us her name, or the make if she has none." }
  if (step === 2 && !answers.month) return { field: "month", text: "Pick a month with a free place." }
  if (step === 4 && !answers.name.trim()) return { field: "name", text: "Tell us who to ask for." }
  if (step === 4 && answers.phone.replace(/\D/g, "").length < 7) return { field: "phone", text: "Add a phone number with its area code." }
  return undefined
}

/** The answer as it stands on the narrow spine. */
export function spine(step: number, answers: Answers) {
  return [answers.work, answers.boat && `${answers.boat}, ${answers.length} m`, answers.month, answers.more ? "A note" : "Nothing else", answers.name][step]
}
