"use client"

import * as React from "react"

import { NumberTicker } from "@/components/ui/number-ticker"
import { Switch } from "@/components/ui/switch"

import { type Benefit, benefits, freeBy, life, type Mark, worked, yearWith } from "./data"
import { YearGrid } from "./year-grid"

function Row({ benefit, on, year, onToggle, onLit }: { benefit: Benefit; on: boolean; year: Mark[]; onToggle: () => void; onLit: (id: string | null) => void }) {
  const id = React.useId()
  const days = freeBy(year, benefit.id)
  return (
    <li onPointerEnter={() => onLit(benefit.id)} onPointerLeave={() => onLit(null)} className="flex items-start gap-3 border-b py-3">
      <Switch id={id} checked={on} onCheckedChange={onToggle} className="mt-0.5" />
      <label htmlFor={id} className="flex-1 cursor-pointer">
        <span className="flex justify-between gap-4 font-medium">
          {benefit.name}
          <span className="text-muted-foreground tabular-nums">{on ? `${days} ${days === 1 ? "day" : "days"}` : ""}</span>
        </span>
        <span className="mt-0.5 block text-sm text-pretty text-muted-foreground">{benefit.note}</span>
      </label>
    </li>
  )
}

/** Benefits in the only unit that matters: the days of a year that are yours. */
export function Benefits365Days() {
  const [on, setOn] = React.useState(benefits.map((benefit) => benefit.id))
  const [lit, setLit] = React.useState<string | null>(null)
  const year = React.useMemo(() => yearWith(on), [on])
  const work = worked(year)
  const toggle = (id: string) => setOn((old) => (old.includes(id) ? old.filter((one) => one !== id) : [...old, id]))

  return (
    <section aria-labelledby="days-title" className="w-full bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <h2 id="days-title" className="max-w-xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            Out of 365 days, you work
          </h2>
          <p className="flex items-end gap-4">
            <NumberTicker value={work} format={{ maximumFractionDigits: 1 }} className="font-heading text-8xl leading-[0.8] font-semibold tracking-[-0.06em] sm:text-9xl" />
            <span className="max-w-24 pb-1 text-sm text-muted-foreground">and are paid for all 261 weekdays</span>
          </p>
        </div>

        <div className="mt-10">
          <YearGrid year={year} lit={lit} />
        </div>
        <ul aria-hidden className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="size-3 bg-foreground" />
            At work
          </li>
          <li className="flex items-center gap-2">
            <span className="size-3 border border-foreground/30" />
            Yours
          </li>
          <li className="flex items-center gap-2">
            <span className="size-3 bg-brand" />
            Life happens
          </li>
        </ul>

        <div className="mt-12 grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <h3 className="border-b pb-3 font-heading text-xl font-semibold tracking-tight">Every year at Fenwick Seeds</h3>
            <ul>
              {benefits.map((benefit) => (
                <Row key={benefit.id} benefit={benefit} on={on.includes(benefit.id)} year={year} onToggle={() => toggle(benefit.id)} onLit={setLit} />
              ))}
            </ul>
          </div>
          <div>
            <h3 className="border-b pb-3 font-heading text-xl font-semibold tracking-tight">And if this is the year that</h3>
            <ul>
              {life.map((benefit) => (
                <Row key={benefit.id} benefit={benefit} on={on.includes(benefit.id)} year={year} onToggle={() => toggle(benefit.id)} onLit={setLit} />
              ))}
            </ul>
            <p className="mt-4 text-sm text-pretty text-muted-foreground">Sick days are not in here. We do not count them, so there is nothing to draw.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
