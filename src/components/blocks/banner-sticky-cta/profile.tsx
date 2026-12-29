"use client"

import * as React from "react"

import { Pattern } from "@/components/ui/pattern"
import { cn } from "@/lib/utils"

import { days, ground, level, metres, type Day } from "./trip"

/** The ground of one day. It stretches to its box, the line keeps its weight. */
export function Ground({
  day,
  className,
  solid = false,
  alone = false,
}: {
  day: Day
  className?: string
  solid?: boolean
  /** Not part of the whole walk: the drawing uses its full height. */
  alone?: boolean
}) {
  const { line, area } = ground(day, alone)
  return (
    <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className={cn("block overflow-visible", className)}>
      <path
        d={area}
        className={cn("transition-[fill] duration-200 motion-reduce:transition-none", solid ? "fill-foreground" : "fill-foreground/8")}
      />
      <path d={line} fill="none" stroke="currentColor" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/** The whole walk from the side. Every day is a button that goes to its place in the list. */
export function Profile({ onDay }: { onDay: (day: number) => void }) {
  const [shown, setShown] = React.useState(4)
  const top = Math.max(...days[shown].heights)
  const at = days[shown].heights.indexOf(top)

  return (
    <div className="relative rounded-xl border bg-card shadow-raised">
      <Pattern variant="lines" size={36} className="text-foreground/8" />
      <div className="relative grid grid-cols-7">
        {days.map((day, i) => (
          <button
            key={day.to}
            type="button"
            onClick={() => onDay(i)}
            onPointerEnter={() => setShown(i)}
            onFocus={() => setShown(i)}
            aria-label={`Day ${i + 1}, ${day.from} to ${day.to}. Highest point ${metres(Math.max(...day.heights))}`}
            className="relative overflow-hidden outline-none first:rounded-l-[calc(var(--radius-xl)-1px)] last-of-type:rounded-r-[calc(var(--radius-xl)-1px)] not-first:border-l focus-visible:z-1 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
          >
            <Ground day={day} solid={i === shown} className="h-56 w-full sm:h-72" />
            <span className="flex h-11 items-center justify-center gap-2 border-t bg-card px-1 text-sm sm:justify-start sm:px-3">
              <span className="font-mono text-xs text-muted-foreground tabular-nums">{i + 1}</span>
              <span className={cn("truncate max-lg:hidden", i === shown ? "font-medium" : "text-muted-foreground")}>{day.to}</span>
            </span>
          </button>
        ))}
        {/* The flag on the highest point of the chosen day. */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-56 sm:h-72">
          <div
            style={{ left: `${((shown + at / 8) / days.length) * 100}%`, top: `${level(top)}%` }}
            className="absolute transition-[left,top] duration-250 ease-out motion-reduce:transition-none"
          >
            <span className="absolute -top-1 -left-1 size-2 rounded-full bg-brand ring-2 ring-card" />
            <span
              className={cn(
                "absolute bottom-3 rounded-md bg-popover px-2 py-1 text-xs font-medium whitespace-nowrap tabular-nums shadow-floating ring-1 ring-foreground/10",
                shown === 0 ? "-left-3" : shown === days.length - 1 ? "-right-3" : "left-0 -translate-x-1/2"
              )}
            >
              {metres(top)}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
