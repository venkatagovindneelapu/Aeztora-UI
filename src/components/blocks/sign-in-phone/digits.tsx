"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

/** Places for digits. Typed ones roll in, empty ones wait as a faint line. */
export function Digits({ groups, at, wrong, hint, className }: { groups: string[][]; at: number; wrong?: boolean; /** A number that shows faintly until people type. */ hint?: string; className?: string }) {
  const calm = useReducedMotion()
  const starts = groups.map((_, index) => groups.slice(0, index).reduce((sum, part) => sum + part.length, 0))

  return (
    <span aria-hidden className={cn("flex gap-[0.3em] font-heading leading-none font-semibold tracking-tight tabular-nums", wrong && "text-destructive", className)}>
      {groups.map((part, index) => (
        <span key={index} className="flex gap-[0.04em]">
          {part.map((digit, place) => {
            const here = starts[index] + place === at
            return (
              <span key={place} className="relative flex h-[1.1em] w-[0.62em] items-center justify-center overflow-hidden">
                <AnimatePresence initial={false}>
                  {digit ? (
                    <motion.span
                      key={digit}
                      initial={calm ? false : { y: "70%", opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={calm ? undefined : { y: "-50%", opacity: 0 }}
                      transition={{ type: "spring", stiffness: 520, damping: 34 }}
                      className="absolute"
                    >
                      {digit}
                    </motion.span>
                  ) : null}
                </AnimatePresence>
                {hint && !digit ? <span className="text-foreground/12">{hint[starts[index] + place]}</span> : null}
                <span className={cn("absolute inset-x-[0.06em] bottom-0 h-[0.035em] min-h-0.5 transition-colors", here ? "bg-brand" : digit ? "bg-transparent" : "bg-foreground/25")} />
              </span>
            )
          })}
        </span>
      ))}
    </span>
  )
}
