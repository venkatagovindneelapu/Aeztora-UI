"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { PinIcon, PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SearchInput } from "@/components/ui/search-input"

import { colorOf, type Note } from "./data"
import { excerpt, tasksOf } from "./model"
import { Found } from "./note-text"
import type { Notes } from "./use-notes"

/** A small ring that closes as the tasks of a note get done. */
export function TaskRing({ done, total }: { done: number; total: number }) {
  const round = 2 * Math.PI * 6
  return (
    <svg viewBox="0 0 16 16" aria-hidden className="size-3.5 shrink-0 -rotate-90 fill-none stroke-[2.5]">
      <circle cx="8" cy="8" r="6" className="stroke-foreground/15" />
      <circle
        cx="8"
        cy="8"
        r="6"
        strokeDasharray={round}
        strokeDashoffset={round * (1 - (total ? done / total : 0))}
        className={cn(
          "transition-[stroke-dashoffset] duration-250 motion-reduce:transition-none",
          done === total ? "stroke-success" : "stroke-foreground"
        )}
      />
    </svg>
  )
}

/** Cuts the text so the found word is in it. */
function snippet(note: Note, query: string) {
  const text = excerpt(note.body)
  const at = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1
  return at > 50 ? `…${text.slice(text.indexOf(" ", at - 28) + 1)}` : text
}

function Row({ note, active, query, onOpen }: { note: Note; active: boolean; query: string; onOpen: () => void }) {
  const tasks = tasksOf(note.body)
  return (
    <button
      type="button"
      aria-current={active ? "true" : undefined}
      onClick={onOpen}
      className={cn(
        "grid w-full grid-cols-1 gap-1 rounded-lg px-3 py-2.5 text-left text-sm outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
        active ? "bg-card shadow-raised ring-1 ring-foreground/10" : "hover:bg-foreground/5"
      )}
    >
      <span className="flex items-center gap-2">
        <span className="truncate font-medium">
          <Found text={note.title || "Untitled"} query={query} />
        </span>
        {note.pinned ? <PinIcon aria-label="Pinned" className="ml-auto size-3.5 shrink-0 fill-current text-muted-foreground" /> : null}
      </span>
      <span className="line-clamp-2 text-pretty text-muted-foreground">
        <Found text={snippet(note, query) || "Nothing written yet"} query={query} />
      </span>
      <span className="mt-0.5 flex items-center gap-3 text-xs text-muted-foreground tabular-nums">
        <span className="flex gap-1 empty:hidden">
          {note.tags.map((tag) => (
            <span key={tag} title={tag} style={{ background: colorOf(tag) }} className="size-2 rounded-xs">
              <span className="sr-only">{tag}</span>
            </span>
          ))}
        </span>
        <span>{note.edited}</span>
        {tasks.total ? (
          <span className="ml-auto flex items-center gap-1.5">
            <TaskRing {...tasks} />
            <span className="sr-only">Tasks done: </span>
            {tasks.done}/{tasks.total}
          </span>
        ) : null}
      </span>
    </button>
  )
}

export function NoteList({ notes, onOpen, className }: { notes: Notes; onOpen: (created?: string) => void; className?: string }) {
  const { shown, tags, tag, query } = notes
  return (
    <div className={cn("flex min-h-0 flex-col", className)}>
      <header className="flex h-12 shrink-0 items-center gap-2.5 px-3">
        <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <svg viewBox="0 0 16 16" aria-hidden className="size-4 fill-none stroke-current stroke-[1.75] [stroke-linejoin:round]">
            <path d="M3.5 2.5h9v7.5L9 13.5H3.5zM9 13.5V10h3.5" />
          </svg>
        </span>
        <h1 className="text-sm font-semibold">Foolscap</h1>
        <Button
          size="sm"
          className="ml-auto"
          onClick={() => {
            onOpen(notes.create())
          }}
        >
          <PlusIcon data-icon="inline-start" />
          New note
        </Button>
      </header>
      <div className="shrink-0 px-2 pb-2">
        <SearchInput
          aria-label="Search notes"
          placeholder="Search every note"
          shortcut="/"
          value={query}
          onValueChange={notes.setQuery}
          className="bg-card"
        />
      </div>
      <div role="group" aria-label="Show one tag" className="flex shrink-0 flex-wrap gap-1 px-2 pb-2">
        {[null, ...tags].map((item) => (
          <button
            key={item ?? "all"}
            type="button"
            aria-pressed={tag === item}
            onClick={() => notes.setTag(item)}
            className="flex h-6.5 shrink-0 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-muted-foreground outline-none transition-colors hover:bg-foreground/5 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset aria-pressed:bg-foreground aria-pressed:text-background"
          >
            {item ? <span aria-hidden style={{ background: colorOf(item) }} className="size-2 rounded-xs" /> : null}
            {item ?? "All"}
          </button>
        ))}
      </div>
      <div className="relative min-h-0 flex-1 overflow-y-auto px-2 pt-1 pb-3">
        {shown.length ? (
          <ul className="grid grid-cols-1 gap-1">
            {shown.map((note) => (
              <li key={note.id}>
                <Row
                  note={note}
                  active={note.id === notes.note?.id}
                  query={query.trim()}
                  onOpen={() => {
                    notes.open(note.id)
                    onOpen()
                  }}
                />
              </li>
            ))}
          </ul>
        ) : (
          <div className="grid justify-items-start gap-3 px-3 py-6 text-sm">
            <p className="text-pretty text-muted-foreground">
              No note {query.trim() ? `says “${query.trim()}”` : "is here"}
              {tag ? ` in ${tag}` : ""}.
            </p>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                notes.setQuery("")
                notes.setTag(null)
              }}
            >
              Show all notes
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
