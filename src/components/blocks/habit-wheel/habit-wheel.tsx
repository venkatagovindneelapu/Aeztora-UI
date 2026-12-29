"use client"

import * as React from "react"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Confetti } from "@/components/ui/confetti"
import { NumberTicker } from "@/components/ui/number-ticker"
import { cn } from "@/lib/utils"

import { best, firstMarks, habits, streak, today, weekday } from "./data"
import { Wheel } from "./wheel"

const swatch: Record<string, string> = { "fill-chart-1": "bg-chart-1", "fill-chart-2": "bg-chart-2", "fill-chart-3": "bg-chart-3", "fill-chart-5": "bg-chart-5" }

export function HabitWheel() {
  const [marks, setMarks] = React.useState(firstMarks)
  const [day, setDay] = React.useState(today)
  const [only, setOnly] = React.useState<string | null>(null)
  const [party, setParty] = React.useState(0)

  const total = habits.reduce((sum, habit) => sum + marks[habit.id].filter(Boolean).length, 0)
  const fullDays = Array.from({ length: today }, (_, i) => i).filter((i) => habits.every((habit) => marks[habit.id][i])).length
  const doneToday = habits.filter((habit) => marks[habit.id][day - 1]).length

  function mark(id: string, n: number) {
    const next = { ...marks, [id]: marks[id].map((done, i) => (i === n - 1 ? !done : done)) }
    setMarks(next)
    setDay(n)
    if (next[id][n - 1] && habits.every((habit) => next[habit.id][n - 1])) setParty(party + 1)
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <Wheel marks={marks} day={day} only={only} onDay={setDay} onMark={mark} />

        <div className="min-w-0">
          <h2 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">Four small things in December</h2>
          <p className="mt-4 text-muted-foreground" aria-live="polite">
            <NumberTicker value={total} className="font-medium text-foreground" /> of {today * habits.length} done,{" "}
            <NumberTicker value={fullDays} className="font-medium text-foreground" /> days with all four.
          </p>

          <div className="mt-9 flex items-center gap-2 border-b pb-3">
            <h3 className="mr-auto font-heading text-lg font-semibold" aria-live="polite">
              {weekday(day)} {day} December
              <span className="ml-2 text-sm font-normal text-muted-foreground">{doneToday} of 4</span>
            </h3>
            <Button variant="outline" size="icon" aria-label="Day before" disabled={day === 1} onClick={() => setDay(day - 1)}>
              <ChevronLeftIcon />
            </Button>
            <Button variant="outline" size="icon" aria-label="Day after" disabled={day === today} onClick={() => setDay(day + 1)}>
              <ChevronRightIcon />
            </Button>
          </div>

          <Confetti fire={party} className="flex w-full flex-col">
            <ul className="divide-y border-b">
              {habits.map((habit) => {
                const list = marks[habit.id]
                const run = streak(list)
                return (
                  <li key={habit.id} onPointerEnter={() => setOnly(habit.id)} onPointerLeave={() => setOnly(null)} onFocus={() => setOnly(habit.id)} onBlur={() => setOnly(null)}>
                    <label className="flex min-h-18 cursor-pointer items-center gap-4 py-3">
                      <Checkbox checked={list[day - 1]} onCheckedChange={() => mark(habit.id, day)} className="size-5" />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline gap-2 font-medium">
                          <span aria-hidden className={cn("size-2 shrink-0", swatch[habit.fill])} />
                          {habit.name}
                        </span>
                        <span className="block text-sm text-muted-foreground">{habit.when}</span>
                      </span>
                      <span className="shrink-0 text-right">
                        <span className="block text-xl leading-tight font-semibold tabular-nums">{run}</span>
                        <span className="block text-xs text-muted-foreground">in a row, best {best(list)}</span>
                      </span>
                    </label>
                  </li>
                )
              })}
            </ul>
          </Confetti>
          <p className="mt-4 text-sm text-muted-foreground">Press a slice of the wheel to mark another day. A missed day stays a missed day, the ring goes on.</p>
        </div>
      </div>
    </section>
  )
}
