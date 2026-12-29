"use client"

import * as React from "react"
import { flushSync } from "react-dom"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"

import { Board, type Flight } from "./board"
import { alike, firstTags, type Tag } from "./data"
import { Alike, ManyTags, OneTag } from "./details"

const spot = (id: string) => document.getElementById(`settings-tag-${id}`)?.getBoundingClientRect()

export function SettingsTags() {
  const [tags, setTags] = React.useState(firstTags)
  const [picked, setPicked] = React.useState<string[]>([])
  const [keep, setKeep] = React.useState("")
  const [flight, setFlight] = React.useState<Flight>({})
  const [undo, setUndo] = React.useState<{ tags: Tag[]; words: string } | null>(null)

  const chosen = tags.filter((tag) => picked.includes(tag.id))
  const most = chosen.reduce<Tag | undefined>((best, tag) => (best && best.uses >= tag.uses ? best : tag), undefined)
  const staying = picked.includes(keep) ? keep : (most?.id ?? "")
  const groups = alike
    .map((ids) => ids.flatMap((id) => tags.filter((tag) => tag.id === id)))
    .filter((group) => group.length > 1)

  function merge(group: Tag[], into: string) {
    const goal = spot(into)
    const target = group.find((tag) => tag.id === into) ?? group[0]
    const others = group.filter((tag) => tag.id !== target.id)
    // Each word has to know where it flies to before it leaves, so this is drawn first.
    const ways = Object.fromEntries(
      others.flatMap((tag) => {
        const from = spot(tag.id)
        if (!from || !goal) return []
        return [[tag.id, { x: goal.x + goal.width / 2 - from.x - from.width / 2, y: goal.y - from.y }]]
      })
    )
    flushSync(() => setFlight(ways))
    setUndo({ tags, words: `${others.map((tag) => tag.name).join(", ")} went into ${target.name}.` })
    setTags(
      tags
        .filter((tag) => !others.includes(tag))
        .map((tag) =>
          tag.id === target.id ? { ...tag, uses: group.reduce((sum, item) => sum + item.uses, 0), last: "Today" } : tag
        )
    )
    setPicked([])
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <h1 className="font-heading text-3xl font-semibold tracking-tight">Guest tags</h1>
        <p aria-live="polite" className="flex min-h-8 items-center gap-3 text-sm text-muted-foreground">
          {undo ? undo.words : `${tags.length} tags at Oyster & Rye. Big words are used a lot.`}
          {undo && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setFlight({})
                setTags(undo.tags)
                setUndo(null)
              }}
            >
              Undo
            </Button>
          )}
        </p>
      </header>

      <div className="mt-8 grid items-start gap-12 border-t pt-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-16">
        <Board
          tags={tags}
          picked={picked}
          flight={flight}
          onPick={(id) =>
            setPicked(picked.includes(id) ? picked.filter((item) => item !== id) : [...picked, id])
          }
        />
        <aside
          aria-label="What to do with it"
          className={cn(
            "lg:sticky lg:top-8",
            chosen.length > 0 &&
              "max-lg:sticky max-lg:bottom-0 max-lg:-mx-4 max-lg:border-t max-lg:bg-card max-lg:p-4 max-lg:shadow-floating sm:max-lg:-mx-6 sm:max-lg:px-6"
          )}
        >
          <div className="mb-4 flex min-h-8 items-center justify-between">
            <h2 className="font-heading text-lg font-semibold">
              {chosen.length === 0 ? "These look alike" : chosen.length === 1 ? chosen[0].name : `${chosen.length} tags picked`}
            </h2>
            {chosen.length > 0 && (
              <Button variant="ghost" onClick={() => setPicked([])}>
                Done
              </Button>
            )}
          </div>
          {chosen.length === 0 && <Alike groups={groups} onMerge={(group) => merge(group, group[0].id)} />}
          {chosen.length === 1 && (
            <OneTag
              tag={chosen[0]}
              onChange={(values) => setTags(tags.map((tag) => (tag === chosen[0] ? { ...tag, ...values } : tag)))}
              onRemove={() => {
                setFlight({})
                setUndo({ tags, words: `${chosen[0].name} is gone.` })
                setTags(tags.filter((tag) => tag !== chosen[0]))
                setPicked([])
              }}
            />
          )}
          {chosen.length > 1 && (
            <ManyTags tags={chosen} keep={staying} onKeep={setKeep} onMerge={() => merge(chosen, staying)} />
          )}
        </aside>
      </div>
    </div>
  )
}
