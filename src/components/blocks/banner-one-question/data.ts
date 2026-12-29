export type Question = {
  id: string
  title: string
  low: string
  high: string
  /** How many people chose 1 to 7 before you. */
  answers: number[]
}

export const questions: Question[] = [
  { id: "find", title: "How easy was it to find your train?", low: "I gave up", high: "At once", answers: [38, 61, 94, 187, 402, 731, 516] },
  { id: "price", title: "Did you understand what the ticket costs?", low: "Not at all", high: "To the cent", answers: [112, 143, 208, 251, 377, 489, 402] },
]
