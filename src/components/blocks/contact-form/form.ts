export type Topic = "sample" | "order" | "project" | "other"

export const topics: { id: Topic; label: string; reply: string }[] = [
  { id: "sample", label: "A sample", reply: "Samples leave on Tuesdays." },
  { id: "order", label: "An order", reply: "We look up your order first." },
  { id: "project", label: "A project", reply: "Expect a drawing and a price." },
  { id: "other", label: "Other", reply: "Anything at all." },
]

export type Values = {
  topic: Topic
  name: string
  email: string
  order: string
  area: string
  message: string
}

export const empty: Values = {
  topic: "sample",
  name: "",
  email: "",
  order: "",
  area: "",
  message: "",
}

export type Errors = Partial<Record<keyof Values, string>>

export const MESSAGE_LIMIT = 800

/** What is wrong with each field, in words that say how to put it right. */
export function validate(values: Values): Errors {
  const errors: Errors = {}
  if (!values.name.trim()) errors.name = "Tell us what to call you."
  if (!values.email.trim())
    errors.email = "Add an email so we can answer."
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "Check this address. It should look like ana@example.org."
  if (values.topic === "order" && !/^\d{5}$/.test(values.order.trim()))
    errors.order = "Five digits, from the subject of your confirmation email."
  if (values.topic === "project" && values.area && !(Number(values.area) > 0))
    errors.area = "Type a number, or leave this empty if you don't know yet."
  if (values.message.trim().length < 10)
    errors.message = "Write a sentence or two so we can help."
  return errors
}

/** The order people read the form in, so the first problem gets the focus. */
export const fieldOrder: (keyof Values)[] = [
  "name",
  "email",
  "order",
  "area",
  "message",
]

export const messageHint: Record<Topic, string> = {
  sample: "Which glazes would you like to see? Up to four are free.",
  order: "What happened, and what would put it right?",
  project: "What is the room, and when do you hope to start?",
  other: "What's on your mind?",
}
