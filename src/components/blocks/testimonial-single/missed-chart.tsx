"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

import { missed, SWITCHED_ON } from "./data"

const average = (values: number[]) =>
  Math.round(values.reduce((sum, value) => sum + value, 0) / values.length)

/** One bar a week. Point at a bar, or move with the arrow keys, to read it. */
export function MissedChart() {
  const [week, setWeek] = React.useState<number>()
  const top = Math.max(...missed)
  const before = average(missed.slice(0, SWITCHED_ON))
  const after = average(missed.slice(-6))

  const move = (event: React.KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
    if (!step) return
    event.preventDefault()
    setWeek((now) =>
      now === undefined
        ? step > 0
          ? 0
          : missed.length - 1
        : Math.min(missed.length - 1, Math.max(0, now + step))
    )
  }

  return (
    <div>
      <p className="text-muted-foreground">Missed appointments a week</p>
      <div
        aria-live="polite"
        className="mt-1 flex items-baseline justify-between gap-4 tabular-nums"
      >
        <p className="flex items-baseline gap-2 text-3xl font-semibold tracking-tight">
          {week === undefined ? (
            <>
              <span className="text-muted-foreground">{before}</span>
              <span className="text-xl font-normal text-muted-foreground">
                to
              </span>
              {after}
            </>
          ) : (
            missed[week]
          )}
        </p>
        <p className="text-muted-foreground">
          {week === undefined ? "Over 20 weeks" : `Week ${week + 1}`}
        </p>
      </div>

      <div
        role="group"
        tabIndex={0}
        aria-label={`Bar chart. Missed appointments fell from about ${before} a week to about ${after}. Use the arrow keys to read each week.`}
        onKeyDown={move}
        onBlur={() => setWeek(undefined)}
        onPointerLeave={() => setWeek(undefined)}
        className="mt-5 flex h-40 items-end rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {missed.map((value, index) => (
          <div
            key={index}
            aria-hidden
            onPointerEnter={() => setWeek(index)}
            className="flex h-full flex-1 items-end px-[1.5px]"
          >
            <div
              style={{ height: `${(value / top) * 100}%` }}
              className={cn(
                "w-full rounded-t-xs transition-opacity duration-150",
                index < SWITCHED_ON ? "bg-foreground/20" : "bg-foreground",
                week !== undefined && week !== index && "opacity-40"
              )}
            />
          </div>
        ))}
      </div>
      <div
        aria-hidden
        className="relative h-7 border-t text-xs text-muted-foreground"
      >
        <span
          style={{ left: `${(SWITCHED_ON / missed.length) * 100}%` }}
          className="absolute top-0 border-l border-foreground/40 pt-2.5 pl-1.5 leading-4 text-foreground"
        >
          Reminders switched on
        </span>
      </div>
    </div>
  )
}
