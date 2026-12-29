"use client"

import { motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { LONGEST, papers, TALK } from "./papers"

/** A ruler with one mark a minute. What you have at hand folds away and the rest moves up. */
export function Ruler({ have }: { have: string[] }) {
  const calm = useReducedMotion()
  const move = calm ? { duration: 0 } : ({ type: "spring", stiffness: 200, damping: 26 } as const)
  const parts = [{ id: "talk", short: "Questions", minutes: TALK }, ...papers].map((part) => ({ ...part, long: have.includes(part.id) ? 0 : part.minutes }))
  const placed = parts.map((part, index) => ({ ...part, from: parts.slice(0, index).reduce((sum, entry) => sum + entry.long, 0) }))

  return (
    <div aria-hidden>
      <div className="relative h-14 overflow-hidden bg-muted sm:h-20 dark:bg-card">
        {placed.map((part, index) => (
          <motion.div
            key={part.id}
            className="absolute inset-0 origin-left"
            initial={false}
            animate={{ x: `${(part.from / LONGEST) * 100}%`, scaleX: part.long / LONGEST }}
            transition={move}
          >
            <div className={cn("size-full", index === 0 ? "bg-brand" : ["bg-foreground/80", "bg-foreground/65", "bg-foreground/50", "bg-foreground/35"][index - 1])} />
          </motion.div>
        ))}
        {placed.map((part, index) => (
          <motion.div
            key={part.id}
            className="absolute inset-0"
            initial={false}
            animate={{ x: `${(part.from / LONGEST) * 100}%`, opacity: part.long ? 1 : 0 }}
            transition={move}
          >
            <span className={cn("absolute top-2 left-2 text-xs font-medium sm:top-3 sm:left-3 sm:text-sm", index === 0 ? "text-brand-foreground" : index < 4 ? "text-background" : "text-foreground")}>{part.short}</span>
          </motion.div>
        ))}
      </div>
      <div className="flex border-l border-foreground/40">
        {Array.from({ length: LONGEST }, (_, index) => (
          <span key={index} className={cn("relative flex-1 border-r border-foreground/40", (index + 1) % 5 === 0 ? "h-4" : "h-2")}>
            {(index + 1) % 5 === 0 ? <span className="absolute top-5 right-0 translate-x-1/2 text-xs text-muted-foreground tabular-nums">{index + 1}</span> : null}
          </span>
        ))}
      </div>
    </div>
  )
}
