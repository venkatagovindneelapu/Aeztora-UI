"use client"

import * as React from "react"
import { motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { facePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import { lines, width, wobble } from "./data"

/** The sheet in the machine. The type always lands in the middle, so it is the paper that moves. */
export function PaperSheet({ typed, finished }: { typed: number; finished: boolean }) {
  const calm = useReducedMotion()
  const starts = lines.map((_, at) => lines.slice(0, at).reduce((sum, line) => sum + line.length + 1, 0))
  const row = starts.findLastIndex((start) => start <= typed)
  const column = typed - starts[row]
  const left = finished ? 0 : width / 2 - column

  return (
    <motion.div
      aria-hidden
      initial={false}
      animate={{ x: `${left}ch`, y: `${-(finished ? lines.length + 4.9 : row + 1)}lh` }}
      transition={calm ? { duration: 0 } : { type: "spring", stiffness: column < 2 || finished ? 90 : 900, damping: column < 2 || finished ? 18 : 50 }}
      className="absolute top-full left-1/2 -ml-[calc(22ch+1px)] w-[calc(44ch+2px)] bg-background px-[2ch] pt-[2.4lh] font-mono text-[0.8rem]/[1.5] text-foreground shadow-floating ring-1 ring-foreground/15 sm:text-base/7 dark:bg-foreground dark:text-background"
      style={{ marginTop: "-2.4lh" }}
    >
      {lines.map((line, at) => (
        <p key={at} className="h-[1lh] whitespace-pre">
          {[...line].map((letter, place) => {
            const index = starts[at] + place
            if (index >= typed) return null
            const { y, ink } = wobble(index)
            return (
              <span key={place} style={{ position: "relative", top: y, opacity: ink }}>
                {letter}
              </span>
            )
          })}
        </p>
      ))}
      <div className="h-[8lh] pt-[1lh]">
        <div className={cn("flex items-center gap-[2ch] transition-opacity duration-500 motion-reduce:transition-none", finished ? "opacity-100 delay-500" : "opacity-0")}>
          <img src={facePhoto("Dorothea")} alt="" className="size-[3.4lh] object-cover grayscale" />
          <span className="font-sans text-sm sm:text-base">
            <span className="block font-medium">Dorothea Winslow</span>
            <span className="block opacity-70">Ludlow, customer since 1998</span>
          </span>
        </div>
      </div>
    </motion.div>
  )
}
