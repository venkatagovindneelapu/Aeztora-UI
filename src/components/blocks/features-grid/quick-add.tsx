"use client"

import * as React from "react"
import { CheckIcon, CornerDownLeftIcon, TriangleAlertIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Status } from "@/components/ui/status"

import { DayColumn } from "./day-column"
import { clock, dayNames, days, overlap, parse, samples, span, week, type Booking } from "./parse"

export function QuickAdd() {
  const id = React.useId()
  const [text, setText] = React.useState(samples[0])
  const [added, setAdded] = React.useState<Booking[]>([])
  const [tried, setTried] = React.useState(false)
  const [said, setSaid] = React.useState("")

  const found = parse(text)
  const draft: Booking | null =
    found.day !== null && found.start !== null
      ? { title: found.title, day: found.day, start: found.start, length: found.length }
      : null
  const day = found.day ?? added[added.length - 1]?.day ?? 4
  const booked = [...week, ...added].filter((item) => item.day === day)
  const clash = draft ? booked.find((item) => overlap(item, draft)) : undefined
  const missing = !found.title
    ? "Say what it is, such as Lunch with Imre."
    : found.day === null
      ? "Add a day, such as fri or tuesday."
      : found.start === null
        ? "Add a time, such as 12:30 or 9am."
        : null

  const add = (event: React.FormEvent) => {
    event.preventDefault()
    if (!draft || missing) return setTried(true)
    setAdded([...added, draft])
    setSaid(`${draft.title} is on ${dayNames[draft.day]} at ${clock(draft.start)}.`)
    setText("")
    setTried(false)
  }

  const fields = [
    ["What", found.title],
    ["Day", found.day === null ? "" : dayNames[found.day]],
    ["Time", found.start === null ? "" : `${clock(found.start)} to ${clock(found.start + found.length)}`],
    ["Length", found.start === null ? "" : span(found.length)],
    ["Place", found.place ?? ""],
  ]

  return (
    <div className="@container h-full bg-muted/50">
      <div className="flex h-full flex-col p-4 sm:p-6">
        <p className="font-mono text-[0.6875rem] tracking-widest text-muted-foreground uppercase">Quick add, live</p>
        <h3 className="mt-2 text-xl font-semibold tracking-tight">Type it the way you would say it</h3>
        <div className="mt-5 grid flex-1 gap-5 @lg:grid-cols-[minmax(0,1fr)_12.5rem]">
          <div className="flex min-w-0 flex-col">
            <form onSubmit={add} className="flex gap-2">
              <Input
                id={id}
                size="lg"
                aria-label="New event"
                aria-invalid={tried && !!missing}
                aria-describedby={`${id}-says`}
                placeholder="Coffee with Ana wed 10:00"
                value={text}
                onChange={(event) => {
                  setText(event.target.value)
                  setSaid("")
                }}
                className="bg-card"
              />
              <Button type="submit" size="lg">
                Add
                <CornerDownLeftIcon data-icon="inline-end" />
              </Button>
            </form>
            <dl className="mt-3 divide-y rounded-lg bg-card shadow-raised ring-1 ring-foreground/10">
              {fields.map(([term, detail]) => (
                <div key={term} className="flex h-8.5 items-center gap-3 px-3">
                  <dt className="w-14 shrink-0 font-mono text-[0.6875rem] tracking-widest text-muted-foreground uppercase">
                    {term}
                  </dt>
                  <dd className="min-w-0 truncate font-medium tabular-nums">
                    {detail || <span className="font-normal text-muted-foreground">Not said yet</span>}
                  </dd>
                </div>
              ))}
            </dl>
            <p id={`${id}-says`} role="status" className="mt-3 flex min-h-5 items-center">
              {said ? (
                <Status size="sm" variant="success" icon={<CheckIcon />}>
                  {said}
                </Status>
              ) : clash ? (
                <Status size="sm" variant="warning" icon={<TriangleAlertIcon />}>
                  Overlaps {clash.title}, {clock(clash.start)} to {clock(clash.start + clash.length)}
                </Status>
              ) : missing ? (
                <span className={tried ? "text-destructive" : "text-muted-foreground"}>{missing}</span>
              ) : (
                <Status size="sm" variant="success" icon={<CheckIcon />}>
                  Nothing else then. Press Enter to add it.
                </Status>
              )}
            </p>
            <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-4">
              <span className="mr-1 text-muted-foreground">Try</span>
              {samples.slice(1).map((sample) => (
                <Button
                  key={sample}
                  size="xs"
                  variant="outline"
                  className="bg-card font-normal"
                  onClick={() => {
                    setText(sample)
                    setSaid("")
                    setTried(false)
                  }}
                >
                  {sample}
                </Button>
              ))}
            </div>
          </div>
          <DayColumn label={days[day]} booked={booked} draft={draft} clash={!!clash} />
        </div>
      </div>
    </div>
  )
}
