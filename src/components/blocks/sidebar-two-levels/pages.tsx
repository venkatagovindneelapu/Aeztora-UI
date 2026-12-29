"use client"

import { AnimatePresence, motion } from "motion/react"
import { samplePhoto } from "@/lib/sample-photos"

import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { states, type RowPage, type Thing, type ThingState } from "./data"

export function Title({ name, note }: { name: string; note: string }) {
  return (
    <header className="mb-6 sm:mb-8">
      <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-5xl">{name}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{note}</p>
    </header>
  )
}

/** Objects with a picture. Choosing another place moves one to another page of the side list. */
export function ThingsPage({ state, things, onMove }: { state: ThingState; things: Thing[]; onMove: (id: string, state: ThingState) => void }) {
  const mine = things.filter((thing) => thing.state === state)
  return (
    <ul className="grid gap-x-4 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
      <AnimatePresence mode="popLayout" initial={false}>
        {mine.map((thing) => (
          <motion.li key={thing.id} layout exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.2 }} className="text-sm">
            <img src={samplePhoto(thing.photo)} alt={thing.alt} className="aspect-4/3 w-full rounded-lg object-cover ring-1 ring-foreground/10" />
            <div className="mt-3 flex items-start justify-between gap-3">
              <div className="min-w-0 leading-tight">
                <p className="truncate font-medium">{thing.name}</p>
                <p className="mt-0.5 text-muted-foreground">{thing.year}, {thing.place}</p>
              </div>
              <span className="font-mono text-xs leading-5 text-muted-foreground">{thing.id}</span>
            </div>
            <NativeSelect aria-label={`Where is ${thing.name}?`} value={thing.state} onChange={(event) => onMove(thing.id, event.target.value as ThingState)} className="mt-2.5 w-full">
              {states.map((item) => (
                <NativeSelectOption key={item.id} value={item.id}>{item.name}</NativeSelectOption>
              ))}
            </NativeSelect>
          </motion.li>
        ))}
      </AnimatePresence>
      {mine.length ? null : <li className="border-y py-6 text-sm text-muted-foreground sm:col-span-2 xl:col-span-3">Nothing here right now.</li>}
    </ul>
  )
}

export function RowsPage({ page }: { page: RowPage }) {
  return (
    <ul className="divide-y border-y text-sm">
      {page.rows.map((row) => (
        <li key={row.name} className="relative flex min-h-18 items-center justify-between gap-4 py-3">
          {row.share ? <span aria-hidden className="absolute bottom-0 left-0 h-1 bg-foreground/60" style={{ width: `${row.share * 100}%` }} /> : null}
          <span className="min-w-0 leading-tight">
            <span className="block text-base font-medium text-pretty">{row.name}</span>
            <span className="mt-0.5 block text-muted-foreground">{row.detail}</span>
          </span>
          <span className="shrink-0 font-medium tabular-nums">{row.end}</span>
        </li>
      ))}
    </ul>
  )
}
