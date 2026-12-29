"use client"

import * as React from "react"
import { LayoutGroup } from "motion/react"
import { ArrowLeftRightIcon } from "lucide-react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { Button } from "@/components/ui/button"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"

import { groupBy, keys, kilos, lots as start, money, sums, type Key } from "./data"
import { GroupRow } from "./group-row"

export function CellarGroups() {
  const calm = useReducedMotion()
  const [lots, setLots] = React.useState(start)
  const [first, setFirst] = React.useState<Key>("room")
  const [second, setSecond] = React.useState<Key>("cheese")
  const [open, setOpen] = React.useState<string[]>(["Deep room/Old Drover"])
  const all = sums(lots)

  /* Choosing the word that is already in the other place swaps the two. */
  function choose(place: "first" | "second", key: Key) {
    if (place === "first") {
      if (key === second) setSecond(first)
      setFirst(key)
    } else {
      if (key === first) setFirst(second)
      setSecond(key)
    }
  }
  const words = Object.entries(keys).map(([id, name]) => (
    <NativeSelectOption key={id} value={id}>
      {name}
    </NativeSelectOption>
  ))

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div>
          <h2 className="font-heading text-4xl font-semibold tracking-tight tabular-nums sm:text-5xl">{all.wheels} wheels in the cave</h2>
          <p className="mt-2 text-muted-foreground tabular-nums" aria-live="polite">
            {kilos(all.kilos)}, worth {money(all.value)}. {all.late ? `${all.late} ${all.late === 1 ? "lot needs" : "lots need"} a turn.` : "Every lot was turned this week."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <label htmlFor="cellar-first">Group by</label>
          <NativeSelect id="cellar-first" value={first} onChange={(event) => choose("first", event.target.value as Key)}>
            {words}
          </NativeSelect>
          <Button variant="ghost" size="icon" aria-label="Swap the two groups" onClick={() => { setFirst(second); setSecond(first) }}>
            <ArrowLeftRightIcon />
          </Button>
          <label htmlFor="cellar-second">then</label>
          <NativeSelect id="cellar-second" value={second} onChange={(event) => choose("second", event.target.value as Key)}>
            {words}
          </NativeSelect>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
        <span className="flex items-center gap-2">
          <span className="size-2.5 bg-foreground" /> One wheel, ready now
        </span>
        <span className="flex items-center gap-2">
          <span className="size-2.5 bg-foreground/45" /> This winter
        </span>
        <span className="flex items-center gap-2">
          <span className="size-2.5 border border-foreground/35" /> Next year
        </span>
        <span className="flex items-center gap-2">
          <span className="mx-0.5 size-2.5 outline-2 outline-offset-2 outline-warning" /> Not turned for a week
        </span>
      </div>

      <LayoutGroup>
        <div className="mt-4 grid gap-6">
          {groupBy(lots, first).map(([name, list]) => {
            const total = sums(list)
            return (
              <section key={name} aria-label={name} className="border bg-card shadow-raised">
                <header className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 px-3 py-4 lg:grid-cols-[minmax(0,1fr)_5rem_5rem_6rem]">
                  <h3 className="font-heading text-xl font-semibold tracking-tight">{name}</h3>
                  <span className="hidden text-right text-sm font-medium tabular-nums lg:block">{total.wheels}</span>
                  <span className="hidden text-right text-sm font-medium tabular-nums lg:block">{kilos(total.kilos)}</span>
                  <span className="text-right text-sm font-medium tabular-nums">{money(total.value)}</span>
                </header>
                {groupBy(list, second).map(([inner, few]) => {
                  const id = `${name}/${inner}`
                  return (
                    <GroupRow
                      key={id}
                      name={inner}
                      lots={few}
                      hidden={[first, second]}
                      calm={calm}
                      open={open.includes(id)}
                      onOpen={() => setOpen(open.includes(id) ? open.filter((other) => other !== id) : [...open, id])}
                      onTurn={(lot) => setLots(lots.map((other) => (other.id === lot ? { ...other, turned: 0 } : other)))}
                    />
                  )
                })}
              </section>
            )
          })}
        </div>
      </LayoutGroup>
    </section>
  )
}
