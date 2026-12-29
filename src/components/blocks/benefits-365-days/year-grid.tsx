"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

import { day, LEAD, type Mark, monthNames } from "./data"

const firsts = new Map(monthNames.map((name, index) => [day(index + 1, 1), name.slice(0, 1)]))

/** The year as squares. A full square is a day at work, an empty one is yours. */
export const YearGrid = React.memo(function YearGrid({ year, lit }: { year: Mark[]; lit: string | null }) {
  const work = year.filter((mark) => !mark).length
  return (
    <div role="img" aria-label={`A year of 365 days. ${work} of them are full days at work.`} className="grid grid-cols-[repeat(21,minmax(0,1fr))] gap-0.75 sm:grid-cols-[repeat(35,minmax(0,1fr))] lg:grid-cols-[repeat(49,minmax(0,1fr))] lg:gap-1">
      {Array.from({ length: LEAD }, (_, index) => (
        <span key={`lead-${index}`} />
      ))}
      {year.map((mark, index) => {
        const month = firsts.get(index)
        const mine = lit !== null && mark?.by === lit
        return (
          <span key={index} className={cn("relative aspect-square border transition-[border-color,background-color] duration-300", mine ? "border-foreground bg-foreground/20" : mark?.life ? "border-brand" : "border-foreground/12")}>
            <span
              aria-hidden
              style={{ transitionDelay: `${(index % 49) * 6}ms` }}
              className={cn("absolute inset-0 origin-bottom transition-transform duration-300 ease-out motion-reduce:transition-none", mark?.life ? "bg-brand" : "bg-foreground", mark && !mark.life ? (mark.half ? "scale-y-50" : "scale-y-0") : "scale-y-100")}
            />
            {month && (
              <span aria-hidden className={cn("absolute inset-0 z-1 hidden place-items-center text-xs font-semibold transition-colors sm:grid", mark && !mark.life && !mark.half ? "text-muted-foreground" : mark?.life ? "text-brand-foreground" : "text-background")}>
                {month}
              </span>
            )}
          </span>
        )
      })}
    </div>
  )
})
