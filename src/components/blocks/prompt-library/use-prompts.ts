"use client"

import * as React from "react"

import { firstPrompts, type Prompt } from "./data"

export type View = { tag: string; query: string; sort: "used" | "name" | "uses" }
export type Draft = Pick<Prompt, "name" | "tag" | "text">

const age = (prompt: Prompt) => (prompt.added && !prompt.uses ? -1 : (prompt.daysAgo ?? 999))

const orders: Record<View["sort"], (a: Prompt, b: Prompt) => number> = {
  used: (a, b) => age(a) - age(b) || b.uses - a.uses,
  uses: (a, b) => b.uses - a.uses,
  name: (a, b) => a.name.localeCompare(b.name),
}

export function usePrompts() {
  const [prompts, setPrompts] = React.useState(firstPrompts)
  const [view, setView] = React.useState<View>({ tag: "All", query: "", sort: "used" })
  const [removed, setRemoved] = React.useState<{ prompt: Prompt; at: number } | null>(null)

  const change = (id: string, part: Partial<Prompt>) =>
    setPrompts((all) => all.map((prompt) => (prompt.id === id ? { ...prompt, ...part } : prompt)))

  const inTag = (prompt: Prompt, tag: string) => tag === "All" || (tag === "Starred" ? !!prompt.starred : prompt.tag === tag)
  const words = view.query.trim().toLowerCase()

  return {
    prompts,
    view,
    look: (part: Partial<View>) => setView({ ...view, ...part }),
    shown: prompts
      .filter((prompt) => inTag(prompt, view.tag) && `${prompt.name} ${prompt.text}`.toLowerCase().includes(words))
      .sort(orders[view.sort]),
    count: (tag: string) => prompts.filter((prompt) => inTag(prompt, tag)).length,
    removed: removed?.prompt ?? null,
    star: (prompt: Prompt) => change(prompt.id, { starred: !prompt.starred }),
    use: (prompt: Prompt) => change(prompt.id, { uses: prompt.uses + 1, daysAgo: 0 }),
    save(draft: Draft, id?: string) {
      if (id) {
        change(id, draft)
        return id
      }
      const added = `p${Date.now()}`
      setPrompts([{ ...draft, id: added, uses: 0, added: true }, ...prompts])
      // A new prompt has to be in sight, whatever was filtered before.
      setView({ tag: "All", query: "", sort: "used" })
      return added
    },
    remove(prompt: Prompt) {
      setRemoved({ prompt, at: prompts.indexOf(prompt) })
      setPrompts(prompts.filter((item) => item.id !== prompt.id))
    },
    undo() {
      if (removed) setPrompts([...prompts.slice(0, removed.at), removed.prompt, ...prompts.slice(removed.at)])
      setRemoved(null)
    },
    forget: () => setRemoved(null),
  }
}
