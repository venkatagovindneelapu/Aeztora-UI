"use client"

import * as React from "react"
import { CalendarCheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

import { slots } from "./data"

const pick = "cursor-default rounded-lg text-center transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-45"

/** Pick a day, then a time. */
export function Talk() {
  const [day, setDay] = React.useState(0)
  const [time, setTime] = React.useState<string | null>(null)
  const [booked, setBooked] = React.useState(false)
  const slot = slots[day]

  return (
    <div className="rounded-xl bg-muted p-1 ring-1 ring-foreground/5">
      <div className="px-4 py-3.5">
        <h2 className="font-heading text-xl font-medium">Talk to Eamon</h2>
        <p className="text-sm text-muted-foreground">20 minutes by phone. Free for his students, €20 for everybody else.</p>
      </div>
      <div aria-live="polite" className="rounded-lg bg-card p-4 shadow-raised ring-1 ring-foreground/10">
        {booked ? (
          <div className="animate-in py-3 duration-300 fade-in-0">
            <CalendarCheckIcon aria-hidden className="size-6 text-success" />
            <p className="mt-3 font-heading text-2xl leading-tight font-medium text-balance">
              {slot.long} at {time}
            </p>
            <p className="mt-1.5 text-pretty text-muted-foreground">Eamon calls you. Have your chart on the table and a pencil in your hand.</p>
            <Button variant="outline" size="lg" className="mt-4" onClick={() => setBooked(false)}>
              Choose another time
            </Button>
          </div>
        ) : (
          <>
            <div role="group" aria-label="Day" className="grid grid-cols-5 gap-1">
              {slots.map((item, i) => (
                <button
                  key={item.date}
                  type="button"
                  disabled={item.times.length === 0}
                  aria-pressed={i === day}
                  aria-label={`${item.long}, ${item.times.length} free`}
                  onClick={() => {
                    setDay(i)
                    setTime(null)
                  }}
                  className={`${pick} px-1 py-2 not-disabled:hover:bg-muted aria-pressed:bg-brand aria-pressed:text-brand-foreground`}
                >
                  <span className="block text-sm font-medium">{item.day}</span>
                  <span className="block text-xs tabular-nums opacity-80">{item.date}</span>
                </button>
              ))}
            </div>
            <div role="group" aria-label="Time" className="mt-3 grid min-h-22 grid-cols-3 content-start gap-1.5 border-t pt-3">
              {slot.times.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={item === time}
                  onClick={() => setTime(item)}
                  className={`${pick} h-9 text-sm font-medium tabular-nums ring-1 ring-foreground/15 hover:bg-muted aria-pressed:bg-brand aria-pressed:text-brand-foreground aria-pressed:ring-brand`}
                >
                  {item}
                </button>
              ))}
            </div>
            <Button size="lg" className="mt-3 h-10 w-full" disabled={!time} onClick={() => setBooked(true)}>
              {time ? `Book ${slot.day} at ${time}` : "Pick a time"}
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
