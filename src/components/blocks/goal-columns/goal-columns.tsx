"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"

import { dateOf, due, goals, today } from "./data"
import { GoalColumn } from "./goal-column"

const quarters = [
  { value: 1, label: "January" },
  { value: 91, label: "April" },
  { value: 182, label: "July" },
  { value: 274, label: "October" },
  { value: 365, label: "December" },
]

export function GoalColumns() {
  const [values, setValues] = React.useState<Record<string, number>>(Object.fromEntries(goals.map((goal) => [goal.id, goal.now])))
  const [day, setDay] = React.useState(today)
  const behind = goals.filter((goal) => values[goal.id] < goal.target * (due(goal, day) - 0.015)).length

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <div>
          <p className="text-sm text-muted-foreground">Inkwell Lane Printing Works, 2026</p>
          <h2 className="mt-2 font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl" aria-live="polite">
            {behind === 0 ? "Every goal is on its line" : behind === 1 ? "One goal is under the line" : `${["Two", "Three", "Four", "Five", "Six"][behind - 2]} goals are under the line`}
          </h2>
        </div>
        <p className="flex items-center gap-2.5 text-sm text-muted-foreground">
          <span aria-hidden className="w-7 border-t-2 border-foreground" />
          Where we should be on {dateOf(day)}
        </p>
      </div>

      <ul className="mt-9 grid grid-cols-2 border-t border-l sm:grid-cols-3 lg:grid-cols-6">
        {goals.map((goal) => (
          <GoalColumn
            key={goal.id}
            goal={goal}
            now={values[goal.id]}
            day={day}
            onAdd={() => setValues({ ...values, [goal.id]: Math.min(goal.target, values[goal.id] + goal.step) })}
          />
        ))}
      </ul>

      <div className="mt-8 grid items-start gap-x-10 gap-y-5 md:grid-cols-[14rem_1fr]">
        <div>
          <p className="text-xl font-semibold tabular-nums">{dateOf(day)}</p>
          {day === today ? <p className="text-sm text-muted-foreground">Today. Move the day to look ahead.</p> : (
            <Button variant="link" className="h-auto p-0" onClick={() => setDay(today)}>
              Back to today
            </Button>
          )}
        </div>
        <Slider aria-label="Day of the year" min={1} max={365} value={day} onValueChange={(value) => setDay(Number(value))} marks={quarters} formatValue={dateOf} />
      </div>
    </section>
  )
}
