"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import { createToastManager, Toaster } from "@/components/ui/toast"

import { Margin } from "./margin"
import { NoteList } from "./note-list"
import { NotePage } from "./note-page"
import { useNotes } from "./use-notes"

const notices = createToastManager()

export function NotesApp() {
  const notes = useNotes()
  /** On a phone the list and the note take turns. */
  const [reading, setReading] = React.useState(false)
  /** The note that is open in the editor. */
  const [writing, setWriting] = React.useState<string>()
  const { note } = notes

  function remove() {
    if (!note) return
    const undo = notes.remove(note.id)
    setReading(false)
    const notice = notices.add({
      title: `Deleted ${note.title || "the empty note"}`,
      actionProps: {
        children: "Undo",
        onClick: () => {
          undo()
          notices.close(notice)
        },
      },
    })
  }

  return (
    <div className="relative flex h-svh min-h-128 w-full gap-1 overflow-hidden bg-muted p-1.5 text-foreground">
      <NoteList
        notes={notes}
        onOpen={(created) => {
          setReading(true)
          setWriting(created)
        }}
        className={cn("w-full shrink-0 md:flex md:w-72 lg:w-80", reading && "max-md:hidden")}
      />
      <main
        className={cn(
          "flex min-w-0 flex-1 overflow-hidden rounded-xl bg-card shadow-raised ring-1 ring-foreground/10",
          !reading && "max-md:hidden"
        )}
      >
        {note ? (
          <>
            <NotePage
              key={note.id}
              note={note}
              tags={notes.tags}
              writing={writing === note.id}
              onWritingChange={(on) => setWriting(on ? note.id : undefined)}
              onChange={(part) => notes.change(note.id, part)}
              onDelete={remove}
              onBack={() => setReading(false)}
            />
            <Margin
              note={note}
              notes={notes}
              onJump={(line) => {
                setWriting(undefined)
                // Waits until the reading view is on the page.
                window.setTimeout(() => document.getElementById(`line-${line}`)?.scrollIntoView({ block: "start" }))
              }}
            />
          </>
        ) : (
          <div className="m-auto grid justify-items-center gap-3 p-6 text-center text-sm">
            <p className="text-muted-foreground">No note is open.</p>
            <Button onClick={() => setWriting(notes.create())}>Write a new note</Button>
          </div>
        )}
      </main>
      <Toaster toastManager={notices} />
    </div>
  )
}
