"use client"

import * as React from "react"
import { AnimatePresence } from "motion/react"
import { CheckIcon, PlusIcon, Trash2Icon } from "lucide-react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import { everything, firstViews, matches, same, things as start, type Field, type Words } from "./data"
import { ThingTile } from "./thing-tile"
import { Word } from "./word"

export function ViewSentences() {
  const calm = useReducedMotion()
  const [things, setThings] = React.useState(start)
  const [views, setViews] = React.useState(firstViews)
  const [current, setCurrent] = React.useState("act2")
  const [words, setWords] = React.useState<Words>(firstViews[1].words)
  const [naming, setNaming] = React.useState<string | null>(null)

  const view = views.find((other) => other.id === current) ?? views[0]
  const changed = !same(view.words, words)
  const shown = things.filter((thing) => matches(thing, words))
  const word = (field: Field) => <Word field={field} value={words[field]} onChange={(value) => setWords({ ...words, [field]: value })} />

  function open(id: string) {
    setCurrent(id)
    setWords(views.find((other) => other.id === id)?.words ?? everything)
    setNaming(null)
  }
  function add(event: React.FormEvent) {
    event.preventDefault()
    const name = naming?.trim()
    if (!name) return
    const id = `view-${views.length}-${name}`
    setViews([...views, { id, name, words }])
    setCurrent(id)
    setNaming(null)
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <nav aria-label="Saved views" className="relative -mx-4 flex gap-1 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {views.map((other) => (
          <Button key={other.id} variant={other.id === current ? "secondary" : "ghost"} aria-current={other.id === current ? "page" : undefined} onClick={() => open(other.id)}>
            {other.name}
            <span className="text-muted-foreground tabular-nums">{things.filter((thing) => matches(thing, other.words)).length}</span>
          </Button>
        ))}
      </nav>

      <h2 className="mt-8 max-w-5xl font-heading text-4xl leading-snug font-semibold tracking-tight sm:text-6xl sm:leading-tight">
        Show {word("kind")} {word("era")} in {word("room")} that is {word("state")}.
      </h2>

      <div className="mt-8 flex min-h-9 flex-wrap items-center gap-2 border-b pb-4">
        <p className="mr-auto text-sm text-muted-foreground tabular-nums" aria-live="polite">
          {shown.length} of {things.length} props{changed ? ", not saved yet" : `, saved as ${view.name}`}
        </p>
        {naming !== null ? (
          <form onSubmit={add} className="flex w-full gap-1.5 sm:w-auto">
            <Input autoFocus aria-label="Name of the view" placeholder="Name this view" value={naming} onChange={(event) => setNaming(event.target.value)} onKeyDown={(event) => event.key === "Escape" && setNaming(null)} className="sm:w-52" />
            <Button type="submit" disabled={!naming.trim()}>
              Save
            </Button>
          </form>
        ) : changed ? (
          <>
            <Button variant="ghost" onClick={() => setWords(view.words)}>
              Undo changes
            </Button>
            {view.id !== "all" ? (
              <Button variant="outline" onClick={() => setViews(views.map((other) => (other.id === view.id ? { ...other, words } : other)))}>
                <CheckIcon data-icon="inline-start" />
                Change this view
              </Button>
            ) : null}
            <Button onClick={() => setNaming("")}>
              <PlusIcon data-icon="inline-start" />
              Save as new view
            </Button>
          </>
        ) : view.id !== "all" ? (
          <Button variant="ghost" onClick={() => { setViews(views.filter((other) => other.id !== view.id)); setCurrent("all"); setWords(everything) }}>
            <Trash2Icon data-icon="inline-start" />
            Delete view
          </Button>
        ) : null}
      </div>

      <ul className={cn("relative mt-6 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-5", !shown.length && "hidden")}>
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((thing) => (
            <ThingTile key={thing.id} thing={thing} calm={calm} onToggle={() => setThings(things.map((other) => (other.id === thing.id ? { ...other, out: thing.out ? undefined : "Rehearsal, until Friday" } : other)))} />
          ))}
        </AnimatePresence>
      </ul>
      {shown.length === 0 ? (
        <div className="mt-6 border border-dashed py-16 text-center">
          <p className="font-medium">Nothing in the store fits this sentence</p>
          <Button variant="outline" className="mt-4" onClick={() => setWords(everything)}>
            Show everything
          </Button>
        </div>
      ) : null}
    </section>
  )
}
