"use client"

import { motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { LONG } from "./data"

const tens = Array.from({ length: LONG / 10 + 1 }, (_, i) => i * 10)

/** A tape measure. The case slides along and leaves as much tape behind it as you have points. */
export function Tape({ points, planned }: { points: number; planned: number }) {
  const calm = useReducedMotion()
  const move = calm ? { duration: 0 } : { type: "spring" as const, stiffness: 90, damping: 17 }
  const end = Math.min(LONG, points + planned)
  const cut = (value: number) => `inset(0 ${100 - (value / LONG) * 100}% 0 0)`

  return (
    <div role="img" aria-label={`${points} points${planned ? `, ${end} after this purchase` : ""}, on a tape that ends at ${LONG}`} className="-ml-1 overflow-x-clip pr-14 pb-2 pl-1 sm:pr-20">
      <div className="relative h-16 sm:h-20">
      <span aria-hidden className="absolute inset-x-0 bottom-0 border-b border-dashed border-foreground/20" />
      <motion.div aria-hidden initial={false} animate={{ clipPath: cut(end) }} transition={move} className="absolute inset-0 top-3 bg-chart-2/35">
        <Marks className="text-foreground" />
      </motion.div>
      <motion.div aria-hidden initial={false} animate={{ clipPath: cut(points) }} transition={move} className="absolute inset-0 top-3 bg-chart-2">
        <Marks className="text-background" />
      </motion.div>
      <span aria-hidden className="absolute top-2 -bottom-1.5 -left-1 w-1.5 bg-foreground" />
      <motion.div aria-hidden initial={false} animate={{ x: `${(end / LONG) * 100}%` }} transition={move} className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 -bottom-1 left-0 grid w-14 place-items-center rounded-r-xl bg-foreground text-background shadow-floating sm:w-20">
          <span className="text-center leading-none">
            <span className="block text-lg font-semibold tabular-nums sm:text-2xl">{end}</span>
            <span className="text-[0.65rem] sm:text-xs">points</span>
          </span>
        </div>
      </motion.div>
      </div>
    </div>
  )
}

function Marks({ className }: { className: string }) {
  return (
    <div className={cn("absolute inset-0", className)}>
      {tens.map((ten) => (
        <span key={ten} className={cn("absolute top-0 w-px bg-current", ten % 100 === 0 ? "h-full" : ten % 50 === 0 ? "h-2/5" : "h-1/5 max-sm:hidden")} style={{ left: `${(ten / LONG) * 100}%` }} />
      ))}
      {tens.filter((ten) => ten % 100 === 0 && ten < LONG).map((ten) => (
        <span key={ten} className={cn("absolute bottom-1 pl-1 text-xs font-semibold tabular-nums sm:pl-1.5 sm:text-sm", ten % 200 !== 0 && "max-sm:hidden")} style={{ left: `${(ten / LONG) * 100}%` }}>
          {ten}
        </span>
      ))}
    </div>
  )
}
