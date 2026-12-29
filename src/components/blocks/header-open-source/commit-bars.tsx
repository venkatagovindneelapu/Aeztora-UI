"use client"

import * as React from "react"
import { motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { weeks } from "./data"

const most = Math.max(...weeks.map((item) => item.commits))
const total = weeks.reduce((sum, item) => sum + item.commits, 0)

/** One bar per week. Point at a bar and the words beside it tell its number. */
export function CommitBars() {
  const [pointed, setPointed] = React.useState<number | null>(null)
  const calm = useReducedMotion()
  const week = pointed === null ? null : weeks[pointed]

  return (
    <div className="flex items-center gap-3">
      <div
        role="img"
        aria-label={`${total} commits in twelve weeks`}
        onPointerLeave={() => setPointed(null)}
        className="flex h-6 items-end"
      >
        {weeks.map((item, index) => (
          <span key={item.week} onPointerEnter={() => setPointed(index)} className="group/bar flex h-full items-end px-px">
            <motion.span
              initial={calm ? false : { scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 24, delay: index * 0.03 }}
              style={{ height: `${(item.commits / most) * 100}%` }}
              className="block w-1.5 origin-bottom bg-foreground/35 transition-colors group-last/bar:bg-brand group-hover/bar:bg-foreground"
            />
          </span>
        ))}
      </div>
      <span aria-hidden className="w-[24ch] whitespace-nowrap text-muted-foreground tabular-nums">
        {week ? `${week.commits} in the week of ${week.week}` : `${total} commits in 12 weeks`}
      </span>
    </div>
  )
}
