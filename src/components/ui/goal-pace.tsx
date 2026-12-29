"use client"

import * as React from "react"
import { ArrowDownIcon, ArrowUpIcon, CheckIcon } from "lucide-react"
import { cn } from "@/lib/utils"

const DAY = 86_400_000
const at = (date: string) => Date.parse(date)
const shortDay = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" })

type PaceInput = {
  value: number
  target: number
  /** First day, as "2026-10-01". */
  start: string
  /** Last day, as "2026-12-31". */
  end: string
  /** The day it is now. Pass it in, so the server and the browser agree. */
  today: string
}

/** Works out where a goal should be today, where it lands at this speed and what is left per day. */
function getPace({ value, target, start, end, today }: PaceInput) {
  const days = Math.round((at(end) - at(start)) / DAY) + 1
  const passed = Math.min(days, Math.max(1, Math.round((at(today) - at(start)) / DAY) + 1))
  const left = days - passed
  const perDay = value / passed
  return {
    days,
    passed,
    left,
    perDay,
    /** Share of the time that is over, from 0 to 1. */
    time: passed / days,
    expected: (target * passed) / days,
    projected: perDay * days,
    neededPerDay: left > 0 ? Math.max(0, target - value) / left : Math.max(0, target - value),
    ahead: value - (target * passed) / days,
    done: value >= target,
  }
}

/** Thin slanted lines, drawn as SVG so they stay sharp. */
function Hatch({ className }: { className?: string }) {
  const id = React.useId()
  return (
    <svg aria-hidden className={cn("absolute inset-0 size-full text-foreground/45", className)}>
      <pattern id={id} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="5" stroke="currentColor" strokeWidth="1.5" />
      </pattern>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}

/** The bar: solid for what is done, slanted lines for the gap to where it should be today. */
function GoalPaceTrack({
  value,
  scale,
  expected,
  className,
}: {
  value: number
  /** The number at the right end. */
  scale: number
  expected: number
  className?: string
}) {
  const share = (amount: number) => `${Math.min(100, Math.max(0, (amount / scale) * 100))}%`
  const behind = value < expected
  return (
    <div aria-hidden data-slot="goal-pace-track" className={cn("relative h-3 w-full overflow-hidden rounded-sm bg-foreground/10", className)}>
      <div
        className="absolute inset-0 origin-left bg-brand transition-transform duration-500 ease-out motion-reduce:transition-none"
        style={{ transform: `scaleX(${Math.min(1, Math.max(0, value / scale))})` }}
      />
      {behind ? (
        <div className="absolute inset-y-0" style={{ left: share(value), width: `calc(${share(expected)} - ${share(value)})` }}>
          <Hatch />
        </div>
      ) : null}
    </div>
  )
}

function PaceWord({ ahead, done, children, className }: { ahead: number; done: boolean; children: React.ReactNode; className?: string }) {
  const Icon = done ? CheckIcon : ahead >= 0 ? ArrowUpIcon : ArrowDownIcon
  return (
    <span className={cn("inline-flex items-center gap-1 font-medium whitespace-nowrap", done || ahead >= 0 ? "text-success" : "text-warning", className)}>
      <Icon aria-hidden className="size-3.5 shrink-0" />
      {children}
    </span>
  )
}

/** One goal with a mark for today. It says how far ahead or behind you are and what each day needs. */
function GoalPace({
  label,
  value,
  target,
  start,
  end,
  today,
  format,
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "children"> &
  PaceInput & {
    /** What the goal is, such as "New bookings". */
    label: string
    /** Options for `Intl.NumberFormat`. */
    format?: Intl.NumberFormatOptions
  }) {
  const pace = getPace({ value, target, start, end, today })
  const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0, ...format })
  const write = (amount: number) => number.format(amount)
  // The track runs on past the goal when this speed leads further.
  const scale = Math.max(target, pace.projected, value) * 1.02
  const share = (amount: number) => `${(amount / scale) * 100}%`
  const daysOff = Math.max(1, Math.round(Math.abs(pace.ahead) / (target / pace.days)))
  const flagRight = target / scale > 0.7

  return (
    <section
      data-slot="goal-pace"
      aria-label={label}
      className={cn("min-w-0 rounded-xl bg-card p-4 text-sm text-card-foreground shadow-raised ring-1 ring-foreground/10", className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="truncate text-muted-foreground">{label}</h3>
        <PaceWord ahead={pace.ahead} done={pace.done}>
          {pace.done ? "Goal reached" : `${daysOff} ${daysOff === 1 ? "day" : "days"} ${pace.ahead >= 0 ? "ahead" : "behind"}`}
        </PaceWord>
      </div>
      <p className="mt-1 font-heading text-3xl font-semibold tracking-tight tabular-nums">
        {write(value)}
        <span className="ml-2 font-sans text-sm font-normal tracking-normal text-muted-foreground">of {write(target)}</span>
      </p>

      <div className="relative mt-8 mb-7">
        <GoalPaceTrack value={value} scale={scale} expected={pace.expected} />
        {/* The goal itself: a flag that stands on the track. */}
        <span className="absolute -top-5 bottom-0 border-l-2 border-foreground" style={{ left: share(target) }}>
          <span className={cn("absolute top-0 text-xs leading-4 font-medium", flagRight ? "right-1.5" : "left-1.5")}>Goal</span>
        </span>
        {!pace.done ? (
          <span className="absolute top-0 -bottom-2 border-l-2 border-dotted border-foreground" style={{ left: share(pace.expected) }}>
            <span className={cn("absolute top-full mt-0.5 text-xs whitespace-nowrap text-muted-foreground tabular-nums", pace.expected / scale > 0.5 ? "right-0" : "-left-0.5")}>
              Today should be {write(pace.expected)}
            </span>
          </span>
        ) : null}
        {!pace.done && Math.abs(pace.projected - target) / scale > 0.02 ? (
          <span
            aria-hidden
            className="absolute top-1/2 size-2.5 -translate-1/2 rounded-full border-2 border-brand bg-card"
            style={{ left: share(pace.projected) }}
          />
        ) : null}
      </div>

      <dl className="grid grid-cols-3 divide-x border-t pt-3 text-xs [&>div]:px-3 [&>div:first-child]:pl-0 [&>div:last-child]:pr-0">
        {[
          ["Each day so far", write(pace.perDay)],
          [`Needed for ${pace.left} days`, write(pace.neededPerDay)],
          [`Lands on ${shortDay.format(at(end))}`, write(pace.projected)],
        ].map(([name, amount]) => (
          <div key={name} className="min-w-0">
            <dt className="text-pretty text-muted-foreground">{name}</dt>
            <dd className="mt-0.5 text-sm font-medium tabular-nums">{amount}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

/** Several goals over the same time. One line for today runs through all of them. */
function GoalPaceList({
  start,
  end,
  today,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & Pick<PaceInput, "start" | "end" | "today">) {
  const { time } = getPace({ value: 0, target: 1, start, end, today })
  return (
    <GoalPaceTime.Provider value={{ start, end, today }}>
      <div
        data-slot="goal-pace-list"
        className={cn("@container relative min-w-0 text-sm *:[--goal-name:7.75rem] *:[--goal-side:3.75rem] @md:*:[--goal-name:9.5rem]", className)}
        {...props}
      >
        <div aria-hidden className="relative mr-(--goal-side) ml-(--goal-name) h-5 text-xs text-muted-foreground tabular-nums">
          <span className="absolute left-0 @max-sm:hidden">{shortDay.format(at(start))}</span>
          <span className="absolute right-0 @max-sm:hidden">{shortDay.format(at(end))}</span>
          <span className="absolute -translate-x-1/2 bg-card px-1 font-medium text-foreground" style={{ left: `${time * 100}%` }}>
            Today
          </span>
        </div>
        <ul className="relative">
          {children}
          <li aria-hidden className="pointer-events-none absolute inset-y-0 right-(--goal-side) left-(--goal-name)">
            <span className="absolute inset-y-0 border-l-2 border-dotted border-foreground" style={{ left: `${time * 100}%` }} />
          </li>
        </ul>
      </div>
    </GoalPaceTime.Provider>
  )
}
const GoalPaceTime = React.createContext<Pick<PaceInput, "start" | "end" | "today"> | null>(null)

function GoalPaceRow({
  value,
  target,
  format,
  children,
  className,
  ...props
}: React.ComponentProps<"li"> & {
  value: number
  target: number
  /** Options for `Intl.NumberFormat`. */
  format?: Intl.NumberFormatOptions
}) {
  const time = React.useContext(GoalPaceTime)
  if (!time) throw new Error("GoalPaceRow must be used within <GoalPaceList />")
  const pace = getPace({ value, target, ...time })
  const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0, ...format })
  return (
    <li data-slot="goal-pace-row" className={cn("flex items-center border-t py-2.5", className)} {...props}>
      <div className="flex w-(--goal-name) shrink-0 items-center gap-2 pr-3">{children}</div>
      <div className="min-w-0 flex-1">
        <GoalPaceTrack value={value} scale={target} expected={pace.expected} className="h-2.5" />
        <p className="mt-1 truncate text-xs text-muted-foreground tabular-nums">
          {number.format(value)} of {number.format(target)}
        </p>
      </div>
      <PaceWord ahead={pace.ahead} done={pace.done} className="w-(--goal-side) shrink-0 justify-end self-start text-xs tabular-nums">
        {pace.done ? "Done" : `${number.format(Math.abs(pace.ahead))}`}
        <span className="sr-only">{pace.done ? "" : pace.ahead >= 0 ? " ahead" : " behind"}</span>
      </PaceWord>
    </li>
  )
}

export { GoalPace, GoalPaceList, GoalPaceRow, GoalPaceTrack, getPace, type PaceInput }
