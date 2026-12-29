"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { AlarmClockIcon, CheckIcon, ClockFadingIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { Button } from "@/components/ui/button"

type SnoozeChoice = {
  /** How long, in a word or two: "10 min". */
  label: string
  /** The time it comes back, as text: "14:40". */
  at: string
}

type SnoozeState = { is: "due" } | { is: "done" } | { is: "snoozed"; choice: SnoozeChoice }

/** A reminder that can be done now or come back later. It folds into one line once it is answered. */
function SnoozeNotice({
  title,
  detail,
  choices,
  onSnooze,
  onDone,
  onUndo,
  defaultSnoozed,
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "title" | "children"> & {
  /** What to remember. */
  title: string
  /** When it was due, or where. */
  detail?: React.ReactNode
  /** Three to five times, the nearest first. Work the clock times out in your app. */
  choices: SnoozeChoice[]
  /** Called with the chosen time. */
  onSnooze?: (choice: SnoozeChoice) => void
  /** Called when the thing is done. */
  onDone?: () => void
  /** Called when a choice is taken back. */
  onUndo?: () => void
  /** Start as already put off until this time. */
  defaultSnoozed?: SnoozeChoice
}) {
  const id = React.useId()
  const calm = useReducedMotion()
  const root = React.useRef<HTMLElement>(null)
  const [state, setState] = React.useState<SnoozeState>(defaultSnoozed ? { is: "snoozed", choice: defaultSnoozed } : { is: "due" })
  const [at, setAt] = React.useState(0)
  const due = state.is === "due"

  function change(next: SnoozeState) {
    setState(next)
    // The pressed button goes away, so the focus moves to the one that takes its place.
    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>("[data-next]")?.focus())
  }

  return (
    <motion.section
      ref={root}
      layout={!calm}
      transition={{ type: "spring", stiffness: 420, damping: 36 }}
      aria-label={`Reminder: ${title}`}
      data-slot="snooze-notice"
      data-state={state.is}
      className={cn("w-full max-w-sm overflow-hidden rounded-xl border bg-popover text-sm text-popover-foreground shadow-floating", className)}
      {...(props as React.ComponentProps<typeof motion.section>)}
    >
      <motion.div layout={calm ? false : "position"} className="flex min-h-13 items-center gap-3 py-2 pr-2 pl-3">
        <span className={cn("grid size-8 shrink-0 place-items-center rounded-lg bg-muted transition-colors [&>svg]:size-4", due && "bg-brand text-brand-foreground")}>
          {state.is === "done" ? <CheckIcon className="text-success" /> : due ? <AlarmClockIcon /> : <ClockFadingIcon />}
        </span>
        <div className="min-w-0 flex-1">
          <p className={cn("truncate font-medium", state.is === "done" && "text-muted-foreground line-through")}>{title}</p>
          <p role="status" className="truncate text-muted-foreground">
            {state.is === "snoozed" ? `Comes back at ${state.choice.at}` : state.is === "done" ? "Done" : detail}
          </p>
        </div>
        {due ? (
          <Button
            data-next
            variant="outline"
            onClick={() => {
              change({ is: "done" })
              onDone?.()
            }}
          >
            <CheckIcon data-icon="inline-start" />
            Done
          </Button>
        ) : (
          <Button
            data-next
            variant="ghost"
            onClick={() => {
              change({ is: "due" })
              onUndo?.()
            }}
          >
            {state.is === "done" ? "Undo" : "Change"}
          </Button>
        )}
      </motion.div>

      <AnimatePresence initial={false} mode="popLayout">
        {due ? (
          <motion.div
            key="choices"
            layout={calm ? false : "position"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.08 } }}
            role="group"
            aria-label="Remind me again"
            className="relative flex border-t bg-muted/50 px-1 pb-1"
          >
            {choices.map((choice, index) => (
              <button
                key={choice.label}
                type="button"
                data-slot="snooze-notice-choice"
                aria-label={`Remind me in ${choice.label}, at ${choice.at}`}
                onPointerEnter={() => setAt(index)}
                onFocus={() => setAt(index)}
                onClick={() => {
                  change({ is: "snoozed", choice })
                  onSnooze?.(choice)
                }}
                className="group/choice relative min-w-0 flex-1 cursor-default rounded-lg pt-4 pb-2 text-center outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {/* The time line along the top, with one tick for each choice. */}
                <span aria-hidden className="absolute top-0 left-1/2 h-1.5 w-px bg-foreground/30" />
                {at === index ? (
                  <motion.span
                    aria-hidden
                    layoutId={calm ? undefined : `${id}-mark`}
                    transition={{ type: "spring", stiffness: 520, damping: 38 }}
                    className="absolute -top-px left-1/2 h-0.75 w-10 -translate-x-1/2 bg-brand"
                  />
                ) : null}
                <span className={cn("block truncate font-medium transition-colors", at !== index && "text-muted-foreground")}>{choice.label}</span>
                <span className="block text-xs text-muted-foreground tabular-nums">{choice.at}</span>
              </button>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.section>
  )
}

export { SnoozeNotice, type SnoozeChoice }
