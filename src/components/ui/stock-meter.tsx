"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { cva, type VariantProps } from "class-variance-authority"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

type StockLevel = "plenty" | "low" | "last" | "none"

const stockMeterVariants = cva("group/stock min-w-0", {
  variants: {
    variant: {
      default: "flex w-full flex-col gap-2.5",
      inline: "inline-flex items-center gap-2.5",
    },
  },
  defaultVariants: { variant: "default" },
})

const words: Record<StockLevel, (left: number) => string> = {
  plenty: () => "In stock",
  low: (left) => `Only ${left} left`,
  last: () => "Last one",
  none: () => "Sold out",
}

const tone: Record<StockLevel, string> = {
  plenty: "text-success",
  low: "text-warning",
  last: "text-warning",
  none: "text-muted-foreground",
}

/** One mark per thing on the shelf. A mark drops off when one is sold. */
function StockMeter({
  left,
  total,
  low = 5,
  label,
  note,
  marks = 40,
  variant = "default",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> &
  VariantProps<typeof stockMeterVariants> & {
    /** How many are left. */
    left: number
    /** How many there were to begin with. */
    total: number
    /** From this number down it says "Only 4 left". */
    low?: number
    /** Your own words for the state. */
    label?: React.ReactNode
    /** A quiet line on the right, such as "of 24 from this batch" or a restock date. */
    note?: React.ReactNode
    /** Most marks to draw. With more stock than this, one mark stands for several. */
    marks?: number
  }) {
  const calm = useReducedMotion()
  const level: StockLevel =
    left <= 0 ? "none" : left === 1 ? "last" : left <= low ? "low" : "plenty"
  const inline = variant === "inline"
  const each = Math.max(1, Math.ceil(total / (inline ? Math.min(marks, 10) : marks)))
  const count = Math.ceil(total / each)
  const full = Math.ceil(left / each)
  const text = label ?? words[level](left)

  const state = (
    <span
      data-slot="stock-meter-label"
      aria-live="polite"
      className={cn("relative inline-flex items-center gap-2 font-medium", tone[level], inline && "text-xs")}
    >
      <span aria-hidden className="relative flex size-2 shrink-0 items-center justify-center">
        {level === "low" || level === "last" ? (
          <span className="absolute size-2 rounded-full bg-current opacity-40 motion-safe:animate-ping motion-safe:[animation-duration:2.4s] motion-safe:[animation-iteration-count:3]" />
        ) : null}
        <span className={cn("size-2 rounded-full", level === "none" ? "border border-current" : "bg-current")} />
      </span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={typeof text === "string" ? text : level}
          initial={calm ? false : { y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={calm ? undefined : { y: -8, opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="whitespace-nowrap"
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  )

  const row = (
    <span
      data-slot="stock-meter-marks"
      role="img"
      aria-label={`${Math.max(0, left)} of ${total} left`}
      className={cn("flex", inline ? "h-3 w-14 shrink-0 gap-px" : "h-7 w-full gap-[3px]")}
    >
      {Array.from({ length: count }, (_, i) => {
        const here = i < full
        return (
          <span key={i} className="relative min-w-0 flex-1 bg-foreground/8 dark:bg-foreground/10">
            <motion.span
              initial={false}
              animate={
                here
                  ? { opacity: 1, y: 0, rotate: 0 }
                  : { opacity: 0, y: calm || inline ? 0 : 18, rotate: calm || inline ? 0 : 14 }
              }
              transition={
                here
                  ? { type: "spring", duration: 0.45, bounce: 0.25, delay: calm ? 0 : Math.min(i * 0.012, 0.4) }
                  : { duration: calm ? 0 : 0.35, ease: "easeIn" }
              }
              className={cn("absolute inset-0", level === "plenty" ? "bg-foreground" : "bg-warning")}
            />
          </span>
        )
      })}
    </span>
  )

  return (
    <div
      data-slot="stock-meter"
      data-level={level}
      className={cn(stockMeterVariants({ variant }), className)}
      {...props}
    >
      {inline ? (
        <>
          {row}
          {state}
          {note ? <span className="text-xs text-muted-foreground">{note}</span> : null}
        </>
      ) : (
        <>
          <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 text-sm">
            {state}
            {note ? <span className="text-muted-foreground tabular-nums">{note}</span> : null}
          </span>
          {row}
          {each > 1 ? (
            <span className="text-xs text-muted-foreground">One mark is {each} pieces</span>
          ) : null}
        </>
      )}
    </div>
  )
}

export { StockMeter }
