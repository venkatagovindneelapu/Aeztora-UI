"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { PlayIcon, RotateCcwIcon, SquareIcon, TriangleAlertIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

type GenerationState = "idle" | "writing" | "stopped" | "limit" | "failed"

const words: Record<Exclude<GenerationState, "idle">, string> = {
  writing: "Writing",
  stopped: "Stopped",
  limit: "Out of room",
  failed: "Lost the connection",
}

/** Counts the seconds while `active`. The count stays when it stops. */
function useClock(active: boolean) {
  const [seconds, setSeconds] = React.useState(0)
  React.useEffect(() => {
    if (!active) return
    const timer = setInterval(() => setSeconds((now) => now + 1), 1000)
    return () => clearInterval(timer)
  }, [active])
  return seconds
}

/** Five small bars that take turns while the answer is written, and lie flat when it stops. */
function Activity({ active }: { active: boolean }) {
  return (
    <span aria-hidden className="flex h-3.5 items-center gap-0.5">
      {[0, 1, 2, 3, 4].map((index) => (
        <span
          key={index}
          style={{ animationDelay: `${index * 140}ms`, animationDuration: "1.1s" }}
          className={cn(
            "h-full w-0.5 transition-[scale,background-color] duration-300",
            active ? "animate-pulse bg-brand motion-reduce:animate-none" : "scale-y-25 bg-muted-foreground",
            active && index % 2 === 1 && "scale-y-60"
          )}
        />
      ))}
    </span>
  )
}

/** A bar for above the prompt box. It says how the answer is going and offers the next step. */
function GenerationBar({
  state,
  count,
  unit = "words",
  onStop,
  onContinue,
  onRestart,
  message,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** `idle` hides the bar. */
  state: GenerationState
  /** How much has been written. */
  count?: number
  /** What is counted. */
  unit?: string
  onStop?: () => void
  /** Goes on where it stopped. */
  onContinue?: () => void
  /** Throws the answer away and begins again. */
  onRestart?: () => void
  /** Other words for the state. */
  message?: React.ReactNode
}) {
  const calm = useReducedMotion()

  return (
    <div data-slot="generation-bar" className={cn("@container/generation flex w-full min-w-0 justify-center text-sm", className)} {...props}>
      <AnimatePresence initial={false}>
        {state === "idle" ? null : (
          <Bar
            key="bar"
            {...{ state, count, unit, onStop, onContinue, onRestart, message, calm }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

function Bar({
  state,
  count,
  unit,
  onStop,
  onContinue,
  onRestart,
  message,
  calm,
}: Pick<React.ComponentProps<typeof GenerationBar>, "count" | "unit" | "onStop" | "onContinue" | "onRestart" | "message"> & {
  state: Exclude<GenerationState, "idle">
  calm: boolean
}) {
  const writing = state === "writing"
  const seconds = useClock(writing)
  const spring = { type: "spring", duration: 0.4, bounce: 0.1 } as const

  return (
    <motion.div
      layout={!calm}
      initial={{ opacity: 0, y: calm ? 0 : 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: calm ? 0 : 12 }}
      transition={spring}
      onKeyDown={(event) => {
        if (event.key === "Escape" && writing) onStop?.()
      }}
      className="flex max-w-full min-w-0 flex-wrap items-center gap-x-3 gap-y-1 rounded-xl bg-card py-1 pr-1 pl-3 text-card-foreground shadow-floating ring-1 ring-foreground/10"
    >
      <motion.span layout={calm ? false : "position"} transition={spring} className="flex min-w-0 items-center gap-2.5">
        {state === "failed" ? <TriangleAlertIcon aria-hidden className="size-4 shrink-0 text-destructive" /> : <Activity active={writing} />}
        {/* Two short lines in a narrow box, one line in a wide one. */}
        <span className="flex min-w-0 flex-col @md/generation:flex-row @md/generation:items-baseline @md/generation:gap-2.5">
          <span role="status" className="truncate leading-5 font-medium">
            {message ?? words[state]}
          </span>
          <span className="flex shrink-0 items-baseline gap-2.5 text-xs text-muted-foreground tabular-nums">
            {count === undefined ? null : (
              <span className="flex items-baseline gap-1">
                <NumberTicker value={count} duration={0.3} />
                {unit}
              </span>
            )}
            {writing && seconds > 0 ? <span>{seconds}s</span> : null}
          </span>
        </span>
      </motion.span>

      <motion.span layout={calm ? false : "position"} transition={spring} className="ml-auto flex shrink-0 items-center gap-1">
        {!writing && onRestart ? (
          <Button variant="ghost" aria-label="Start over" onClick={onRestart}>
            <RotateCcwIcon />
            <span className="hidden @md/generation:inline">Start over</span>
          </Button>
        ) : null}
        {/* One button for stop and continue, so the focus stays where it is. */}
        {(writing ? onStop : onContinue) ? (
          <Button variant={writing ? "outline" : "default"} onClick={writing ? onStop : onContinue}>
            {writing ? <SquareIcon data-icon="inline-start" className="size-3! fill-current" /> : <PlayIcon data-icon="inline-start" />}
            {writing ? "Stop" : state === "failed" ? "Try again" : "Continue"}
          </Button>
        ) : null}
      </motion.span>
    </motion.div>
  )
}

export { GenerationBar, type GenerationState }
