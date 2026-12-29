"use client"

import { motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

/** One word of the search, large. Pressing it strikes it out or puts it back. */
export function Word({ word, struck, without, onToggle }: { word: string; struck: boolean; without: number; onToggle: () => void }) {
  const calm = useReducedMotion()
  const helps = !struck && without > 0

  return (
    <li>
      <button
        type="button"
        aria-pressed={struck}
        aria-label={struck ? `Put ${word} back` : `Leave out ${word}`}
        onClick={onToggle}
        className="group block rounded-lg text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <span className={cn("relative block font-heading text-5xl leading-none font-semibold tracking-tight break-all transition-colors duration-200 sm:text-7xl lg:text-8xl", struck ? "text-muted-foreground/60" : "text-foreground")}>
          {word}
          <motion.span
            aria-hidden
            initial={false}
            animate={{ scaleX: struck ? 1 : 0 }}
            transition={calm ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 38 }}
            className="absolute -inset-x-1 top-[56%] h-[0.07em] origin-left bg-brand"
          />
        </span>
        <span className={cn("mt-3 flex items-center gap-2 text-sm tabular-nums sm:mt-4", helps ? "text-foreground" : "text-muted-foreground")}>
          <span aria-hidden className={cn("h-px w-5 transition-colors group-hover:bg-foreground", helps ? "bg-brand" : "bg-foreground/25")} />
          {struck ? "Put it back" : `${without} without it`}
        </span>
      </button>
    </li>
  )
}
