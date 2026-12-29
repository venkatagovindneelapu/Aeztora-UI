"use client"

import { motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"

const round = (value: number) => Math.round(value * 100) / 100

/** A ring like the ones on old bank notes: one line that swings in and out while it goes around. */
function rosette(petals: number, inner: number, outer: number) {
  const steps = petals * 20
  const points = Array.from({ length: steps }, (_, at) => {
    const angle = (at / steps) * Math.PI * 2
    const radius = inner + ((outer - inner) * (1 + Math.cos(angle * petals))) / 2
    return `${round(100 + radius * Math.sin(angle))} ${round(100 - radius * Math.cos(angle))}`
  })
  return `M${points.join("L")}Z`
}

/** The seal turns into its new engraving for every certificate. */
export function Seal({ petals, turns, children }: { petals: number; turns: number; children: React.ReactNode }) {
  const calm = useReducedMotion()
  // Every ring is the same line drawn a few times, each a little further around. The crossings make the engraving.
  const rings = [
    { d: rosette(petals, 80, 98), lines: 3, part: petals, tone: "stroke-foreground/75", spin: 24 },
    { d: rosette(petals * 2, 66, 82), lines: turns + 1, part: petals * 2, tone: "stroke-brand", spin: -30 },
    { d: rosette(petals, 45, 69), lines: 6, part: petals, tone: "stroke-foreground/50", spin: 18 },
  ]

  return (
    <div className="relative aspect-square w-full">
      <svg viewBox="0 0 200 200" aria-hidden className="size-full fill-none stroke-[0.4]">
        {rings.map((ring, at) => (
          <motion.g
            key={`${petals}-${at}`}
            initial={calm ? false : { opacity: 0, rotate: ring.spin }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ duration: calm ? 0 : 0.9, delay: calm ? 0 : at * 0.06, ease: [0.2, 0.8, 0.2, 1] }}
            className={ring.tone}
          >
            {/* A box as large as the drawing, so the ring turns around its middle. */}
            <rect width="200" height="200" className="stroke-none" />
            {Array.from({ length: ring.lines }, (_, line) => (
              <path key={line} d={ring.d} transform={`rotate(${round((360 / ring.part / ring.lines) * line)} 100 100)`} />
            ))}
          </motion.g>
        ))}
      </svg>
      <div className="absolute inset-[30%] grid place-items-center text-center">{children}</div>
    </div>
  )
}
