"use client"

import * as React from "react"
import { CheckIcon, RotateCcwIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

import { Cover } from "./cover"
import { notes } from "./data"

export function NotesCoverSheet() {
  const [round, setRound] = React.useState(notes.map((note) => note.id))
  const [open, setOpen] = React.useState(2)
  const [knew, setKnew] = React.useState<Record<string, boolean>>({ where: true })
  const [stops, setStops] = React.useState<number[]>([])
  const list = React.useRef<HTMLOListElement>(null)

  const rows = notes.filter((note) => round.includes(note.id))
  const good = rows.filter((note) => knew[note.id]).length
  const again = rows.filter((note) => knew[note.id] === false).map((note) => note.id)
  const over = open === rows.length && rows.every((note) => knew[note.id] !== undefined)

  // The sheet rests exactly on the lines between two notes, so it needs to know where they are.
  React.useLayoutEffect(() => {
    const node = list.current
    if (!node) return
    const measure = () => setStops([0, ...[...node.children].map((row) => (row as HTMLElement).offsetTop + (row as HTMLElement).offsetHeight)])
    measure()
    const sizes = new ResizeObserver(measure)
    sizes.observe(node)
    return () => sizes.disconnect()
  }, [round])

  const begin = (ids: string[]) => {
    setRound(ids)
    setKnew({})
    setOpen(0)
  }

  return (
    <section aria-labelledby="notes-cover-sheet-title" className="w-full bg-background py-14 text-foreground sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <p className="text-sm text-muted-foreground">Biology, lecture 6, 14 October</p>
            <h2 id="notes-cover-sheet-title" className="mt-2 font-heading text-4xl leading-[1.05] font-semibold tracking-[-0.03em] text-balance sm:text-6xl">
              How a leaf makes sugar
            </h2>
          </div>
          <p role="status" className="text-sm text-muted-foreground tabular-nums">
            <span className="block font-heading text-4xl leading-none font-semibold text-foreground">
              {good}/{rows.length}
            </span>
            known this round
          </p>
        </header>

        <div className="relative mt-8 border-y-2 border-foreground/70">
          <span aria-hidden className="absolute inset-y-0 left-[36%] w-px bg-destructive/60 sm:left-[38%]" />
          <ol ref={list}>
            {rows.map((note, i) => {
              const seen = i < open
              const mark = knew[note.id]
              return (
                <li key={note.id} className="grid min-h-24 grid-cols-[36%_1fr] border-b last:border-b-0 sm:min-h-28 sm:grid-cols-[38%_1fr]">
                  <p className={`py-4 pr-3 font-heading text-base leading-snug font-medium text-balance transition-colors sm:py-5 sm:pr-8 sm:text-2xl ${i > open ? "text-muted-foreground" : ""}`}>{note.ask}</p>
                  <div aria-hidden={!seen} inert={!seen} className="flex items-start justify-between gap-2 py-4 pl-3 sm:gap-6 sm:py-5 sm:pl-6">
                    <p className={note.big ? "font-serif text-lg text-balance sm:text-3xl" : "text-sm text-pretty sm:text-base"}>{note.note}</p>
                    <span className="flex shrink-0 max-sm:flex-col">
                      <Button variant={mark === true ? "secondary" : "ghost"} size="icon" aria-pressed={mark === true} aria-label={`I knew it: ${note.ask}`} onClick={() => setKnew({ ...knew, [note.id]: true })} className={mark === true ? "text-success" : "text-muted-foreground"}>
                        <CheckIcon />
                      </Button>
                      <Button variant={mark === false ? "secondary" : "ghost"} size="icon" aria-pressed={mark === false} aria-label={`I did not know it: ${note.ask}`} onClick={() => setKnew({ ...knew, [note.id]: false })} className={mark === false ? "text-destructive" : "text-muted-foreground"}>
                        <XIcon />
                      </Button>
                    </span>
                  </div>
                </li>
              )
            })}
          </ol>
          {open < rows.length && stops.length ? <Cover stops={stops} open={open} onOpen={setOpen} /> : null}
        </div>

        <footer className="mt-5 flex min-h-16 flex-wrap items-center justify-between gap-4">
          <p className="max-w-md text-sm text-pretty text-muted-foreground">
            {over ? (again.length === 0 ? "You knew all of them. Come back in three days." : again.length === 1 ? "One was missing. Do only that one again." : `${again.length} were missing. Do only those again.`) : open === rows.length ? "Say for every line if you knew it." : "Answer in your head first. Then pull the sheet to the next line."}
          </p>
          <div className="flex gap-2">
            {again.length > 0 ? (
              <Button size="lg" onClick={() => begin(again)}>
                <RotateCcwIcon />
                Only what I missed
              </Button>
            ) : null}
            <Button size="lg" variant="outline" onClick={() => begin(notes.map((note) => note.id))}>
              From the top
            </Button>
          </div>
        </footer>
      </div>
    </section>
  )
}
