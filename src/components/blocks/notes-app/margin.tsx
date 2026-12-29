"use client"

import { ArrowUpRightIcon } from "lucide-react"

import type { Note } from "./data"
import { readBlocks, tasksOf } from "./model"
import { TaskRing } from "./note-list"
import type { Notes } from "./use-notes"

const marks = [
  ["## Heading", "A part of the note"],
  ["- Point", "A list"],
  ["- [ ] Task", "Something to tick"],
  ["> Quote", "A line that stands out"],
  ["**bold**", "And _italic_"],
]

const label = "font-mono text-[0.6875rem] tracking-widest text-muted-foreground uppercase"
const row =
  "-mx-2 flex min-h-7.5 w-[calc(100%+--spacing(4))] items-center gap-2 rounded-md px-2 py-1 text-left text-sm text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"

/** What is around the note: its parts, what is left to do, and notes with the same tags. */
export function Margin({
  note,
  notes,
  onJump,
}: {
  note: Note
  notes: Notes
  /** Brings the heading on this line of the text into view. */
  onJump: (line: number) => void
}) {
  const headings = readBlocks(note.body).filter((block) => block.type === "heading")
  const tasks = tasksOf(note.body)
  const near = notes.all.filter((other) => other.id !== note.id && other.tags.some((tag) => note.tags.includes(tag))).slice(0, 4)

  return (
    <aside aria-label="About this note" className="relative hidden w-60 shrink-0 flex-col gap-7 overflow-y-auto border-l px-5 py-5 xl:flex">
      {!tasks.total && !headings.length && !near.length ? (
        <section>
          <h2 className={label}>What you can type</h2>
          <dl className="mt-3 grid gap-3 text-sm">
            {marks.map(([mark, meaning]) => (
              <div key={mark}>
                <dt className="font-mono text-[0.8125rem]">{mark}</dt>
                <dd className="text-muted-foreground">{meaning}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}
      {tasks.total ? (
        <section>
          <h2 className={label}>To do</h2>
          <p className="mt-2 text-4xl leading-none font-semibold tracking-tight tabular-nums">
            {tasks.total - tasks.done}
            <span className="ml-2 text-sm font-normal tracking-normal text-muted-foreground">
              left of {tasks.total}
            </span>
          </p>
          <div aria-hidden className="mt-3 flex gap-1">
            {Array.from({ length: tasks.total }, (_, i) => (
              <span
                key={i}
                className={`h-1.5 flex-1 rounded-xs transition-colors duration-250 motion-reduce:transition-none ${i < tasks.done ? "bg-foreground" : "bg-foreground/12"}`}
              />
            ))}
          </div>
        </section>
      ) : null}
      {headings.length ? (
        <section>
          <h2 className={label}>In this note</h2>
          <ol className="mt-1.5">
            {headings.map((heading, i) => (
              <li key={heading.line}>
                <button type="button" onClick={() => onJump(heading.line)} className={row}>
                  <span className="font-mono text-xs tabular-nums">{i + 1}</span>
                  <span className="truncate">{"text" in heading ? heading.text : ""}</span>
                </button>
              </li>
            ))}
          </ol>
        </section>
      ) : null}
      {near.length ? (
        <section>
          <h2 className={label}>Same tags</h2>
          <ul className="mt-1.5">
            {near.map((other) => {
              const count = tasksOf(other.body)
              return (
                <li key={other.id}>
                  <button type="button" onClick={() => notes.open(other.id)} className={row}>
                    <span className="min-w-0 flex-1 truncate">{other.title || "Untitled"}</span>
                    {count.total ? <TaskRing {...count} /> : <ArrowUpRightIcon aria-hidden className="size-3.5 shrink-0" />}
                  </button>
                </li>
              )
            })}
          </ul>
        </section>
      ) : null}
    </aside>
  )
}
