"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

import { month } from "./data"

const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

/** A small month. Days with something on can be pressed, the days you go to are filled. */
export function MonthGrid({ busy, mine, day, onDay }: { busy: number[]; mine: number[]; day?: number; onDay: (day: number | undefined) => void }) {
  const places = [...Array.from({ length: month.before }, () => 0), ...Array.from({ length: month.days }, (_, index) => index + 1)]
  const weeks = Array.from({ length: Math.ceil(places.length / 7) }, (_, week) => places.slice(week * 7, week * 7 + 7))
  return (
    <div className="rounded-xl bg-muted p-1 ring-1 ring-foreground/5">
      <div className="rounded-lg bg-card p-3 shadow-raised ring-1 ring-foreground/10">
        <table className="w-full table-fixed text-center text-sm tabular-nums">
          <caption className="mb-2 px-1 text-left font-heading font-semibold">{month.name}</caption>
          <thead>
            <tr>
              {weekdays.map((name) => (
                <th key={name} scope="col" abbr={name} className="h-8 text-xs font-normal text-muted-foreground">
                  {name.slice(0, 2)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {weeks.map((week, index) => (
              <tr key={index}>
                {week.map((date, at) => {
                  const on = busy.includes(date)
                  const chosen = day === date
                  return (
                    <td key={at} className="p-0.5">
                      {!date ? null : on ? (
                        <button
                          type="button"
                          aria-pressed={chosen}
                          aria-label={`${date} ${month.name}, show what is on${mine.includes(date) ? ". You are going" : ""}`}
                          onClick={() => onDay(chosen ? undefined : date)}
                          className={cn(
                            "mx-auto flex aspect-square w-full max-w-10 items-center justify-center rounded-md font-semibold outline-none ring-1 transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
                            chosen ? "bg-foreground text-background ring-foreground" : mine.includes(date) ? "bg-brand text-brand-foreground ring-brand" : "text-brand ring-brand/40 hover:bg-brand/12"
                          )}
                        >
                          {date}
                        </button>
                      ) : (
                        <span className={cn("mx-auto flex aspect-square w-full max-w-10 items-center justify-center", date < month.today ? "text-muted-foreground/50" : "text-muted-foreground", date === month.today && "font-semibold text-foreground underline decoration-brand decoration-2 underline-offset-4")}>
                          {date}
                        </span>
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="flex gap-4 px-2.5 py-2 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span aria-hidden className="size-2.5 rounded-xs ring-1 ring-brand" />
          Something is on
        </span>
        <span className="flex items-center gap-1.5">
          <span aria-hidden className="size-2.5 rounded-xs bg-brand" />
          You are going
        </span>
      </p>
    </div>
  )
}
