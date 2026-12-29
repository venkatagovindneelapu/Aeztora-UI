"use client"

import * as React from "react"
import { AnimatePresence } from "motion/react"
import { UndoIcon } from "lucide-react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"
import { SearchInput } from "@/components/ui/search-input"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

import { CafeRow, type Answer } from "./cafe-row"
import { at, cafes as start, lastOf, lateBy, months, perMonth, usualGap, type Cafe } from "./data"

const sorts = {
  late: (a: Cafe, b: Cafe) => lateBy(b) - lateBy(a) || lastOf(a).day + usualGap(a) - lastOf(b).day - usualGap(b),
  worth: (a: Cafe, b: Cafe) => perMonth(b) - perMonth(a),
  name: (a: Cafe, b: Cafe) => a.name.localeCompare(b.name),
}

export function CustomersRhythm() {
  const calm = useReducedMotion()
  const [cafes, setCafes] = React.useState(start)
  const [before, setBefore] = React.useState<{ cafes: Cafe[]; said: string } | null>(null)
  const [sort, setSort] = React.useState<keyof typeof sorts>("late")
  const [search, setSearch] = React.useState("")
  const [open, setOpen] = React.useState<string | null>("press")

  const late = cafes.filter((cafe) => lateBy(cafe) > 0)
  const risk = late.reduce((sum, cafe) => sum + perMonth(cafe), 0)
  const shown = cafes.filter((cafe) => `${cafe.name} ${cafe.person} ${cafe.place}`.toLowerCase().includes(search.trim().toLowerCase())).sort(sorts[sort])

  function answer(cafe: Cafe, said: Answer) {
    const words = { ordered: `${cafe.name} ordered ${lastOf(cafe).kilos} kg today.`, later: `Noted. ${cafe.name} will order later.`, stopped: `${cafe.name} is off the list.` }
    setBefore({ cafes, said: words[said] })
    setOpen(null)
    if (said === "stopped") setCafes(cafes.filter((other) => other.id !== cafe.id))
    else
      setCafes(
        cafes.map((other) =>
          other.id !== cafe.id ? other : said === "ordered" ? { ...cafe, orders: [...cafe.orders.filter((order) => order.day < 0), { day: 0, kilos: lastOf(cafe).kilos }] } : { ...cafe, note: "Called today: will order later" }
        )
      )
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div>
          <p className="text-sm text-muted-foreground">Fennimore Roasters, Monday, September 14</p>
          <h2 className="mt-2 max-w-2xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{late.length === 0 ? "Everyone orders as usual" : late.length === 1 ? "One café has gone quiet" : `${late.length} cafés have gone quiet`}</h2>
        </div>
        <p className="text-sm text-muted-foreground">
          <NumberTicker value={risk} format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }} className="block text-3xl font-semibold tracking-tight text-foreground" />
          <span className="mt-1 block">a month usually comes from them</span>
        </p>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-2">
        <SearchInput value={search} onValueChange={setSearch} placeholder="Café, person or street" aria-label="Search customers" className="w-full sm:w-64" />
        <SegmentedControl value={sort} onValueChange={(value) => setSort(value as keyof typeof sorts)} aria-label="Sort by">
          <SegmentedControlItem value="late">Latest</SegmentedControlItem>
          <SegmentedControlItem value="worth">Worth most</SegmentedControlItem>
          <SegmentedControlItem value="name">Name</SegmentedControlItem>
        </SegmentedControl>
        <div aria-live="polite" className="flex min-h-8 items-center gap-1 text-sm text-muted-foreground sm:ml-auto">
          {before ? (
            <>
              {before.said}
              <Button variant="ghost" onClick={() => { setCafes(before.cafes); setBefore(null) }}>
                <UndoIcon data-icon="inline-start" />
                Undo
              </Button>
            </>
          ) : (
            "A larger bead is a larger order"
          )}
        </div>
      </div>

      <div className="relative mt-4 border-t">
        <div aria-hidden className="grid items-center gap-x-4 border-b px-3 lg:grid-cols-[14rem_minmax(0,1fr)_8.5rem_1rem]">
          <span className="hidden text-xs text-muted-foreground lg:block">Customer</span>
          <span className="relative block h-9 text-xs text-muted-foreground">
            {months.map((month) => (
              <span key={month.name} className="absolute top-2.5 pl-1.5" style={{ left: `${at(month.day)}%` }}>
                {month.name === "Sep" || month.name === "Oct" ? <span className="hidden sm:inline">{month.name}</span> : month.name}
              </span>
            ))}
            <span className="absolute top-2 z-1 -translate-x-1/2 bg-brand px-1.5 py-0.5 font-medium text-brand-foreground" style={{ left: `${at(0)}%` }}>
              Today
            </span>
          </span>
          <span className="hidden text-right text-xs text-muted-foreground lg:block">Next order</span>
        </div>
        <ul className="relative">
          <AnimatePresence initial={false}>
            {shown.map((cafe) => (
              <CafeRow key={cafe.id} cafe={cafe} calm={calm} open={open === cafe.id} onOpen={() => setOpen(open === cafe.id ? null : cafe.id)} onAnswer={(said) => answer(cafe, said)} />
            ))}
          </AnimatePresence>
        </ul>
        {shown.length === 0 ? <p className="border-b py-10 text-center text-sm text-muted-foreground">No customer matches those letters.</p> : null}
      </div>
    </section>
  )
}
