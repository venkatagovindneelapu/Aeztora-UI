export type Blank = { name: string; choices?: string[] }

const pattern = /\{\{([^{}]+)\}\}/

function readBlank(inside: string): Blank {
  const [name, choices] = inside.split(":")
  const list = choices?.split("|").map((choice) => choice.trim()).filter(Boolean)
  return { name: name.trim(), choices: list?.length ? list : undefined }
}

/** Cuts a prompt into text and blanks, in order. */
export const partsOf = (text: string): (string | Blank)[] =>
  text.split(new RegExp(pattern, "g")).map((piece, index) => (index % 2 ? readBlank(piece) : piece))

/** Every blank once, even when the text uses it twice. */
export function blanksOf(text: string) {
  const found = new Map<string, Blank>()
  for (const part of partsOf(text)) {
    if (typeof part !== "string" && !found.has(part.name)) found.set(part.name, part)
  }
  return [...found.values()]
}

export const fill = (text: string, values: Record<string, string>) =>
  partsOf(text)
    .map((part) => (typeof part === "string" ? part : values[part.name]?.trim() || `[${part.name}]`))
    .join("")

export function problemIn(text: string) {
  if (!text.trim()) return "Write the prompt first."
  const left = text.replace(new RegExp(pattern, "g"), "")
  if (/\{\{|\}\}/.test(left)) return "A blank is not closed. Write it with two brackets on both sides, like {{owner}}."
  return null
}

export const listOf = (names: string[]) =>
  names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`
