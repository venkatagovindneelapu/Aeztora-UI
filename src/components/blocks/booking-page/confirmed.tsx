"use client"

import * as React from "react"
import { format } from "date-fns"
import { CalendarPlusIcon, CheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

import { clock, shop, type Booking } from "./data"

/** Saves the visit as a calendar file. Nothing leaves the browser. */
function saveToCalendar({ service, day, time }: Booking) {
  if (!service || !day || time === undefined) return
  const at = (minutes: number) =>
    `${format(day.date, "yyyyMMdd")}T${`${Math.floor(minutes / 60)}`.padStart(2, "0")}${`${minutes % 60}`.padStart(2, "0")}00`
  const file = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Truewheel//Booking//EN",
    "BEGIN:VEVENT",
    `UID:${day.key}-${time}@truewheel`,
    `DTSTAMP:${format(new Date(), "yyyyMMdd'T'HHmmss")}`,
    `DTSTART:${at(time)}`,
    `DTEND:${at(time + service.minutes)}`,
    `SUMMARY:${service.name} at ${shop.name}`,
    `LOCATION:${shop.place.replace(",", "\\,")}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n")
  const url = URL.createObjectURL(new Blob([file], { type: "text/calendar" }))
  const link = document.createElement("a")
  link.href = url
  link.download = "truewheel-booking.ics"
  link.click()
  URL.revokeObjectURL(url)
}

const next = [
  ["Drop it off", "Come up to 10 minutes early. Take off bags, bottles and lights."],
  ["We write first", "If a part costs extra, you get a message with the price before we fit it."],
  ["Ride it home", "We send a message when it is ready. We keep bikes for free for 3 days."],
]

export function Confirmed({
  booking,
  onChangeTime,
  onRestart,
}: {
  booking: Booking
  onChangeTime: () => void
  onRestart: () => void
}) {
  const heading = React.useRef<HTMLHeadingElement>(null)
  React.useEffect(() => heading.current?.focus(), [])
  const { service, day, time, details } = booking
  if (!service || !day || time === undefined) return null

  return (
    <div className="motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2 motion-safe:duration-250">
      <span className="flex size-10 items-center justify-center rounded-full bg-success/12 text-success">
        <CheckIcon aria-hidden className="size-5" />
      </span>
      <h1 ref={heading} tabIndex={-1} className="mt-5 text-3xl font-semibold tracking-tight text-balance outline-none sm:text-4xl">
        See you {format(day.date, "EEEE")} at {clock(time)}, {details.name.trim().split(" ")[0]}
      </h1>
      <p className="mt-3 max-w-lg text-pretty text-muted-foreground">
        The bench is yours for the {service.name.toLowerCase()}. We sent the booking to{" "}
        <span className="font-medium break-words text-foreground">{details.email.trim()}</span>.
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Button size="lg" onClick={() => saveToCalendar(booking)}>
          <CalendarPlusIcon data-icon="inline-start" />
          Add to calendar
        </Button>
        <Button size="lg" variant="outline" onClick={onChangeTime}>
          Change the time
        </Button>
        <Button size="lg" variant="ghost" onClick={onRestart}>
          Book another bike
        </Button>
      </div>
      <ol className="mt-10 divide-y border-y">
        {next.map(([title, text], i) => (
          <li key={title} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-2 py-4 text-sm sm:grid-cols-[2rem_10rem_minmax(0,1fr)]">
            <span className="font-mono text-xs leading-5 text-muted-foreground tabular-nums">0{i + 1}</span>
            <span className="font-medium">{title}</span>
            <span className="text-pretty text-muted-foreground max-sm:col-start-2">{text}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
