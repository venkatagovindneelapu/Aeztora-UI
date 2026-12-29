"use client"

import { motion } from "motion/react"

import { cn } from "@/lib/utils"

type ShapeProps = { /** Whether the shape has come into view. */ seen: boolean; /** Lays last year over it. */ last: boolean; calm: boolean }

const outline = "border-2 border-dashed border-brand transition-opacity duration-250 motion-reduce:transition-none"
const spring = { type: "spring", stiffness: 90, damping: 18 } as const

/** 100 tools as 100 squares. */
export function Squares({ seen, last, calm, now, before }: ShapeProps & { now: number; before: number }) {
  return (
    <div className="relative grid grid-cols-20 gap-[3px] sm:gap-1">
      {Array.from({ length: 100 }, (_, at) => (
        <motion.span
          key={at}
          initial={false}
          animate={{ scale: seen || calm ? 1 : 0.2, opacity: seen || calm ? 1 : 0.2 }}
          transition={calm ? { duration: 0 } : { duration: 0.3, delay: at * 0.007 }}
          className={cn("relative aspect-square", at < now ? "bg-foreground" : "bg-foreground/12")}
        >
          <span className={cn("absolute inset-0 bg-brand transition-opacity duration-250 motion-reduce:transition-none", last && at >= before && at < now ? "opacity-100" : "opacity-0")} />
        </motion.span>
      ))}
    </div>
  )
}

/** Two amounts as two circles. The surface is true, not the width. */
export function Circles({ seen, last, calm, now, before }: ShapeProps & { now: number; before: number }) {
  const small = Math.sqrt(before / now) * 100
  return (
    <div className="relative mx-auto aspect-square w-full max-w-72">
      <motion.span
        initial={false}
        animate={{ scale: seen || calm ? 1 : small / 100 }}
        transition={calm ? { duration: 0 } : spring}
        className="absolute inset-0 origin-bottom rounded-full bg-foreground"
      />
      <span
        style={{ width: `${small}%` }}
        className={cn("absolute bottom-0 left-1/2 grid aspect-square -translate-x-1/2 place-items-center rounded-full bg-background/10 text-sm font-medium text-background", outline, !last && "opacity-0")}
      >
        {before} in 2024
      </span>
    </div>
  )
}

/** A stair: every step is a quarter. */
export function Stair({ seen, last, calm, now, before, labels }: ShapeProps & { now: number[]; before: number[]; labels: string[] }) {
  const top = Math.max(...now)
  return (
    <div className="flex h-56 items-end sm:h-64">
      {now.map((value, at) => (
        <div key={labels[at]} className="relative flex h-full flex-1 items-end overflow-hidden">
          <motion.div
            initial={false}
            animate={{ y: seen || calm ? "0%" : "60%" }}
            transition={calm ? { duration: 0 } : { ...spring, delay: at * 0.08 }}
            style={{ height: `${(value / top) * 100}%` }}
            className="w-full bg-foreground p-2.5 text-background sm:p-3"
          >
            <p className="text-sm font-medium tabular-nums sm:text-base">{value.toLocaleString("en-US")}</p>
            <p className="text-xs opacity-70">{labels[at]}</p>
          </motion.div>
          <span
            aria-hidden
            style={{ height: `${(before[at] / top) * 100}%` }}
            className={cn("absolute inset-x-0 bottom-0 border-x-0 border-b-0", outline, !last && "opacity-0")}
          />
        </div>
      ))}
    </div>
  )
}

/** The year as a dial with 365 as the full turn. */
export function Dial({ seen, last, calm, now, before }: ShapeProps & { now: number; before: number }) {
  const ring = { cx: 100, cy: 100, r: 78, pathLength: 365 }
  return (
    <svg viewBox="0 0 200 200" aria-hidden className="mx-auto block w-full max-w-72 -rotate-90 fill-none">
      <circle {...ring} className="stroke-foreground/12 stroke-[36]" />
      <motion.circle
        {...ring}
        initial={false}
        animate={{ strokeDashoffset: seen || calm ? 0 : now * 0.6 }}
        transition={calm ? { duration: 0 } : { duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        strokeDasharray={`${now} 365`}
        className="stroke-foreground stroke-[36]"
      />
      <circle
        {...ring}
        strokeDasharray={`${before} 365`}
        className={cn("stroke-brand stroke-[6] transition-opacity duration-250 motion-reduce:transition-none", !last && "opacity-0")}
      />
      {Array.from({ length: 12 }, (_, at) => (
        <path key={at} d="M100 0v9" transform={`rotate(${at * 30} 100 100)`} className="stroke-foreground/50" />
      ))}
    </svg>
  )
}
