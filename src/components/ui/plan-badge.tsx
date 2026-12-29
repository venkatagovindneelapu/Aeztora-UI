"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

const planBadgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center font-medium whitespace-nowrap tabular-nums",
  {
    variants: {
      variant: {
        outline: "bg-card text-foreground shadow-control ring-1 ring-foreground/15",
        soft: "bg-muted text-foreground ring-1 ring-foreground/5",
        ink: "bg-primary text-primary-foreground",
      },
      size: {
        sm: "h-5 gap-1.5 rounded-sm px-1.5 text-[0.6875rem]",
        default: "h-6 gap-1.5 rounded-md px-2 text-xs",
        lg: "h-8 gap-2 rounded-lg px-2.5 text-sm",
      },
    },
    defaultVariants: { variant: "outline", size: "default" },
  }
)

/** Rising bars, one per level. They fill from the left when someone moves up. */
function PlanBadgeBars({
  level,
  levels = 4,
  className,
  ...props
}: React.ComponentProps<"span"> & {
  /** How many bars are filled. */
  level: number
  /** How many plans there are. */
  levels?: number
}) {
  const reduceMotion = useReducedMotion()

  return (
    <span
      aria-hidden
      data-slot="plan-badge-bars"
      className={cn("flex h-[0.9em] items-end gap-[0.14em]", className)}
      {...props}
    >
      {Array.from({ length: levels }, (_, index) => (
        <span
          key={index}
          style={{ height: `${((index + 1) / levels) * 100}%` }}
          className="relative w-[0.2em] bg-current/25"
        >
          <motion.span
            className="absolute inset-0 origin-bottom bg-current"
            initial={false}
            animate={{ scaleY: index < level ? 1 : 0 }}
            transition={reduceMotion ? { duration: 0 } : { type: "spring", duration: 0.45, bounce: 0.2, delay: index * 0.06 }}
          />
        </span>
      ))}
    </span>
  )
}

/** A ring that empties as a trial runs out. */
function PlanBadgeRing({
  share,
  className,
  ...props
}: React.ComponentProps<"svg"> & {
  /** What is left, from 0 to 1. */
  share: number
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      data-slot="plan-badge-ring"
      className={cn("size-[1.1em] -rotate-90", className)}
      {...props}
    >
      <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="3" className="opacity-25" />
      <circle
        cx="8"
        cy="8"
        r="6"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        pathLength={1}
        strokeDasharray={`${Math.min(1, Math.max(0, share))} 1`}
        className="transition-[stroke-dasharray] duration-500 ease-out motion-reduce:transition-none"
      />
    </svg>
  )
}

/** The plan someone is on. Give it a level, or the days of a trial. */
function PlanBadge({
  level,
  levels = 4,
  daysLeft,
  trialDays = 14,
  warnAt = 3,
  variant,
  size,
  className,
  children,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof planBadgeVariants> & {
    /** Place of the plan from low to high, starting at 1. Draws the bars. */
    level?: number
    /** How many plans there are. */
    levels?: number
    /** Days that are left of a trial. Draws the ring and writes the days. */
    daysLeft?: number
    /** Length of the trial. */
    trialDays?: number
    /** The ring turns to a warning at this many days. */
    warnAt?: number
  }) {
  const trial = daysLeft !== undefined
  const over = trial && daysLeft <= 0
  const tone = over ? "text-destructive" : trial && daysLeft <= warnAt ? "text-warning" : "text-brand"

  return (
    <span data-slot="plan-badge" className={cn(planBadgeVariants({ variant, size }), className)} {...props}>
      {trial ? (
        <PlanBadgeRing share={daysLeft / trialDays} className={variant === "ink" ? undefined : tone} />
      ) : level !== undefined ? (
        <PlanBadgeBars level={level} levels={levels} />
      ) : null}
      <span>{children}</span>
      {level !== undefined && !trial ? <span className="sr-only">plan, level {level} of {levels}</span> : null}
      {trial ? (
        <span className={cn("border-l border-current/20 pl-[0.5em]", variant === "ink" ? "opacity-80" : over || daysLeft <= warnAt ? tone : "text-muted-foreground")}>
          {over ? "Trial over" : daysLeft === 1 ? "1 day left" : `${daysLeft} days left`}
        </span>
      ) : null}
    </span>
  )
}

export { PlanBadge, PlanBadgeBars, PlanBadgeRing, planBadgeVariants }
