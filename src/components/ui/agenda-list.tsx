"use client"

import * as React from "react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

type AgendaEvent = {
  id: string
  /** 24-hour time, such as `09:30`. */
  start: string
  end: string
  title: string
  /** A place, a link or anything short. */
  detail?: React.ReactNode
  /** Shown at the right end, such as faces. */
  aside?: React.ReactNode
  tone?: "default" | "brand" | "warning" | "quiet"
}

type AgendaDay = {
  id: string
  /** Such as `Tue`. */
  weekday: string
  /** Such as `18`. */
  date: string
  events: AgendaEvent[]
}

const minutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3))
const span = (length: number) => [length >= 60 && `${Math.floor(length / 60)} h`, length % 60 > 0 && `${length % 60} min`].filter(Boolean).join(" ")
const bars = { default: "bg-foreground/60", brand: "bg-brand", warning: "bg-warning", quiet: "bg-foreground/20" }

/** Days under each other, with a strip of the week on top. Long gaps are named, so free time is as easy to see as meetings. */
function AgendaList({
  label,
  days,
  now,
  gapFrom = 45,
  showWeek = true,
  onEventClick,
  viewClassName,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** Whose plan it is, for screen readers. */
  label: string
  days: AgendaDay[]
  /** Draws a line at this time and dims what is over. */
  now?: { day: string; time: string }
  /** Names every gap of at least this many minutes. 0 turns it off. */
  gapFrom?: number
  /** Shows the strip with a bar for each day. */
  showWeek?: boolean
  /** Makes every event a button. */
  onEventClick?: (event: AgendaEvent, day: AgendaDay) => void
  /** Classes for the scrolling part, such as its height. */
  viewClassName?: string
}) {
  const calm = useReducedMotion()
  const view = React.useRef<HTMLDivElement>(null)
  // A chosen day stays marked until somebody scrolls, even when the list ends before that day reaches the top.
  const chosen = React.useRef(false)
  const [active, setActive] = React.useState(now?.day ?? days[0]?.id)
  const today = days.findIndex((day) => day.id === now?.day)
  const clock = now ? minutes(now.time) : 0
  const load = (day: AgendaDay) => day.events.reduce((sum, event) => sum + minutes(event.end) - minutes(event.start), 0)
  const most = Math.max(60, ...days.map(load))

  React.useEffect(() => {
    // Starts at today without moving the page around it.
    const node = view.current
    const section = node?.querySelector<HTMLElement>("[data-today]")
    if (node && section) node.scrollTop = section.offsetTop
  }, [])

  const go = (id: string) => {
    const section = view.current?.querySelector<HTMLElement>(`[data-day="${CSS.escape(id)}"]`)
    if (section) view.current!.scrollTo({ top: section.offsetTop, behavior: calm ? "auto" : "smooth" })
    chosen.current = true
    setActive(id)
  }
  const nowLine = (
    <li key="now" className="relative flex h-6 items-center gap-2" data-slot="agenda-now">
      <span className="w-11 text-right text-xs font-medium text-brand tabular-nums">{now?.time}</span>
      <span aria-hidden className="size-2 rounded-full bg-brand" />
      <span aria-hidden className="h-px flex-1 bg-brand" />
      <span className="sr-only">Now</span>
    </li>
  )

  return (
    <div data-slot="agenda-list" className={cn("w-full min-w-0 overflow-hidden rounded-xl bg-card text-sm shadow-raised ring-1 ring-foreground/10", className)} {...props}>
      {showWeek && (
        <div className="flex border-b" role="group" aria-label="Days">
          {days.map((day) => (
            <button
              key={day.id}
              type="button"
              aria-current={active === day.id ? "date" : undefined}
              aria-label={`${day.weekday} ${day.date}, ${day.events.length} ${day.events.length === 1 ? "event" : "events"}`}
              onClick={() => go(day.id)}
              className="group/day relative flex min-w-0 flex-1 flex-col items-center gap-0.5 pt-2 pb-2.5 text-muted-foreground outline-none hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset aria-[current]:text-foreground"
            >
              <span className="text-xs">{day.weekday}</span>
              <span className={cn("font-medium tabular-nums", day.id === now?.day && "text-brand")}>{day.date}</span>
              <span aria-hidden className="mt-1 h-1 w-6 bg-foreground/10">
                <span className="block h-full origin-left bg-foreground/50" style={{ transform: `scaleX(${load(day) / most})` }} />
              </span>
              <span aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 scale-x-0 bg-foreground transition-transform duration-200 group-aria-[current]/day:scale-x-100 motion-reduce:transition-none" />
            </button>
          ))}
        </div>
      )}
      <div
        ref={view}
        role="region"
        aria-label={label}
        tabIndex={0}
        onWheel={() => (chosen.current = false)}
        onPointerDown={() => (chosen.current = false)}
        onKeyDown={() => (chosen.current = false)}
        onScroll={(event) => {
          if (chosen.current) return
          const box = event.currentTarget
          const sections = [...box.querySelectorAll<HTMLElement>("[data-day]")]
          const at = sections.filter((section) => section.offsetTop <= box.scrollTop + 24).pop()
          if (at?.dataset.day) setActive(at.dataset.day)
        }}
        className={cn("relative h-88 overflow-y-auto overscroll-contain outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset", viewClassName)}
      >
        {days.map((day, dayIndex) => {
          const isToday = day.id === now?.day
          const nextUp = isToday ? day.events.findIndex((event) => minutes(event.start) > clock) : -1
          return (
            <section key={day.id} data-day={day.id} data-today={isToday || undefined} aria-label={`${day.weekday} ${day.date}`} className="grid grid-cols-[3.75rem_minmax(0,1fr)] border-b last:border-b-0">
              <h3 className={cn("sticky top-0 self-start py-3 pl-4 text-xs font-normal", isToday ? "text-brand" : "text-muted-foreground")}>
                {day.weekday}
                <span className={cn("block font-heading text-2xl leading-7 font-semibold tracking-tight tabular-nums", !isToday && "text-foreground")}>{day.date}</span>
              </h3>
              <ol className="grid min-w-0 gap-1 py-3 pr-3">
                {day.events.map((event, index) => {
                  const before = day.events[index - 1]
                  const gap = before ? minutes(event.start) - minutes(before.end) : 0
                  const length = minutes(event.end) - minutes(event.start)
                  const over = dayIndex < today || (isToday && minutes(event.end) <= clock)
                  const running = isToday && minutes(event.start) <= clock && !over
                  const body = (
                    <>
                      <span aria-hidden className={cn("w-1 shrink-0 self-stretch", bars[event.tone ?? "default"])} />
                      <span className="min-w-0 flex-1 py-1.5">
                        <span className="block truncate font-medium">{event.title}</span>
                        <span className="flex gap-1.5 text-xs text-muted-foreground">
                          <span className="shrink-0 tabular-nums">{running ? `${span(minutes(event.end) - clock)} left` : span(length)}</span>
                          {event.detail && <span className="truncate border-l pl-1.5">{event.detail}</span>}
                        </span>
                      </span>
                      {event.aside && <span className="shrink-0 self-center pr-2">{event.aside}</span>}
                      {running && <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand" style={{ transform: `scaleX(${(clock - minutes(event.start)) / length})` }} />}
                    </>
                  )
                  const box = cn("relative flex w-full min-w-0 gap-2.5 bg-muted/70 text-left transition-colors", running && "bg-brand/8 dark:bg-brand/12")
                  return (
                    <React.Fragment key={event.id}>
                      {gapFrom > 0 && gap >= gapFrom && (
                        <li className="flex h-6 items-center gap-2 text-xs text-muted-foreground">
                          <span className="w-11" />
                          <span aria-hidden className="h-full w-1 border-l border-dashed border-foreground/25" />
                          {`${span(gap)} free`}
                        </li>
                      )}
                      {index === nextUp && !(before && minutes(before.end) > clock) && nowLine}
                      <li className={cn("flex min-w-0 items-start gap-2 transition-opacity", over && "opacity-55")}>
                        <time className="w-11 shrink-0 pt-1.5 text-right text-xs leading-5 text-muted-foreground tabular-nums">{event.start}</time>
                        {onEventClick ? (
                          <button type="button" onClick={() => onEventClick(event, day)} className={cn(box, "rounded-sm outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50")}>
                            {body}
                          </button>
                        ) : (
                          <div className={box}>{body}</div>
                        )}
                      </li>
                    </React.Fragment>
                  )
                })}
                {isToday && nextUp < 0 && day.events.every((event) => minutes(event.end) <= clock) && nowLine}
                {!day.events.length && <li className="flex h-10 items-center pl-13 text-muted-foreground">Nothing planned</li>}
              </ol>
            </section>
          )
        })}
      </div>
    </div>
  )
}

export { AgendaList, type AgendaDay, type AgendaEvent }
