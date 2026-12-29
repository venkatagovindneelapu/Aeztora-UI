"use client"

import { motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { samplePhoto } from "@/lib/sample-photos"

import { cabins, old, sailings, type Trip } from "./data"

const teeth = Array.from({ length: 13 }, (_, i) => `${i % 2 ? 53 : 47}% ${((i / 12) * 100).toFixed(1)}%`)
const LEFT = `polygon(0 0, ${teeth.join(", ")}, 0 100%)`
const RIGHT = `polygon(100% 0, ${teeth.join(", ")}, 100% 100%)`

function Paper({ trip, total, title, fresh }: { trip: Trip; total: number; title: string; fresh: boolean }) {
  const now = [
    { name: "Leaves", text: `${sailings.find((item) => item.id === trip.sailing)!.day}, 21:30`, on: fresh && trip.sailing !== old.sailing },
    { name: "People", text: trip.people === 1 ? "1 person" : `${trip.people} people`, on: fresh && trip.people !== old.people },
    { name: "Sleeps in", text: cabins.find((item) => item.id === trip.cabin)!.name, on: fresh && trip.cabin !== old.cabin },
  ]
  return (
    <div className={`relative flex h-full flex-col border bg-card ${fresh ? "border-foreground/30" : ""}`}>
      {/* Sample photo. Put one of your own ship in its place. */}
      <img src={samplePhoto("ferry")} alt="" className="h-28 w-full object-cover object-[50%_35%] sm:h-36" />
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4 text-sm">
          <span className="text-muted-foreground">{title}</span>
          <span className="font-mono">NF 4471</span>
        </div>
        <p className="mt-5 font-heading text-3xl leading-none font-semibold tracking-[-0.03em] sm:text-4xl">
          Skerrow
          <span className="block text-muted-foreground">to Vesthavn</span>
        </p>
        <dl className="mt-7 grid grid-cols-[5.5rem_1fr] gap-y-2.5 border-t border-dashed border-foreground/30 pt-5">
          {now.map((row) => (
            <div key={row.name} className="contents">
              <dt className="text-sm leading-6 text-muted-foreground">{row.name}</dt>
              <dd>
                <span className={`transition-colors duration-300 ${row.on ? "bg-brand px-1.5 py-0.5 font-medium text-brand-foreground" : ""}`}>{row.text}</span>
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex items-end justify-between gap-4 border-t border-dashed border-foreground/30 pt-5">
          <svg viewBox="0 0 120 30" aria-hidden className="h-9 w-32 fill-foreground">
            {Array.from({ length: 34 }, (_, i) => (
              <rect key={i} x={i * 3.55} width={[1, 2.4, 1.5, 0.8][(i * 7 + (i % 5)) % 4]} height="30" />
            ))}
          </svg>
          <span className="font-heading text-3xl leading-none font-semibold tabular-nums">€{total}</span>
        </div>
      </div>
    </div>
  )
}

/** A ticket. Torn, it falls into two halves along a rough edge. */
export function Ticket({ torn = false, fresh = false, ...props }: { trip: Trip; total: number; title: string; fresh?: boolean; torn?: boolean }) {
  const calm = useReducedMotion()
  if (!torn) return <Paper {...props} fresh={fresh} />
  const fall = calm ? { duration: 0 } : { type: "spring" as const, stiffness: 70, damping: 13 }
  return (
    <div className="relative h-full">
      <motion.div initial={{ x: 0, y: 0, rotate: 0 }} animate={{ x: -10, y: 12, rotate: -4, opacity: 0.6 }} transition={fall} className="h-full" style={{ clipPath: LEFT }}>
        <Paper {...props} fresh={fresh} />
      </motion.div>
      <motion.div aria-hidden initial={{ x: 0, y: 0, rotate: 0 }} animate={{ x: 10, y: 24, rotate: 5, opacity: 0.6 }} transition={fall} className="absolute inset-0" style={{ clipPath: RIGHT }}>
        <Paper {...props} fresh={fresh} />
      </motion.div>
    </div>
  )
}
