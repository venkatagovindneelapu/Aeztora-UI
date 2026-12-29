export type Piece = { id: string; kind: "Fiction" | "Essay" | "Report"; year: number; words: number; title: string; where: string; first: string; next: string }

/** Sample texts, written for this block. */
export const pieces: Piece[] = [
  { id: "salt", kind: "Fiction", year: 2026, words: 6200, title: "Salt for the Bishop", where: "Lantern Quarterly", first: "The goat was a mistake.", next: "Everyone in the village said so later, and most of them had said so at the time. But the bishop had written that he was coming, and he had written that he was fond of goats, and nobody had thought to ask in which way." },
  { id: "lift", kind: "Essay", year: 2025, words: 2100, title: "Going Up", where: "The Side Door", first: "My father repaired lifts for forty years and always took the stairs.", next: "He never explained it. When I asked, he would look at the ceiling, as if the answer was stuck between two floors. I was thirty before I understood that it was not fear. It was manners." },
  { id: "night", kind: "Report", year: 2024, words: 8900, title: "The Last Night Train North", where: "Harbour Review", first: "At 23:52 the guard counts eleven passengers, one cello and a wedding cake.", next: "The cake has its own bed. The cello does not, and its owner has been arguing about this since the first station. In four hours the line will close for good, and no one on board has mentioned it yet." },
  { id: "rain", kind: "Fiction", year: 2024, words: 1400, title: "Weather", where: "Read on the radio", first: "It rained upwards.", next: "Not much, and not for long, and only behind the post office. Mrs Adair moved her bicycle and went on with her day." },
  { id: "bees", kind: "Report", year: 2023, words: 5300, title: "Who Owns a Swarm", where: "Fieldnotes", first: "By law, a bee belongs to you for as long as you can see it.", next: "Peter Oduya is sixty-eight and runs badly. On the third of May he ran for two kilometres, through a school and a car park, with his eyes on the sky." },
  { id: "keys", kind: "Essay", year: 2022, words: 1800, title: "Eleven Keys", where: "The Side Door", first: "I still have the key to a flat that burned down.", next: "It opens nothing, and I have moved it to every new ring for nineteen years. Last week a locksmith held it up and said that it was a good key. I was absurdly proud." },
]
export const kinds = ["Everything", "Fiction", "Essay", "Report"] as const
export const orders = [
  { id: "new", name: "Newest" },
  { id: "short", name: "Shortest read" },
] as const
export const minutes = (words: number) => Math.round(words / 230)
/** The shorter the sentence, the louder it is said. */
export const sizeOf = (text: string) => (text.length < 28 ? "text-5xl sm:text-8xl" : text.length < 62 ? "text-3xl sm:text-6xl" : "text-2xl sm:text-5xl")
