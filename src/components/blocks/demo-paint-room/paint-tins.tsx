"use client"

import { AnimatePresence, motion } from "motion/react"

import { cn } from "@/lib/utils"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { write, type Tin } from "./data"

const sizes: Record<number, string> = { 5: "h-24 w-20", 2.5: "h-18 w-16", 1: "h-12 w-11" }

/** The tins to carry home. New ones drop onto the shelf. */
export function PaintTins({ tins, chip }: { tins: Tin[]; chip: string }) {
  const calm = useReducedMotion()
  const seen: Record<number, number> = {}
  const items = tins.map((tin) => {
    seen[tin.litres] = (seen[tin.litres] ?? 0) + 1
    return { ...tin, key: `${tin.litres}-${seen[tin.litres]}` }
  })

  return (
    <ul aria-label="Tins to buy" className="flex min-h-26 flex-wrap items-end gap-2 border-b-2 border-foreground">
      <AnimatePresence initial={false} mode="popLayout">
        {items.map((tin) => (
          <motion.li
            key={tin.key}
            layout={calm ? false : "position"}
            initial={{ opacity: 0, y: calm ? 0 : -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className={cn("relative flex flex-col border border-foreground/40 bg-secondary text-secondary-foreground", sizes[tin.litres])}
          >
            <span aria-hidden className="absolute -inset-x-0.5 -top-1 h-1.5 border border-foreground/40 bg-muted" />
            <span aria-hidden className={cn("mt-[22%] h-1/4 w-full transition-colors duration-250", chip)} />
            <span className="grid flex-1 place-items-center text-xs font-medium tabular-nums">{write(tin.litres)} L</span>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  )
}
