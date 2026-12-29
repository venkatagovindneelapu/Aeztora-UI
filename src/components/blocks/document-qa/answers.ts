import { clauses, points } from "./lease"

/** `text` marks each source with the number of the point, like [7.1]. */
export type Answer = { id: string; question: string; text: string }

type Sample = { question: string; words: RegExp; text: string }

const samples: Sample[] = [
  {
    question: "What if I pay the rent late?",
    words: /late|interest|miss/i,
    text: "Nothing happens for fourteen days. After that you owe interest, counted from the day the rent was due. [2.3] After twenty-one days and one written reminder, the landlord can end the lease. [2.4]",
  },
  {
    question: "Can I leave before the six years are up?",
    words: /leave|early|break|end|quit|move out/i,
    text: "Yes, once. You can end the lease on 31 May 2029 if you write to the landlord by 30 November 2028. [7.1] All rent has to be paid on the day you give notice, or it does not count. [7.2]\n\nThere is a second way out. If you sell the bakery, the buyer can take over the lease with the landlord’s consent. [8.2]",
  },
  {
    question: "Can I put in a second oven?",
    words: /oven|flue|gas|wiring|alter|install/i,
    text: "Yes, but ask first. New gas, wiring or a flue needs the landlord’s written consent. [5.1] They have twenty-one days to answer, and no answer counts as a yes. [5.2]\n\nWhen you leave you have to take the oven out, unless they agreed in writing that it can stay. [5.3]",
  },
  {
    question: "Who fixes the roof?",
    words: /roof|leak|repair|fix|broken/i,
    text: "The landlord repairs the roof. [4.1] You pay 12% of what repairs and insurance cost them that year, up to £2,400. [4.3] Damage inside the unit is yours to fix. [4.2]",
  },
  {
    question: "When can flour come?",
    words: /deliver|flour|lorry|sunday|load/i,
    text: "From 6:30 to 19:00, Monday to Saturday. [6.2] You can bake at any hour, [6.1] but a lorry on a Sunday breaks the lease.",
  },
  {
    question: "Can the rent go up?",
    words: /rent|increase|go up|cost|price/i,
    text: "Once, on 1 June 2029, and by 9% at most. [2.2] You pay £1,850 a month now, [2.1] so the most it can become is £2,016.50.",
  },
]

export const firstAnswers: Answer[] = samples.slice(0, 3).map(({ question, text }, index) => ({
  id: `a${index}`,
  question,
  text,
}))

export const ideas = samples.slice(3).map((sample) => sample.question)

export const explain = (title: string) => `What does “${title}” mean for me?`

const notFound = `The lease says nothing about this. I read all ${points.length} points.\n\nYou can ask the landlord in writing, so that their answer can be added to the lease.`

/** Finds the sample answer that fits. Swap this for a call to your own model. */
export function findAnswer(question: string) {
  const clause = clauses.find((item) => explain(item.title) === question)
  if (clause) return clause.plain
  const exact = samples.find((sample) => sample.question === question)
  return (exact ?? samples.find((sample) => sample.words.test(question)))?.text ?? notFound
}

/** The points an answer rests on, in the order they are first named. */
export const sourcesOf = (text: string) => [...new Set([...text.matchAll(/\[(\d\.\d)\]/g)].map((match) => match[1]))]
