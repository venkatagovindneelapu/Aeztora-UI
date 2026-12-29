"use client"

import * as React from "react"
import { LayoutGroup, motion } from "motion/react"
import { CheckIcon, LayersIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { firstPrints, firstStacks } from "./data"
import { LoosePile } from "./loose-pile"
import { Print } from "./print"

const turns = [-3, 5, -8, 9, -12]

export function SavedStacks() {
  const calm = useReducedMotion()
  const [stacks, setStacks] = React.useState(firstStacks)
  const [prints, setPrints] = React.useState(firstPrints)
  const [open, setOpen] = React.useState<string | null>(null)
  const [naming, setNaming] = React.useState(false)
  const [name, setName] = React.useState("")

  const loose = prints.filter((print) => !print.stack)
  const current = stacks.find((stack) => stack.id === open)
  const laid = prints.filter((print) => print.stack === open)

  // The one that was filed last lies on top.
  const file = (id: string, stack: string | null) => setPrints([{ ...prints.find((print) => print.id === id)!, stack }, ...prints.filter((print) => print.id !== id)])

  function start(event: React.FormEvent) {
    event.preventDefault()
    const clean = name.trim()
    if (!clean || !loose[0]) return
    const id = `s${stacks.length + 1}`
    setStacks([...stacks, { id, name: clean }])
    file(loose[0].id, id)
    setNaming(false)
    setName("")
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <LayoutGroup>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-heading text-4xl font-semibold tracking-tight sm:text-6xl">{current ? current.name : "Things you kept"}</h2>
          {current ? (
            <Button variant="outline" size="lg" onClick={() => setOpen(null)}>
              <LayersIcon />
              Stack them again
            </Button>
          ) : (
            <p className="text-sm text-muted-foreground">{prints.length} posts, only you see them</p>
          )}
        </div>

        {current ? (
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-4">
            {laid.map((print, index) => (
              <li key={print.id} className={cn("group", index === 0 && "col-span-2 row-span-2")}>
                <Print print={print} className="aspect-4/3 w-full" />
                <motion.div initial={calm ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="mt-2.5 flex items-start justify-between gap-2">
                  <p className="min-w-0 text-sm">
                    <span className="block truncate font-medium">{print.title}</span>
                    <span className="text-muted-foreground">{print.by}</span>
                  </p>
                  <Button variant="ghost" size="icon" aria-label={`Take ${print.title} out of the stack`} onClick={() => file(print.id, null)}>
                    <XIcon />
                  </Button>
                </motion.div>
              </li>
            ))}
            {laid.length ? null : <li className="col-span-full border border-dashed p-10 text-center text-muted-foreground">This stack is empty. File a loose print here.</li>}
          </ul>
        ) : (
          <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-10 lg:grid-cols-4">
            {stacks.map((stack) => {
              const pile = prints.filter((print) => print.stack === stack.id)
              return (
                <li key={stack.id}>
                  <button type="button" onClick={() => setOpen(stack.id)} className="group block w-full text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-offset-8 focus-visible:ring-offset-background">
                    <span className="relative block aspect-square transition-transform duration-200 group-hover:-translate-y-1 motion-reduce:transition-none">
                      {pile.length ? null : <span className="absolute inset-2 border border-dashed" />}
                      {pile
                        .slice(0, 5)
                        .reverse()
                        .map((print) => {
                          const depth = pile.indexOf(print)
                          return <Print key={print.id} print={print} turn={turns[depth]} className="absolute inset-x-2 inset-y-4 sm:inset-x-3 sm:inset-y-7" />
                        })}
                    </span>
                    <span className="mt-4 flex items-baseline justify-between gap-3">
                      <span className="truncate font-medium">{stack.name}</span>
                      <span className="text-sm text-muted-foreground tabular-nums">{pile.length}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}

        <div className="mt-12">
          {naming && loose[0] ? (
            <form onSubmit={start} className="flex flex-wrap items-end gap-2 rounded-xl border bg-card/50 p-4 sm:p-6">
              <label className="min-w-56 flex-1 text-sm">
                <span className="mb-2 block text-muted-foreground">A name for the stack that starts with {loose[0].title}</span>
                <Input size="lg" autoFocus value={name} maxLength={28} placeholder="Stairs and doors" onChange={(event) => setName(event.target.value)} />
              </label>
              <Button type="submit" size="lg" disabled={!name.trim()}>Start it</Button>
              <Button type="button" size="lg" variant="ghost" onClick={() => setNaming(false)}>Cancel</Button>
            </form>
          ) : loose.length ? (
            <LoosePile loose={loose} stacks={stacks} onFile={(stack) => file(loose[0].id, stack)} onNew={() => setNaming(true)} />
          ) : (
            <p className="flex items-center gap-2 border-t pt-5 text-sm text-muted-foreground" role="status">
              <CheckIcon className="size-4 text-success" />
              Every print has its place.
            </p>
          )}
        </div>
      </LayoutGroup>
    </section>
  )
}
