"use client"

import { motion } from "motion/react"

import { cn } from "@/lib/utils"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { LONG, type Sentence } from "./check"

/** Every sentence as one line, as long as its number of words. Good text looks uneven and stays left of the mark. */
export function Rhythm({ sentences }: { sentences: Sentence[] }) {
  const calm = useReducedMotion()
  const most = Math.max(LONG * 1.5, ...sentences.map((sentence) => sentence.words))
  const shown = sentences.slice(0, 12)

  return (
    <div className="relative pt-6">
      <span aria-hidden style={{ left: `${(LONG / most) * 100}%` }} className="absolute top-0 bottom-0 border-l border-dashed border-foreground/40 pl-1.5 text-xs leading-4 text-muted-foreground">
        {LONG} words
      </span>
      <ul className="grid min-h-40 content-start gap-1.5">
        {shown.map((sentence, at) => (
          <li key={at} className="relative h-4">
            <span className="sr-only">{`Sentence ${at + 1}: ${sentence.words} words`}</span>
            <motion.span
              aria-hidden
              initial={false}
              animate={{ scaleX: sentence.words / most }}
              transition={calm ? { duration: 0 } : { type: "spring", stiffness: 200, damping: 26 }}
              className={cn("absolute inset-0 origin-left", sentence.long ? "bg-warning" : "bg-foreground/70")}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
