type Item = { line: number; text: string; done?: boolean }

/** `line` is where the block starts in the text, so a tick can find its way back. */
export type Block =
  | { type: "text" | "heading" | "quote"; line: number; text: string }
  | { type: "list"; line: number; ordered: boolean; items: Item[] }
  | { type: "tasks"; line: number; items: Item[] }

const TASK = /^- \[( |x)\] (.*)$/
const BULLET = /^- (.*)$/
const NUMBER = /^\d+\. (.*)$/

export function readBlocks(body: string): Block[] {
  const blocks: Block[] = []
  body.split("\n").forEach((raw, line) => {
    const text = raw.trim()
    if (!text) return
    const last = blocks.at(-1)
    const task = TASK.exec(text)
    if (task) {
      const item = { line, text: task[2], done: task[1] === "x" }
      if (last?.type === "tasks") last.items.push(item)
      else blocks.push({ type: "tasks", line, items: [item] })
      return
    }
    const point = BULLET.exec(text) ?? NUMBER.exec(text)
    if (point) {
      const ordered = !text.startsWith("-")
      const item = { line, text: point[1] }
      if (last?.type === "list" && last.ordered === ordered) last.items.push(item)
      else blocks.push({ type: "list", line, ordered, items: [item] })
      return
    }
    if (text.startsWith("## ")) blocks.push({ type: "heading", line, text: text.slice(3) })
    else if (text.startsWith("> ")) blocks.push({ type: "quote", line, text: text.slice(2) })
    else blocks.push({ type: "text", line, text })
  })
  return blocks
}

/** Turns "[ ]" into "[x]" on one line, and back. */
export function tick(body: string, line: number) {
  return body
    .split("\n")
    .map((text, i) =>
      i !== line ? text : text.includes("[ ]") ? text.replace("[ ]", "[x]") : text.replace("[x]", "[ ]")
    )
    .join("\n")
}

export function tasksOf(body: string) {
  const all = body.match(/^\s*- \[( |x)\] /gm) ?? []
  return { total: all.length, done: all.filter((task) => task.includes("x")).length }
}

/** The text without its marks, for the list and for the word count. */
export const plain = (body: string) =>
  body
    .replace(/^\s*(## |> |- \[( |x)\] |- |\d+\. )/gm, "")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim()

/** The same for the list: without the headings, and with a stop after every line. */
export const excerpt = (body: string) =>
  body
    .split("\n")
    .filter((line) => line.trim() && !line.startsWith("## "))
    .map((line) => plain(line).replace(/([^.,:;!?])$/, "$1."))
    .join(" ")

export const wordsIn = (body: string) => plain(body).split(" ").filter(Boolean).length

export type Mark = "bold" | "italic" | "code" | "heading" | "quote" | "list" | "tasks"

const AROUND: Partial<Record<Mark, string>> = { bold: "**", italic: "_", code: "`" }
const BEFORE: Partial<Record<Mark, string>> = { heading: "## ", quote: "> ", list: "- ", tasks: "- [ ] " }
const ANY_BEFORE = /^(## |> |- \[[ x]\] |- |\d+\. )/

/** What the toolbar does to the text, and where the selection goes. Pressing again takes the mark off. */
export function applyMark(body: string, start: number, end: number, mark: Mark) {
  const around = AROUND[mark]
  if (around) {
    const size = around.length
    const inside = body.slice(start, end)
    if (body.slice(start - size, start) === around && body.slice(end, end + size) === around)
      return {
        body: body.slice(0, start - size) + inside + body.slice(end + size),
        start: start - size,
        end: end - size,
      }
    return {
      body: body.slice(0, start) + around + inside + around + body.slice(end),
      start: start + size,
      end: end + size,
    }
  }

  const before = BEFORE[mark] ?? ""
  const from = body.lastIndexOf("\n", start - 1) + 1
  const next = body.indexOf("\n", end)
  const to = next < 0 ? body.length : next
  const lines = body.slice(from, to).split("\n")
  const off = lines.every((line) => line.startsWith(before) && ANY_BEFORE.exec(line)?.[0] === before)
  const changed = lines.map((line) => (off ? "" : before) + line.replace(ANY_BEFORE, "")).join("\n")
  return { body: body.slice(0, from) + changed + body.slice(to), start: from + changed.length, end: from + changed.length }
}
