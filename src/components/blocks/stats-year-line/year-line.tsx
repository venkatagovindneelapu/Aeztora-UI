"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

import { dateOf, days, entries, quarters, totals } from "./data"

const HEIGHT = 120
const tall = [7, 42, 62, 80, 98, 116]

const ticks = (from: number, to: number, start: number) => {
  let path = ""
  for (let day = from; day < to; day++) path += `M${day - start + 0.5} ${HEIGHT}v${-tall[days[day]]}`
  return path
}

/** 365 lines, one a day. A day with a launch stands up, higher for every time the boat went out. */
export function YearLine({ day, onDay }: { day: number; onDay: (day: number) => void }) {
  function keys(event: React.KeyboardEvent) {
    const moves: Record<string, number> = {
      ArrowRight: day + 1,
      ArrowUp: day + 1,
      ArrowLeft: day - 1,
      ArrowDown: day - 1,
      PageUp: day + 30,
      PageDown: day - 30,
      Home: 0,
      End: days.length - 1,
    }
    if (!(event.key in moves)) return
    event.preventDefault()
    onDay(Math.max(0, Math.min(days.length - 1, moves[event.key])))
  }

  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label="Day of the year"
      aria-valuemin={1}
      aria-valuemax={365}
      aria-valuenow={day + 1}
      aria-valuetext={`${dateOf(day)}: ${totals[day].launches} launches so far`}
      onKeyDown={keys}
      className="grid gap-y-8 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-offset-8 focus-visible:ring-offset-background sm:grid-cols-[90fr_91fr_92fr_92fr]"
    >
      {quarters.map((quarter) => {
        const end = quarter.from + quarter.length
        const here = day >= quarter.from && day < end
        const split = Math.max(quarter.from, Math.min(end, day + 1))
        const point = (event: React.PointerEvent<HTMLDivElement>) => {
          const box = event.currentTarget.getBoundingClientRect()
          const at = Math.floor(((event.clientX - box.left) / box.width) * quarter.length)
          onDay(quarter.from + Math.max(0, Math.min(quarter.length - 1, at)))
        }
        return (
          <div key={quarter.from}>
            <div
              onPointerMove={point}
              onPointerDown={point}
              className="relative h-24 cursor-ew-resize touch-pan-y border-b border-foreground/40 sm:h-44"
            >
              <svg viewBox={`0 0 ${quarter.length} ${HEIGHT}`} preserveAspectRatio="none" aria-hidden className="absolute inset-0 size-full fill-none">
                <path d={ticks(split, end, quarter.from)} vectorEffect="non-scaling-stroke" className="stroke-foreground/25" />
                <path d={ticks(quarter.from, split, quarter.from)} vectorEffect="non-scaling-stroke" className="stroke-foreground stroke-[1.5]" />
              </svg>
              {entries
                .filter((entry) => entry.day >= quarter.from && entry.day < end)
                .map((entry) => (
                  <span
                    key={entry.day}
                    aria-hidden
                    style={{ left: `${((entry.day - quarter.from + 0.5) / quarter.length) * 100}%` }}
                    className={cn(
                      "absolute top-full mt-1.5 size-1.5 -translate-x-1/2 rounded-full",
                      entry.day <= day ? "bg-brand" : "bg-foreground/30"
                    )}
                  />
                ))}
              {here ? (
                <span
                  aria-hidden
                  style={{ left: `${((day - quarter.from + 0.5) / quarter.length) * 100}%` }}
                  className="pointer-events-none absolute -top-5 bottom-0 w-0.5 -translate-x-1/2 bg-brand"
                />
              ) : null}
            </div>
            <div aria-hidden className="mt-4 flex text-xs text-muted-foreground">
              {quarter.months.map((month) => (
                <span key={month.name} style={{ flexGrow: month.length }} className="basis-0 border-l pl-1.5">
                  {month.name}
                </span>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
