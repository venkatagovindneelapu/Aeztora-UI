"use client"

import { motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { CUT, stations } from "./data"

const left = { cut: "M0 40 H700 C752 40 766 70 768 128", whole: "M0 40 H700 C730 40 762 40 792 40" }
const right = { cut: "M1200 40 H886 C834 40 820 62 818 104", whole: "M1200 40 H884 C854 40 822 40 792 40" }

/** The way of the message. Both ends hang down at the cut and join again once it gets through. */
export function CutLine({ whole, trying }: { whole: boolean; trying: boolean }) {
  const calm = useReducedMotion()
  const spring = calm ? { duration: 0 } : ({ type: "spring", stiffness: 160, damping: 13 } as const)
  const look = whole ? "whole" : "cut"

  return (
    <div className="relative h-36" role="img" aria-label={whole ? "The line from you to the workshop is whole again." : "The line from you to the workshop is cut between the post room and the workshop."}>
      <svg aria-hidden viewBox="0 0 1200 144" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" fill="none" strokeWidth="3">
        <motion.path initial={false} animate={{ d: left[look] }} transition={spring} vectorEffect="non-scaling-stroke" className="stroke-foreground" />
        <motion.path initial={false} animate={{ d: right[look] }} transition={spring} vectorEffect="non-scaling-stroke" className={cn("transition-colors duration-300", whole ? "stroke-foreground" : "stroke-foreground/30")} />
      </svg>
      {stations.map((station, index) => {
        const reached = whole || station.at < CUT
        return (
          <span key={station.name} aria-hidden className="absolute top-10 -translate-x-1/2" style={{ left: `${station.at * 100}%` }}>
            <span className={cn("block size-4 -translate-y-1/2 rounded-full border-3 bg-background transition-colors duration-300", reached ? "border-foreground" : "border-muted-foreground/60")} />
            <span className={cn("absolute top-5 text-xs whitespace-nowrap sm:text-sm", index === 0 ? "left-0" : index === stations.length - 1 ? "right-0" : "left-1/2 -translate-x-1/2", reached ? "font-medium" : "text-muted-foreground")}>{station.name}</span>
          </span>
        )
      })}
      {trying && !calm ? (
        <motion.div aria-hidden className="absolute inset-x-0 top-10" initial={{ x: "5%" }} animate={{ x: `${CUT * 100 - 3}%` }} transition={{ duration: 1.1, ease: [0.5, 0, 0.7, 1] }}>
          <motion.span className="block" animate={{ y: [0, 0, 60], opacity: [1, 1, 0] }} transition={{ duration: 1.3, times: [0, 0.82, 1] }}>
            <span className="block size-3 -translate-1/2 rounded-full bg-brand ring-4 ring-background" />
          </motion.span>
        </motion.div>
      ) : null}
    </div>
  )
}
