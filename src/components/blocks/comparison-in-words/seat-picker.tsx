"use client"

import { AnimatePresence, motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { seats, type Seat } from "./data"

/** One side of the comparison: a tall photo and the four small ones to change it. */
export function SeatPicker({ side, seat, onPick }: { side: "left" | "right"; seat: Seat; onPick: (seat: Seat) => void }) {
  const calm = useReducedMotion()
  const from = side === "left" ? "-100%" : "100%"
  return (
    <div className="flex min-w-0 flex-col">
      <div className="relative aspect-[3/4] overflow-hidden bg-muted lg:aspect-auto lg:h-136">
        <AnimatePresence initial={false}>
          <motion.img
            key={seat.id}
            src={seat.photo}
            alt={seat.alt}
            className="absolute inset-0 size-full object-cover"
            initial={calm ? { opacity: 0 } : { x: from }}
            animate={calm ? { opacity: 1 } : { x: 0 }}
            exit={calm ? { opacity: 0 } : { x: 0, opacity: 0.6 }}
            transition={{ duration: calm ? 0 : 0.5, ease: [0.3, 0, 0.1, 1] }}
          />
        </AnimatePresence>
      </div>
      <h3 className={cn("mt-4 text-3xl font-semibold tracking-tight sm:text-4xl", side === "right" && "text-right")}>
        {seat.name}
        <span className="block text-sm font-normal tracking-normal text-muted-foreground">{seat.kind}</span>
      </h3>
      <div
        role="group"
        aria-label={side === "left" ? "Seat on the left" : "Seat on the right"}
        className={cn("mt-4 grid grid-cols-4 gap-1.5 sm:max-w-60", side === "right" && "sm:ml-auto sm:w-60")}
      >
        {seats.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === seat.id}
            aria-label={`${item.name}, ${item.kind.toLowerCase()}`}
            onClick={() => onPick(item)}
            className={cn(
              "aspect-square overflow-hidden outline-offset-2 transition-opacity focus-visible:ring-3 focus-visible:ring-ring/60",
              item.id === seat.id ? "outline-2 outline-foreground" : "opacity-55 hover:opacity-100"
            )}
          >
            <img src={item.photo} alt="" className="size-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}
