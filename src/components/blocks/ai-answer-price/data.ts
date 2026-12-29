/** Prices are euros for a million tokens, read (what goes in) and written (what comes out). */
export const models = [
  { id: "wren", name: "Wren", note: "Quick", read: 0.25, write: 1.25 },
  { id: "heron", name: "Heron", note: "Everyday", read: 3, write: 15 },
  { id: "crane", name: "Crane", note: "Deep", read: 5, write: 25 },
] as const

export type ModelId = (typeof models)[number]["id"]

export type PieceId = "rules" | "files" | "history" | "question" | "thinking" | "answer"

export const pieces: { id: PieceId; name: string; tokens: number; written?: boolean; about: string }[] = [
  { id: "rules", name: "Your rules", tokens: 3200, about: "How it should talk and what it may do. Sent again with every question." },
  { id: "files", name: "Files", tokens: 9800, about: "The whole staff handbook, 24 pages, for a question about one of them." },
  { id: "history", name: "Earlier messages", tokens: 6400, about: "The eighteen messages before this one, word for word." },
  { id: "question", name: "The question", tokens: 40, about: "May I carry five days of leave over to next year?" },
  { id: "thinking", name: "Thinking", tokens: 1900, written: true, about: "Notes it writes for itself first. You pay for them like an answer." },
  { id: "answer", name: "The answer", tokens: 260, written: true, about: "The four sentences a person reads." },
]

export type SavingId = "warm" | "pages" | "sum" | "think"

export const savings: { id: SavingId; name: string; note: string }[] = [
  { id: "warm", name: "Keep the rules ready", note: "Rules cost a tenth when they do not change" },
  { id: "pages", name: "Send only the page that fits", note: "2 pages in place of 24" },
  { id: "sum", name: "Sum up earlier messages", note: "Eighteen messages in 700 tokens" },
  { id: "think", name: "Think less on easy questions", note: "600 tokens in place of 1,900" },
]

export type Priced = (typeof pieces)[number] & { cost: number }

export function priceOf(modelId: ModelId, on: SavingId[]): Priced[] {
  const model = models.find((item) => item.id === modelId) ?? models[1]
  return pieces.map((piece) => {
    let { tokens, about } = piece
    if (piece.id === "files" && on.includes("pages")) [tokens, about] = [820, "Only the two pages about leave. The other 22 stay at home."]
    if (piece.id === "history" && on.includes("sum")) [tokens, about] = [700, "What was said before, in one short paragraph."]
    if (piece.id === "thinking" && on.includes("think")) [tokens, about] = [600, "A few lines of notes. Enough for a question with one answer."]
    const rate = (piece.written ? model.write : model.read) * (piece.id === "rules" && on.includes("warm") ? 0.1 : 1)
    return { ...piece, tokens, about, cost: (tokens * rate) / 1_000_000 }
  })
}

export const sum = (list: Priced[]) => list.reduce((total, item) => total + item.cost, 0)

/** Stops on the slider for answers a month. */
export const volumes = [500, 1000, 2500, 5000, 10000, 25000, 50000, 100000, 250000, 500000]
