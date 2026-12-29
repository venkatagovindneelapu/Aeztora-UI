"use client"

import * as React from "react"

import { firstNotes, tagColors, type Note } from "./data"

/** All notes, the one that is open, and what the list shows. */
export function useNotes() {
  const [all, setAll] = React.useState(firstNotes)
  const [openId, setOpenId] = React.useState<string | undefined>(firstNotes[0].id)
  const [query, setQuery] = React.useState("")
  const [tag, setTag] = React.useState<string | null>(null)
  const count = React.useRef(0)

  const words = query.trim().toLowerCase()
  const shown = all
    .filter((note) => !tag || note.tags.includes(tag))
    .filter((note) => !words || `${note.title}\n${note.body}`.toLowerCase().includes(words))
    // A stable sort: pinned ones first, the rest stays in the order it was edited.
    .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)))

  const tags = [...new Set([...Object.keys(tagColors), ...all.flatMap((note) => note.tags)])].filter((name) =>
    all.some((note) => note.tags.includes(name))
  )

  const change = (id: string, part: Partial<Note>) =>
    setAll((now) =>
      now.map((note) =>
        note.id === id ? { ...note, ...part, edited: "body" in part || "title" in part ? "Just now" : note.edited } : note
      )
    )

  /** Opens an empty note and gives back its id. */
  function create() {
    const note: Note = { id: `n${count.current++}`, title: "", body: "", tags: tag ? [tag] : [], edited: "Just now" }
    setAll((now) => [note, ...now])
    setQuery("")
    setOpenId(note.id)
    return note.id
  }

  /** Takes a note out and gives back the way to undo it. */
  function remove(id: string) {
    const before = all
    const next = shown[shown.findIndex((note) => note.id === id) + 1] ?? shown.find((note) => note.id !== id)
    setAll((now) => now.filter((note) => note.id !== id))
    setOpenId(next?.id)
    return () => {
      setAll(before)
      setOpenId(id)
    }
  }

  return {
    note: all.find((note) => note.id === openId),
    all,
    shown,
    tags,
    query,
    setQuery,
    tag,
    setTag,
    open: setOpenId,
    change,
    create,
    remove,
  }
}

export type Notes = ReturnType<typeof useNotes>
