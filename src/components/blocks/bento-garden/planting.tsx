"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import type { Plant } from "./data"

/** One plant, seen from above. */
export function PlantTop({ plant, className }: { plant: Plant; className?: string }) {
  return (
    <svg viewBox="-24 -24 48 48" aria-hidden className={className}>
      <PlantShape plant={plant} />
    </svg>
  )
}

function PlantShape({ plant }: { plant: Plant }) {
  return (
    <>
      {Array.from({ length: plant.leaves }, (_, i) => (
        <ellipse key={i} cx="0" cy={-plant.long / 2 - 1} rx={plant.wide / 2} ry={plant.long / 2} transform={`rotate(${((i * 360) / plant.leaves + (i % 2) * 7).toFixed(1)})`} className={plant.tint} />
      ))}
      <circle r={Math.max(1.8, plant.wide * 0.36)} className={plant.heart} />
    </>
  )
}

/** A whole bed. The rows are staggered, as you would plant them. */
export function Planting({ plant, className }: { plant: Plant; className?: string }) {
  const id = React.useId()
  const { apart } = plant
  return (
    <svg aria-hidden className={cn("absolute inset-0 size-full", className)}>
      <defs>
        <pattern id={id} width={apart} height={apart * 1.72} patternUnits="userSpaceOnUse">
          <g transform={`translate(${apart / 2} ${apart * 0.43})`}><PlantShape plant={plant} /></g>
          <g transform={`translate(0 ${apart * 1.29})`}><PlantShape plant={plant} /></g>
          <g transform={`translate(${apart} ${apart * 1.29})`}><PlantShape plant={plant} /></g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
