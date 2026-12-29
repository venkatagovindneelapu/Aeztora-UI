"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { facePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import {
  clock,
  dayEnd,
  dayStart,
  duration,
  now,
  technicians,
  type Job,
  type Technician,
  type Visit,
} from "./data"

const hours = Array.from({ length: dayEnd - dayStart }, (_, i) => dayStart + i)

function place(start: number, length = 0) {
  const share = (value: number) => `${(value / (dayEnd - dayStart)) * 100}%`
  return { left: share(start - dayStart), width: length ? share(length) : undefined }
}

function VisitBlock({ visit }: { visit: Visit }) {
  const done = visit.start + visit.length <= now
  const running = !done && visit.start <= now

  return (
    <li
      style={place(visit.start, visit.length)}
      className="absolute inset-y-1.5 px-0.5"
    >
      <div
        className={cn(
          "flex h-full flex-col justify-center overflow-hidden rounded-md border px-2 leading-tight",
          done && "bg-muted text-muted-foreground",
          running && "border-transparent bg-primary text-primary-foreground",
          !done && !running && "bg-card shadow-control"
        )}
      >
        <span className="truncate text-xs font-medium">{visit.title}</span>
        <span
          className={cn(
            "truncate text-xs tabular-nums",
            running ? "text-primary-foreground/70" : "text-muted-foreground"
          )}
        >
          {done ? "Done" : running ? "On site" : clock(visit.start)}
          <span className="sr-only">
            , {visit.customer}, {clock(visit.start)} to{" "}
            {clock(visit.start + visit.length)}
          </span>
        </span>
      </div>
    </li>
  )
}

export function Timeline({
  visits,
  job,
  slots,
  onPlace,
}: {
  visits: Visit[]
  job?: Job
  slots: { technician: Technician; start: number }[]
  onPlace: (technician: string, start: number) => void
}) {
  return (
    <div className="min-w-0 overflow-x-auto overscroll-x-contain">
      <div className="min-w-2xl">
        <div className="grid h-9 grid-cols-[3rem_minmax(0,1fr)] border-b text-xs text-muted-foreground sm:grid-cols-[9.5rem_minmax(0,1fr)]">
          <div className="sticky left-0 z-2 border-r bg-card" />
          <div className="relative tabular-nums">
            {hours
              .filter((hour) => Math.abs(hour - now) > 0.5)
              .map((hour) => (
                <span
                  key={hour}
                  style={place(hour)}
                  className="absolute inset-y-0 flex items-center pl-1.5"
                >
                  {clock(hour)}
                </span>
              ))}
            <span
              style={place(now)}
              className="absolute top-2 flex h-5 -translate-x-1/2 items-center rounded-sm bg-foreground px-1.5 font-medium text-background after:absolute after:top-full after:left-1/2 after:h-2 after:w-px after:bg-foreground"
            >
              <span className="sr-only">Now </span>
              {clock(now)}
            </span>
          </div>
        </div>
        {technicians.map((person) => {
          const able = !job || person.trades.includes(job.trade)
          return (
            <section
              key={person.id}
              aria-label={person.name}
              className="grid h-16 grid-cols-[3rem_minmax(0,1fr)] border-b last:border-b-0 sm:grid-cols-[9.5rem_minmax(0,1fr)]"
            >
              <div className="sticky left-0 z-2 flex items-center gap-2 border-r bg-card px-2 sm:px-3">
                <Avatar className={cn("transition-opacity", !able && "opacity-50")}>
                  <AvatarImage src={facePhoto(person.name)} alt="" />
                  <AvatarFallback>{person.initials}</AvatarFallback>
                </Avatar>
                <div
                  className={cn(
                    "grid min-w-0 leading-tight transition-opacity max-sm:sr-only",
                    !able && "opacity-50"
                  )}
                >
                  <span className="truncate text-[0.8rem] font-medium">
                    {person.name}
                  </span>
                  <span className="truncate text-xs text-muted-foreground">
                    {person.trades.join(", ")}
                  </span>
                </div>
              </div>
              <ul className="relative">
                {hours.slice(1).map((hour) => (
                  <li
                    key={hour}
                    aria-hidden
                    style={place(hour)}
                    className="absolute inset-y-0 border-l border-border/60"
                  />
                ))}
                {/* Before the visits, so it passes behind them and never through a word. */}
                <li
                  aria-hidden
                  style={place(now)}
                  className="absolute inset-y-0 w-px bg-foreground"
                />
                {visits
                  .filter((visit) => visit.technician === person.id)
                  .map((visit) => (
                    <VisitBlock key={visit.id} visit={visit} />
                  ))}
                {job
                  ? slots
                      .filter((slot) => slot.technician.id === person.id)
                      .map((slot) => (
                        <li
                          key={slot.start}
                          style={place(slot.start, job.length)}
                          className="absolute inset-y-1.5 px-0.5"
                        >
                          <button
                            type="button"
                            onClick={() => onPlace(person.id, slot.start)}
                            aria-label={`Give ${job.title} to ${person.name} at ${clock(slot.start)}, ${duration(job.length)}`}
                            className="flex size-full items-center justify-center rounded-md border border-dashed border-brand bg-[color-mix(in_oklab,var(--brand)_6%,var(--card))] text-xs font-medium text-brand tabular-nums outline-none transition-colors hover:bg-[color-mix(in_oklab,var(--brand)_14%,var(--card))] focus-visible:ring-3 focus-visible:ring-ring/50"
                          >
                            {clock(slot.start)}
                          </button>
                        </li>
                      ))
                  : null}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}
