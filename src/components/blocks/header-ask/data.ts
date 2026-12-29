export const links = [
  { path: "chat", name: "Chat" },
  { path: "canvas", name: "Canvas" },
  { path: "voice", name: "Voice" },
  { path: "assistants", name: "Assistants" },
  { path: "pricing", name: "Pricing" },
]

export interface Suggestion {
  text: string
  /** What happens: a new chat starts, or a page of this site opens. */
  kind: "Ask" | "Page"
  href: string
}

export const suggestions: Suggestion[] = [
  { text: "Compare these two rental contracts", kind: "Ask", href: "#chat" },
  { text: "What changed in the budget since October?", kind: "Ask", href: "#chat" },
  { text: "Turn my notes into a page I can share", kind: "Ask", href: "#canvas" },
  { text: "Practise a job interview out loud", kind: "Ask", href: "#voice" },
  { text: "How much does Oriel cost?", kind: "Page", href: "#pricing" },
  { text: "Make an assistant for my team", kind: "Page", href: "#assistants" },
]

export function find(query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  return suggestions.filter(({ text }) => words.every((word) => text.toLowerCase().includes(word)))
}
