import { samplePhoto } from "@/lib/sample-photos"

// Sample photo. Put your own in its place.
export const photo = { src: samplePhoto("grinder"), alt: "A hand coffee grinder with a brass crank, filled with roasted beans" }

export type Fact = {
  id: string
  text: string
  /** Above zero speaks for buying, below zero against it. */
  weight: number
  /** What to do when this is the reason not to buy. */
  instead?: string
}

export const facts: Fact[] = [
  { id: "small", text: "I drink one or two cups a day", weight: 2 },
  { id: "sleep", text: "Somebody sleeps while I make coffee", weight: 2 },
  { id: "travel", text: "I take my coffee with me when I travel", weight: 2 },
  { id: "space", text: "My kitchen counter is full", weight: 1 },
  { id: "family", text: "I make coffee for four or more", weight: -4, instead: "Get a used electric grinder with steel burrs, from about €90. Cranking for four takes three minutes." },
  { id: "wrist", text: "My wrist or shoulder hurts", weight: -5, instead: "Ask your roaster to grind it for you. It is free, and good for a week." },
  { id: "owned", text: "I already own a burr grinder", weight: -3, instead: "Keep it. New burrs for it cost about €25 and taste like a new machine." },
  { id: "ground", text: "I like the coffee I buy ground", weight: -3, instead: "Then nothing is wrong with your coffee. Spend the €168 on better beans." },
]

export const verdicts = {
  yes: "Yes",
  maybe: "Maybe",
  no: "No",
}
export type Verdict = keyof typeof verdicts

export function judge(chosen: string[]) {
  const picked = facts.filter((fact) => chosen.includes(fact.id))
  const score = picked.reduce((sum, fact) => sum + fact.weight, 0)
  const verdict: Verdict = score >= 2 ? "yes" : score >= 0 ? "maybe" : "no"
  const against = picked.filter((fact) => fact.weight < 0).sort((a, b) => a.weight - b.weight)[0]
  return { verdict, score, against, pro: picked.filter((fact) => fact.weight > 0).length, con: picked.filter((fact) => fact.weight < 0).length }
}
