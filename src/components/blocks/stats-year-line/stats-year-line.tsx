"use client"

import * as React from "react"
import { PauseIcon, PlayIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

import { dateOf, days, entries, totals } from "./data"
import { YearLine } from "./year-line"

export function StatsYearLine() {
  const [day, setDay] = React.useState(225)
  const [running, setRunning] = React.useState(false)
  const last = days.length - 1
  const entry = entries.findLast((item) => item.day <= day)

  React.useEffect(() => {
    if (!running) return
    const timer = setInterval(() => setDay((now) => Math.min(last, now + 1)), 28)
    return () => clearInterval(timer)
  }, [running, last])

  const moving = running && day < last

  return (
    <section
      aria-labelledby="stats-year-line-title"
      className="w-full bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between gap-6 border-b pb-4">
          <h2 id="stats-year-line-title" className="font-heading text-lg font-medium sm:text-xl">
            Kelda Point lifeboat, 2025, day by day
          </h2>
          <Button
            variant="outline"
            onClick={() => {
              if (moving) return setRunning(false)
              if (day >= last) setDay(0)
              setRunning(true)
            }}
          >
            {moving ? <PauseIcon data-icon="inline-start" /> : <PlayIcon data-icon="inline-start" />}
            {moving ? "Pause" : "Run the year"}
          </Button>
        </div>

        <div className="grid items-end gap-x-12 gap-y-8 pt-8 pb-12 sm:pb-16 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <dl className="flex flex-wrap items-end gap-x-10 gap-y-5 sm:gap-x-16">
            <div className="flex flex-col-reverse">
              <dt className="mt-2 text-muted-foreground">launches by {dateOf(day)}</dt>
              <dd className="min-w-[2.7ch] text-[7rem] leading-[0.8] font-semibold tracking-[-0.06em] tabular-nums sm:text-[13rem]">
                {totals[day].launches}
              </dd>
            </div>
            <div className="flex flex-col-reverse">
              <dt className="mt-2 text-muted-foreground">people home again</dt>
              <dd className="text-4xl leading-none font-semibold tracking-tight tabular-nums sm:text-6xl">
                {totals[day].people}
              </dd>
            </div>
          </dl>
          <div aria-live={moving ? "off" : "polite"} className="min-h-36 border-l-2 border-brand pl-5 lg:min-h-40">
            {entry ? (
              <>
                <p className="text-sm text-muted-foreground">Log book, {dateOf(entry.day)}</p>
                <h3 className="mt-1 text-xl font-medium tracking-tight">{entry.title}</h3>
                <p className="mt-2 text-sm text-pretty text-muted-foreground">{entry.text}</p>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">Nothing yet. The crew is having coffee.</p>
            )}
          </div>
        </div>

        <YearLine
          day={day}
          onDay={(next) => {
            setRunning(false)
            setDay(next)
          }}
        />
        <p className="mt-6 text-sm text-pretty text-muted-foreground">
          Every line is a day. Move along them, or use the arrow keys. Dots mark a page in the log book.
        </p>
      </div>
    </section>
  )
}
