"use client"

import * as React from "react"
import { PauseIcon, PlayIcon } from "lucide-react"
import { AnimatePresence, motion, useInView } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a)

/** Jumps through the cells, so two swaps in a row are never next to each other. Every cell gets its turn. */
function strideFor(places: number) {
  let stride = Math.max(1, Math.round(places * 0.6))
  while (gcd(stride, places) !== 1) stride += 1
  return stride
}

type Board = { shown: number[]; next: number; turn: number }

/** A few places for many logos. One place at a time gets the next name in line, and no name is ever shown twice. */
function LogoRotator({
  places = 6,
  interval = 2200,
  columns = 3,
  paused,
  defaultPaused = false,
  onPausedChange,
  label = "Customers",
  className,
  children,
  onPointerEnter,
  onPointerLeave,
  ...props
}: React.ComponentProps<"div"> & {
  /** How many logos are shown at once. */
  places?: number
  /** Milliseconds between two swaps. */
  interval?: number
  /** Columns when there is room. A narrow page gets two, or three when `columns` is 6. */
  columns?: 2 | 3 | 4 | 5 | 6
  /** Stops it from outside. Use with `onPausedChange`. */
  paused?: boolean
  defaultPaused?: boolean
  onPausedChange?: (paused: boolean) => void
  /** Names the list for screen readers, who get all the logos at once. */
  label?: string
}) {
  const logos = React.Children.toArray(children)
  const count = logos.length
  const visible = Math.min(places, count)
  const root = React.useRef<HTMLDivElement>(null)
  const inView = useInView(root)
  const calm = useReducedMotion()
  const [stopped, setStopped] = React.useState(defaultPaused)
  const [held, setHeld] = React.useState(false)
  const [board, setBoard] = React.useState<Board>(() => ({ shown: Array.from({ length: visible }, (_, at) => at), next: visible % Math.max(1, count), turn: 0 }))
  const still = paused ?? stopped
  const running = inView && !still && !held && count > visible

  React.useEffect(() => {
    if (!running) return
    const stride = strideFor(visible)
    const timer = setInterval(() => {
      setBoard((old) => {
        const cell = (old.turn * stride) % visible
        let next = old.next
        while (old.shown.includes(next)) next = (next + 1) % count
        return { shown: old.shown.map((logo, at) => (at === cell ? next : logo)), next: (next + 1) % count, turn: old.turn + 1 }
      })
    }, interval)
    return () => clearInterval(timer)
  }, [running, interval, visible, count])

  return (
    <div
      ref={root}
      data-slot="logo-rotator"
      className={cn("group/rotator @container/rotator relative w-full min-w-0 text-foreground", className)}
      onPointerEnter={(event) => {
        onPointerEnter?.(event)
        setHeld(true)
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event)
        setHeld(false)
      }}
      {...props}
    >
      <ul aria-label={label} className="sr-only">
        {logos.map((logo, at) => (
          <li key={at}>{logo}</li>
        ))}
      </ul>
      <div
        aria-hidden
        className={cn(
          "grid gap-px bg-border p-px",
          { 2: "grid-cols-2", 3: "grid-cols-2 @sm/rotator:grid-cols-3", 4: "grid-cols-2 @md/rotator:grid-cols-4", 5: "grid-cols-2 @md/rotator:grid-cols-5", 6: "grid-cols-3 @lg/rotator:grid-cols-6" }[columns]
        )}
      >
        {board.shown.slice(0, visible).map((logo, cell) => (
          <div key={cell} data-slot="logo-rotator-place" className="relative grid h-20 min-w-0 place-items-center overflow-hidden bg-background px-2 *:col-start-1 *:row-start-1">
            <AnimatePresence initial={false}>
              <motion.div
                key={logo}
                initial={calm ? { opacity: 0 } : { y: 44, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={calm ? { opacity: 0 } : { y: -44, opacity: 0 }}
                transition={calm ? { duration: 0.2 } : { type: "spring", duration: 0.7, bounce: 0.1, opacity: { duration: 0.3 } }}
                className="flex max-w-full items-center justify-center"
              >
                {logos[logo]}
              </motion.div>
            </AnimatePresence>
          </div>
        ))}
      </div>
      {count > visible ? (
        <div className="flex h-9 items-center justify-between gap-3 text-xs text-muted-foreground">
          <p className="tabular-nums">
            {visible} of {count} shown
          </p>
          <button
            type="button"
            onClick={() => {
              setStopped(!still)
              onPausedChange?.(!still)
            }}
            className="-mr-2 inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md px-2 outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {still ? <PlayIcon aria-hidden className="size-3" /> : <PauseIcon aria-hidden className="size-3" />}
            {still ? "Keep changing" : "Stop changing"}
          </button>
        </div>
      ) : null}
    </div>
  )
}

export { LogoRotator }
