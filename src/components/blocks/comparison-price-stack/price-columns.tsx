"use client"

import * as React from "react"
import { motion, useInView } from "motion/react"

import { cn } from "@/lib/utils"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { euro, parts, total } from "./data"

const shades = [
  "bg-foreground/30",
  "bg-foreground/12",
  "bg-foreground/22",
  "bg-foreground/8",
  "bg-foreground/18",
  "bg-foreground/10",
  "bg-foreground/25",
]

type Side = "ours" | "theirs"
type Slab = { id: string; name: string; amount: number; from: number; size: number }

/** Where each part starts and how high it is, as shares of the tallest column. */
function stack(side: Side, share: boolean): Slab[] {
  const full = share ? total(side) : total("ours")
  return parts.map((part, at) => ({
    id: part.id,
    name: part.name,
    amount: part[side],
    from: parts.slice(0, at).reduce((sum, item) => sum + item[side], 0) / full,
    size: part[side] / full,
  }))
}

export function PriceColumns({ picked, share, onPick }: { picked: string; share: boolean; onPick: (id: string) => void }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { once: true, amount: 0.35 })
  const calm = useReducedMotion()
  const full = seen || calm
  const ours = stack("ours", share)
  const theirs = stack("theirs", share)
  const at = parts.findIndex((part) => part.id === picked)
  const y = (value: number) => 100 - value * 100
  const spring = calm ? { duration: 0 } : { type: "spring" as const, stiffness: 120, damping: 22 }

  const column = (slabs: Slab[], side: Side) => (
    <div className="relative h-full overflow-hidden">
      {slabs.map((slab, index) => {
        const move = { ...spring, delay: calm || !full ? 0 : index * 0.04 }
        const on = slab.id === picked
        return (
          <React.Fragment key={slab.id}>
            <motion.div
              initial={false}
              animate={{ scaleY: full ? slab.size : 0, y: `${full ? -slab.from * 100 : 0}%` }}
              transition={move}
              onPointerEnter={() => onPick(slab.id)}
              onPointerDown={() => onPick(slab.id)}
              className={cn(
                "absolute inset-0 origin-bottom cursor-pointer transition-colors duration-200",
                on ? "bg-brand" : shades[index]
              )}
            />
            <motion.div
              initial={false}
              animate={{ y: `${full ? -(slab.from + slab.size) * 100 : 0}%`, opacity: full && slab.size > 0.055 ? 1 : 0 }}
              transition={move}
              className={cn(
                "pointer-events-none absolute inset-0 top-full bottom-auto flex h-full items-start justify-between gap-2 px-2.5 py-1.5 text-xs sm:px-3 sm:text-sm",
                on ? "font-medium text-brand-foreground" : "text-foreground/80"
              )}
            >
              <span className="truncate max-sm:hidden">{slab.name}</span>
              <span className="tabular-nums">{euro(slab.amount)}</span>
            </motion.div>
          </React.Fragment>
        )
      })}
      <span className="sr-only">{side === "ours" ? "Our bag" : "Supermarket bag"}</span>
    </div>
  )

  const band = `M0 ${y(ours[at].from + ours[at].size)}L100 ${y(theirs[at].from + theirs[at].size)}L100 ${y(theirs[at].from)}L0 ${y(ours[at].from)}Z`

  return (
    <div>
      <div ref={ref} aria-hidden className="grid h-112 grid-cols-[1fr_3.5rem_1fr] border-b-2 border-foreground sm:h-136 sm:grid-cols-[1fr_7rem_1fr]">
        {column(ours, "ours")}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="size-full">
          <motion.path
            initial={false}
            animate={{ d: band, opacity: full ? 1 : 0 }}
            transition={spring}
            className="fill-brand/20"
          />
        </svg>
        {column(theirs, "theirs")}
      </div>
      <dl className="mt-4 grid grid-cols-[1fr_3.5rem_1fr] sm:grid-cols-[1fr_7rem_1fr]">
        <div>
          <dt className="text-sm text-muted-foreground">Hollow Hill, 250 g</dt>
          <dd className="mt-0.5 text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">{euro(total("ours"))}</dd>
        </div>
        <div className="col-start-3">
          <dt className="text-sm text-muted-foreground">Supermarket, 250 g</dt>
          <dd className="mt-0.5 text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">{euro(total("theirs"))}</dd>
        </div>
      </dl>
    </div>
  )
}
