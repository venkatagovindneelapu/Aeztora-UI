"use client"

import * as React from "react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

import { impact, levels, matrix, urgency, type Level, type PlanId } from "./data"

const tone: Record<Level, string> = {
  1: "bg-foreground text-background",
  2: "bg-foreground/35 text-foreground dark:bg-foreground/28",
  3: "bg-foreground/15 text-foreground",
  4: "bg-foreground/6 text-foreground",
}

/** Nine cells, one radio group, so the arrow keys work without any code. */
export function FieldGrid({ row, column, plan, calm, onPick }: { row: number; column: number; plan: PlanId; calm: boolean; onPick: (row: number, column: number) => void }) {
  const name = React.useId()
  return (
    <div role="radiogroup" aria-label="How bad is it?" className="grid grid-cols-[4.5rem_repeat(3,minmax(0,1fr))] gap-1 sm:grid-cols-[9rem_repeat(3,minmax(0,1fr))] sm:gap-1.5">
      {[2, 1, 0].map((y) => (
        <React.Fragment key={y}>
          <div className={cn("flex flex-col justify-center pr-2 transition-colors", y === row ? "text-foreground" : "text-muted-foreground")}>
            <p className="text-sm leading-tight font-medium sm:text-base">{impact[y].name}</p>
            <p className="mt-1 text-xs leading-snug text-muted-foreground max-sm:hidden">{impact[y].note}</p>
          </div>
          {urgency.map((column_, x) => {
            const level = matrix[y][x]
            const on = y === row && x === column
            return (
              <label
                key={column_.name}
                className={cn(
                  "group relative flex aspect-square cursor-pointer flex-col justify-between p-2 transition-[filter] hover:brightness-110 has-focus-visible:z-10 has-focus-visible:ring-3 has-focus-visible:ring-ring sm:aspect-5/4 sm:p-4",
                  tone[level]
                )}
              >
                <input
                  type="radio"
                  name={name}
                  className="sr-only"
                  checked={on}
                  onChange={() => onPick(y, x)}
                  aria-label={`${impact[y].name}, ${column_.name}: level ${level}, first answer in ${levels[level].answer[plan]}`}
                />
                <span aria-hidden className="text-xs font-medium sm:text-sm">
                  <span className="max-sm:hidden">Level </span>
                  {level}
                </span>
                <span aria-hidden className="font-heading text-lg leading-none font-semibold tracking-tight whitespace-nowrap tabular-nums sm:text-3xl xl:text-4xl">
                  {levels[level].answer[plan]}
                </span>
                {on ? (
                  <motion.span
                    aria-hidden
                    layoutId={calm ? undefined : `${name}-marker`}
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    className="pointer-events-none absolute -inset-1 z-10 border-4 border-brand"
                  />
                ) : null}
              </label>
            )
          })}
        </React.Fragment>
      ))}
      <span aria-hidden />
      {urgency.map((entry, x) => (
        <div key={entry.name} className={cn("pt-2 transition-colors", x === column ? "text-foreground" : "text-muted-foreground")}>
          <p className="text-sm leading-tight font-medium sm:text-base">{entry.name}</p>
          <p className="mt-1 text-xs leading-snug text-muted-foreground max-sm:hidden">{entry.note}</p>
        </div>
      ))}
    </div>
  )
}
