"use client"

import * as React from "react"
import { ChevronsUpDownIcon } from "lucide-react"

import { NumberTicker } from "@/components/ui/number-ticker"

import { Block } from "./block"
import { goals, tests } from "./data"

const done = tests.filter((test) => !test.open)
const earned = done.reduce((sum, test) => sum + test.weight * test.mark, 0)
const left = 100 - done.reduce((sum, test) => sum + test.weight, 0)

/** The mark every open test needs to finish on this grade. */
const needed = (from: number) => Math.max(0, Math.ceil((from * 100 - earned) / left))

export function GradeBlocks() {
  const [marks, setMarks] = React.useState<Record<string, number>>({})
  const all = tests.map((test) => ({ ...test, mark: marks[test.id] ?? test.mark }))
  const average = all.reduce((sum, test) => sum + test.weight * test.mark, 0) / 100
  const grade = goals.find((goal) => Math.round(average * 10) / 10 >= goal.from)?.grade ?? "D"

  const aim = (mark: number) => setMarks(Object.fromEntries(tests.filter((test) => test.open).map((test) => [test.id, mark])))

  return (
    <section aria-labelledby="grade-blocks-title" className="w-full bg-background py-14 text-foreground sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-muted-foreground">Physics, year 11</p>
            <h2 id="grade-blocks-title" className="mt-3 max-w-3xl font-heading text-4xl leading-[1.05] font-semibold tracking-[-0.03em] text-balance sm:text-6xl">
              The final counts more than two labs
            </h2>
          </div>
          <div aria-live="polite" className="flex items-end gap-4">
            <span className="font-heading text-8xl leading-[0.8] font-semibold tracking-[-0.05em] sm:text-9xl">{grade}</span>
            <span className="pb-0.5">
              <NumberTicker value={Math.round(average * 10) / 10} format={{ minimumFractionDigits: 1 }} className="text-2xl font-semibold" />
              <span className="block text-sm text-muted-foreground">if the year ends like this</span>
            </span>
          </div>
        </div>

        <div className="relative mt-14 h-80 border-b sm:mt-16 sm:h-104">
          {goals.map((goal) => (
            <div key={goal.grade} aria-hidden className="absolute inset-x-0 border-t border-dashed border-foreground/25" style={{ bottom: `${goal.from}%` }}>
              <span className="absolute -top-2.5 right-0 translate-x-0 bg-background pl-1.5 text-sm leading-5 text-muted-foreground">{goal.grade}</span>
            </div>
          ))}
          <div className="relative flex h-full gap-0.5 pr-6 sm:gap-1 sm:pr-8">
            {all.map((test) => (
              <Block key={test.id} test={test} onMark={(mark) => setMarks({ ...marks, [test.id]: mark })} />
            ))}
          </div>
          <div aria-hidden className="pointer-events-none absolute inset-0 transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `translateY(${100 - average}%)` }}>
            <span className="absolute inset-x-0 top-0 h-0.5 bg-foreground" />
            <span className="absolute top-0 left-0 bg-foreground px-1.5 text-xs leading-5 font-medium text-background tabular-nums sm:text-sm sm:leading-6">{average.toFixed(1)}</span>
          </div>
        </div>
        <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
          <ChevronsUpDownIcon className="size-4 shrink-0 text-brand" />
          Pull the blue blocks. They are tests you have not written yet.
        </p>

        <div className="mt-12 grid border-y sm:grid-cols-3 sm:divide-x max-sm:divide-y">
          {goals.map((goal) => {
            const mark = needed(goal.from)
            const no = mark > 100
            const on = !no && all.every((test) => !test.open || test.mark === mark)
            return (
              <button key={goal.grade} type="button" disabled={no} aria-pressed={on} onClick={() => aim(mark)} className="group flex items-baseline gap-4 py-5 text-left outline-none transition-colors not-disabled:hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset aria-pressed:bg-muted/60 sm:px-6">
                <span className="font-heading text-4xl font-semibold tracking-tight">{goal.grade}</span>
                <span className="min-w-0">
                  <span className="block text-lg font-medium text-balance">{no ? "Out of reach this year" : `${mark} in everything to come`}</span>
                  <span className="block text-sm text-pretty text-muted-foreground">{no ? "Even three perfect tests are not enough." : on ? "The blocks stand on it now." : "Press to set the blocks to it"}</span>
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
