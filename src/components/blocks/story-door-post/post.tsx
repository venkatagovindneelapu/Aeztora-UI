"use client"

import * as React from "react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

import { marks, TOP } from "./data"

/** The grain of the wood: long lines that swing around two knots. */
const grain = Array.from({ length: 9 }, (_, index) => {
  const x = 10 + index * 10
  const push = (index - 4) * 3
  return `M${x} 0C${x + 2} 140 ${x - 3} 180 ${x + push} 235S${x + 3} 330 ${x} 420S${x - push * 0.6} 560 ${x + 1} 600`
}).join("")

export function Post({ from, to, onMark, calm }: { from: number; to: number; onMark: (index: number) => void; calm: boolean }) {
  const [low, high] = [marks[from].people, marks[to].people].sort((a, b) => a - b)
  const refs = React.useRef<(HTMLButtonElement | null)[]>([])
  const at = (people: number) => (people / TOP) * 100
  return (
    <div role="group" aria-label="Pencil marks on the door frame" className="relative h-[38rem] w-full max-w-md pl-14">
      {/* The frame itself. */}
      <div aria-hidden className="absolute inset-y-0 left-14 w-28 border-x-2 border-t-2 border-foreground/25 bg-[color-mix(in_oklab,var(--chart-2)_16%,var(--card))] shadow-raised">
        <svg viewBox="0 0 100 600" preserveAspectRatio="none" className="size-full">
          <path d={grain} vectorEffect="non-scaling-stroke" className="fill-none stroke-foreground/12" />
          <ellipse cx={50} cy={235} rx={9} ry={14} className="fill-foreground/10 stroke-foreground/15" />
        </svg>
      </div>
      {/* The tape between the two years. */}
      <motion.div
        aria-hidden
        initial={false}
        animate={{ y: `${-at(low)}%` }}
        transition={calm ? { duration: 0 } : { type: "spring", duration: 0.6, bounce: 0.1 }}
        className="pointer-events-none absolute inset-y-0 left-7 w-4"
      >
        <motion.span
          initial={false}
          animate={{ scaleY: at(high - low) / 100 }}
          transition={calm ? { duration: 0 } : { type: "spring", duration: 0.6, bounce: 0.1 }}
          className="absolute inset-0 origin-bottom bg-brand"
        />
      </motion.div>
      {marks.map((mark, index) => {
        const on = index === from || index === to
        const tilt = [-1.2, 0.8, -0.5, 1.1, -0.9, 0.6, -1, 0.7][index]
        return (
          <button
            key={mark.year}
            ref={(node) => {
              refs.current[index] = node
            }}
            type="button"
            aria-pressed={on}
            aria-label={`${mark.year}: ${mark.people} people. ${mark.note}`}
            onClick={() => onMark(index)}
            onKeyDown={(event) => {
              const step = event.key === "ArrowUp" ? 1 : event.key === "ArrowDown" ? -1 : 0
              if (!step) return
              event.preventDefault()
              refs.current[Math.min(marks.length - 1, Math.max(0, index + step))]?.focus()
            }}
            style={{ bottom: `calc(${at(mark.people)}% - 1rem)` }}
            className="group absolute right-0 left-14 flex h-8 items-center text-left outline-none focus-visible:z-1 focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <span aria-hidden style={{ rotate: `${tilt}deg` }} className={cn("h-0.5 w-24 rounded-full transition-colors", on ? "h-[3px] bg-brand" : "bg-foreground/60 group-hover:bg-foreground")} />
            <span aria-hidden style={{ rotate: `${tilt * 1.6}deg` }} className={cn("absolute left-2 -translate-y-2.5 text-xs font-medium italic", on ? "text-foreground" : "text-foreground/75")}>
              {mark.year}
            </span>
            <span className={cn("ml-9 text-sm whitespace-nowrap max-sm:ml-7", on ? "font-medium" : "text-muted-foreground group-hover:text-foreground")}>{mark.note}</span>
          </button>
        )
      })}
    </div>
  )
}
