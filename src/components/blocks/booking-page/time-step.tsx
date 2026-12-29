"use client"

import * as React from "react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"

import { clock, days, length, timesOn, type Day, type Service } from "./data"

const NOON = 12 * 60

export function TimeStep({
  service,
  day: chosenDay,
  time: chosenTime,
  onChoose,
}: {
  service: Service
  day?: Day
  time?: number
  onChoose: (day: Day, time: number) => void
}) {
  const [day, setDay] = React.useState(
    () => chosenDay ?? days.find((item) => timesOn(item, service.minutes).length) ?? days[0]
  )
  const times = timesOn(day, service.minutes)
  const parts = [
    { label: "Morning", times: times.filter((time) => time < NOON) },
    { label: "Afternoon", times: times.filter((time) => time >= NOON) },
  ]

  return (
    <div className="grid gap-5 p-4 sm:p-5">
      <fieldset>
        <legend className="mb-2 text-sm font-medium">{format(days[0].date, "MMMM yyyy")}</legend>
        <div className="grid grid-cols-6 overflow-hidden rounded-lg ring-1 ring-foreground/10">
          {days.map((item, i) => {
            const free = timesOn(item, service.minutes).length
            const active = item.key === day.key
            return (
              <button
                key={item.key}
                type="button"
                disabled={!free}
                aria-pressed={active}
                aria-label={`${format(item.date, "EEEE, MMMM d")}, ${free ? `${free} times free` : item.open ? "full" : "closed"}`}
                onClick={() => setDay(item)}
                className={cn(
                  "grid justify-items-center gap-0.5 border-l py-2.5 text-sm outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
                  i % 6 === 0 && "border-l-0",
                  i > 5 && "border-t",
                  active ? "bg-primary text-primary-foreground" : "hover:bg-muted",
                  !free && "pointer-events-none bg-muted/60 text-muted-foreground"
                )}
              >
                <span className={cn("text-xs", active ? "text-primary-foreground/70" : "text-muted-foreground")}>
                  {format(item.date, "EEE")}
                </span>
                <span className={cn("text-lg leading-6 font-semibold tabular-nums", !free && "font-normal line-through decoration-1")}>
                  {format(item.date, "d")}
                </span>
                <span className={cn("text-[0.6875rem] tabular-nums", active ? "text-primary-foreground/70" : "text-muted-foreground")}>
                  {free ? `${free} free` : item.open ? "Full" : "Closed"}
                </span>
              </button>
            )
          })}
        </div>
      </fieldset>
      <div aria-live="polite" className="grid gap-4">
        <p className="text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{format(day.date, "EEEE, MMMM d")}.</span>{" "}
          We keep {length(service.minutes)} free from the time you choose.
        </p>
        {parts.map((part) =>
          part.times.length ? (
            <div key={part.label} className="grid gap-2">
              <h3 className="font-mono text-[0.6875rem] tracking-widest text-muted-foreground uppercase">
                {part.label}
              </h3>
              <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-5">
                {part.times.map((time) => (
                  <Button
                    key={time}
                    variant={day.key === chosenDay?.key && time === chosenTime ? "default" : "outline"}
                    className="tabular-nums"
                    onClick={() => onChoose(day, time)}
                  >
                    {clock(time)}
                  </Button>
                ))}
              </div>
            </div>
          ) : null
        )}
      </div>
    </div>
  )
}
