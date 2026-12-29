"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { PauseIcon, PlayIcon } from "lucide-react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"
import { StatusDot } from "@/components/ui/status"

type EventLevel = "neutral" | "brand" | "success" | "warning" | "destructive"
type StreamEvent = {
  id: string
  /** The time as you want it to read, such as "14:02:31". */
  time: string
  title: React.ReactNode
  /** A quiet second part, such as an address or an amount. */
  detail?: React.ReactNode
  /** Colours the dot. The title should say the same thing in words. */
  level?: EventLevel
}

/** Events that arrive on their own. While it is paused they wait in a counted pile on top. */
function EventStream({
  events,
  label,
  paused: pausedProp,
  defaultPaused = false,
  onPausedChange,
  holdOnHover = true,
  max = 30,
  actions,
  renderEvent,
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "children"> & {
  /** Newest first. Add to the front and the list takes care of the rest. */
  events: StreamEvent[]
  /** Title of the stream. */
  label: string
  /** Use with `onPausedChange`. */
  paused?: boolean
  defaultPaused?: boolean
  onPausedChange?: (paused: boolean) => void
  /** Hold new events back while someone points at the list, so rows never move away under the pointer. */
  holdOnHover?: boolean
  /** How many rows stay on the page. */
  max?: number
  /** Extra controls in the header. */
  actions?: React.ReactNode
  /** Draw a row yourself. */
  renderEvent?: (event: StreamEvent) => React.ReactNode
}) {
  const [inner, setInner] = React.useState(defaultPaused)
  const [hover, setHover] = React.useState(false)
  // The newest event people were shown before it was held. Everything in front of it waits.
  const [head, setHead] = React.useState<string | null>(defaultPaused ? (events[0]?.id ?? null) : null)
  const reduceMotion = useReducedMotion()
  const paused = pausedProp ?? inner
  const held = paused || hover

  if (!held && head !== null) setHead(null)
  if (held && head === null && events[0]) setHead(events[0].id)

  const found = head === null ? 0 : events.findIndex((event) => event.id === head)
  const waiting = held ? Math.max(0, found) : 0
  const shown = events.slice(waiting, waiting + max)

  const setPaused = (next: boolean) => {
    setInner(next)
    onPausedChange?.(next)
  }

  return (
    <section
      data-slot="event-stream"
      data-paused={paused ? "" : undefined}
      aria-label={label}
      className={cn("flex min-w-0 flex-col rounded-xl bg-muted p-1 text-sm ring-1 ring-foreground/5", className)}
      {...props}
    >
      <header className="flex min-h-9 items-center gap-2 pr-1 pl-3">
        <StatusDot variant={paused ? "neutral" : "success"} pulse={!paused} hollow={paused} />
        <h3 className="min-w-0 truncate font-medium">{label}</h3>
        <span role="status" className="text-xs text-muted-foreground">
          {paused ? "Paused" : "Live"}
        </span>
        <div className="ml-auto flex items-center gap-1">
          {actions}
          <Button variant="ghost" size="sm" onClick={() => setPaused(!paused)}>
            {paused ? <PlayIcon data-icon="inline-start" /> : <PauseIcon data-icon="inline-start" />}
            {paused ? "Resume" : "Pause"}
          </Button>
        </div>
      </header>

      <div
        className="relative flex min-h-0 flex-1 flex-col"
        onPointerEnter={(event) => event.pointerType === "mouse" && holdOnHover && setHover(true)}
        onPointerLeave={() => setHover(false)}
      >
        {/* The pile. Each waiting event adds a sheet edge, up to three. */}
        <AnimatePresence initial={false}>
          {waiting > 0 ? (
            <motion.div
              key="pile"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <div className="relative mb-1" style={{ paddingTop: Math.min(waiting - 1, 3) * 4 }}>
                {[3, 2, 1].map((edge) =>
                  waiting > edge ? (
                    <motion.span
                      key={edge}
                      aria-hidden
                      initial={{ y: reduceMotion ? 0 : -6, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="absolute h-4 rounded-t-lg bg-card ring-1 ring-foreground/10"
                      style={{ top: (Math.min(waiting - 1, 3) - edge) * 4 + 1, left: edge * 6, right: edge * 6 }}
                    />
                  ) : null
                )}
                <button
                  type="button"
                  onClick={() => {
                    setHead(events[0].id)
                    if (!paused) setHover(false)
                  }}
                  className="relative flex h-9 w-full items-center gap-2 rounded-lg bg-card px-3 text-left shadow-raised ring-1 ring-foreground/10 ring-inset outline-none transition-colors hover:bg-[color-mix(in_oklab,var(--card),var(--muted)_55%)] focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <NumberTicker value={waiting} duration={0.3} className="font-medium text-brand" />
                  <span>{waiting === 1 ? "new event waits" : "new events wait"}</span>
                  <span className="ml-auto text-xs text-muted-foreground">Show</span>
                </button>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <ol
          role="log"
          aria-live="off"
          aria-label={label}
          tabIndex={0}
          className="relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto rounded-lg bg-card text-card-foreground shadow-raised ring-1 ring-foreground/10 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map((event) => (
              <motion.li
                key={event.id}
                layout={reduceMotion ? false : "position"}
                initial={{ opacity: 0, y: reduceMotion ? 0 : -24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", duration: 0.4, bounce: 0.1 }}
                className="border-b last:border-b-0"
              >
                {renderEvent ? (
                  renderEvent(event)
                ) : (
                  <div className="flex items-baseline gap-2.5 px-3 py-2">
                    <time className="shrink-0 font-mono text-xs text-muted-foreground tabular-nums">{event.time}</time>
                    <StatusDot variant={event.level ?? "neutral"} className="size-1.5 self-center" />
                    <span className="min-w-0 truncate">{event.title}</span>
                    {event.detail ? <span className="ml-auto shrink-0 text-xs text-muted-foreground tabular-nums">{event.detail}</span> : null}
                  </div>
                )}
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
      </div>
    </section>
  )
}

export { EventStream, type EventLevel, type StreamEvent }
