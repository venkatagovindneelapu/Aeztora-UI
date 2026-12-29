"use client"

import * as React from "react"

import { firstNotes, type Note } from "./data"

/** The inbox. Every other cell puts its news in here. */
export function useNotes() {
  const [notes, setNotes] = React.useState(firstNotes)

  const notify = React.useCallback(
    (note: Pick<Note, "who" | "kind" | "text" | "target">) =>
      setNotes((now) => [
        { ...note, id: now[0].id + 1, time: "now", unread: true },
        ...now.slice(0, 20),
      ]),
    []
  )
  const read = React.useCallback(
    (id?: number) =>
      setNotes((now) =>
        now.map((note) => (id === undefined || note.id === id ? { ...note, unread: false } : note))
      ),
    []
  )

  return { notes, notify, read }
}

export type Notify = ReturnType<typeof useNotes>["notify"]
