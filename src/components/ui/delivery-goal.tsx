"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { CheckIcon, HouseIcon, TruckIcon } from "lucide-react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"
import { NumberTicker } from "@/components/ui/number-ticker"

type Goal = {
  /** The cart total that unlocks it. */
  at: number
  /** What people get, such as "Free delivery". */
  name: string
  /** Shown in the mark until the goal is reached. A house by default. */
  icon?: React.ReactNode
}

/** A road from an empty cart to free delivery. A van drives along it as the cart grows. */
function DeliveryGoal({
  value,
  goals,
  variant = "default",
  vehicle = <TruckIcon />,
  doneText = "Everything unlocked",
  currency = "USD",
  locale = "en-US",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** The cart total. */
  value: number
  /** One or more goals, lowest first. */
  goals: Goal[]
  /** `slim` is one line of text on a thin bar, for the top of a cart. */
  variant?: "default" | "slim"
  /** What drives along the road. */
  vehicle?: React.ReactNode
  /** Shown when the last goal is reached. */
  doneText?: string
  currency?: string
  locale?: string
}) {
  const calm = useReducedMotion()
  const end = goals[goals.length - 1]?.at ?? 1
  const share = Math.min(1, Math.max(0, value / end))
  const next = goals.find((goal) => value < goal.at)
  const reached = goals.filter((goal) => value >= goal.at).pop()
  const missing = next ? next.at - value : 0
  const format = { style: "currency", currency } as const
  const short = new Intl.NumberFormat(locale, { ...format, trailingZeroDisplay: "stripIfInteger" })
  const spring = calm ? { duration: 0 } : { type: "spring" as const, stiffness: 90, damping: 18 }

  const text = (
    <p data-slot="delivery-goal-text" className="relative flex min-h-5 flex-wrap items-baseline gap-x-1 text-sm">
      <span className="sr-only" aria-live="polite">
        {next ? `${short.format(missing)} to go until ${next.name}` : doneText}
      </span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={next?.name ?? "done"}
          aria-hidden
          initial={calm ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={calm ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="inline-flex flex-wrap items-baseline gap-x-1"
        >
          {next ? (
            <>
              <NumberTicker value={missing} format={format} locale={locale} className="font-semibold" />
              <span className="text-muted-foreground">to go until</span>
              <span className="font-medium">{next.name.toLowerCase()}</span>
            </>
          ) : (
            <span className="font-medium">{doneText}</span>
          )}
        </motion.span>
      </AnimatePresence>
    </p>
  )

  if (variant === "slim")
    return (
      <div
        data-slot="delivery-goal"
        data-variant="slim"
        className={cn("relative flex w-full items-center gap-2 overflow-hidden border-b bg-muted/50 px-3 py-2", className)}
        {...props}
      >
        <span aria-hidden className={cn("shrink-0 text-muted-foreground transition-colors [&_svg]:size-4", !next && "text-success")}>
          {next ? vehicle : <CheckIcon />}
        </span>
        {text}
        <motion.span
          aria-hidden
          className={cn("absolute inset-x-0 bottom-0 h-0.5 origin-left transition-colors", next ? "bg-foreground" : "bg-success")}
          initial={false}
          animate={{ scaleX: share }}
          transition={spring}
        />
      </div>
    )

  return (
    <div data-slot="delivery-goal" className={cn("w-full", className)} {...props}>
      {text}
      <div className="relative mt-3 h-8">
        {/* The road ahead is dashed, the road behind is solid. */}
        <span aria-hidden className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-foreground/20" />
        <motion.span
          aria-hidden
          className="absolute inset-x-0 top-1/2 h-0.5 origin-left bg-foreground"
          initial={false}
          animate={{ scaleX: share }}
          transition={spring}
        />
        {goals.map((goal) => {
          const done = value >= goal.at
          return (
            <span
              key={goal.name}
              data-slot="delivery-goal-mark"
              data-done={done || undefined}
              aria-hidden
              className={cn("absolute top-1/2 flex size-8 -translate-y-1/2 items-center justify-center border bg-background text-muted-foreground transition-colors duration-300 data-done:border-success data-done:bg-success data-done:text-background [&_svg]:size-4", goal.at === end ? "right-0" : "-translate-x-1/2")}
              style={goal.at === end ? undefined : { left: `${(goal.at / end) * 100}%` }}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={done ? "done" : "open"}
                  initial={calm ? false : { scale: 0.3, rotate: -40 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={calm ? undefined : { scale: 0.3, opacity: 0 }}
                  transition={{ type: "spring", duration: 0.45, bounce: 0.45 }}
                >
                  {done ? <CheckIcon strokeWidth={2.5} /> : (goal.icon ?? <HouseIcon />)}
                </motion.span>
              </AnimatePresence>
            </span>
          )
        })}
        {/* The track is as wide as the road, so moving it by its own width drives the van. */}
        <span aria-hidden className="pointer-events-none absolute inset-0 overflow-x-clip">
        <motion.span
          className="absolute inset-y-0 left-0 w-[calc(100%-2rem)]"
          initial={false}
          animate={{ x: `${share * 100}%`, opacity: next ? 1 : 0 }}
          transition={spring}
        >
          <span className="absolute top-1/2 left-0 flex h-6 w-9 -translate-y-1/2 items-center justify-center bg-primary text-primary-foreground shadow-raised [&_svg]:size-4">
            {vehicle}
          </span>
        </motion.span>
        </span>
      </div>
      <ol className="relative mt-2 h-9 text-xs">
        {goals.map((goal, i) => {
          const last = goal.at === end
          return (
            <li
              key={goal.name}
              className={cn("absolute flex flex-col leading-4", last ? "right-0 items-end text-right" : "-translate-x-1/2 items-center text-center")}
              style={last ? undefined : { left: `${(goal.at / end) * 100}%` }}
            >
              <span className={cn("whitespace-nowrap", value >= goal.at ? "font-medium text-foreground" : "text-muted-foreground")}>{goal.name}</span>
              <span className="text-muted-foreground tabular-nums">
                {short.format(goal.at)}
                <span className="sr-only">{value >= goal.at ? ", reached" : i >= 0 ? ", not reached yet" : ""}</span>
              </span>
            </li>
          )
        })}
      </ol>
      <span className="sr-only">{reached ? `Reached: ${reached.name}` : ""}</span>
    </div>
  )
}

export { DeliveryGoal }
