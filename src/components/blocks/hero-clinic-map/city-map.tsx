"use client"

import { motion } from "motion/react"

import { cn } from "@/lib/utils"

import { type Crossing, HEIGHT, path, type Place, places, spot, WIDTH, you } from "./city"

const line = (from: Crossing, to: Crossing) => path([from, to])
const columns = Array.from({ length: 20 }, (_, index) => index - 1)
const rows = Array.from({ length: 13 }, (_, index) => index - 1)

/** A drawn city: blocks, streets, a river and two parks, with the way to the best place. */
export function CityMap({
  best,
  open,
  way,
  calm,
  urgent,
  close,
}: {
  best: Place
  open: string[]
  way: "walk" | "drive"
  calm: boolean
  urgent?: boolean
  /** Looks closer at the middle, with larger signs. For a small map on a phone. */
  close?: boolean
}) {
  const here = spot(you)
  const sign = close ? 1.5 : 1
  return (
    <svg viewBox={close ? "390 10 700 620" : `0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="xMidYMid slice" aria-hidden className="absolute inset-0 size-full">
      <rect width={WIDTH} height={HEIGHT} className="fill-secondary" />
      <g className="fill-success/20">
        <path d={`${path([[9, 2], [12, 2], [12, 0], [9, 0]])}Z`} />
        <path d={`${path([[5, 5], [7, 5], [7, 7], [5, 7]])}Z`} />
      </g>
      <g fill="none" className="stroke-background">
        {columns.map((column) => (
          <path key={`c${column}`} d={line([column, -2], [column, 12])} strokeWidth={column % 4 === 0 ? 20 : 8} />
        ))}
        {rows.map((row) => (
          <path key={`r${row}`} d={line([-3, row], [19, row])} strokeWidth={row === 5 || row === 2 ? 20 : 8} />
        ))}
      </g>
      <path transform="translate(0 125)" d="M-20 620C180 560 260 640 420 560S640 330 760 372 1010 300 1060 180 1200 60 1300 40" fill="none" strokeWidth={46} className="stroke-chart-3/35" />
      <g fill="none" className="stroke-background" strokeWidth={14}>
        {([[[8, 4], [8, 8]], [[5, 4], [5, 8]], [[7, 5], [7, 8]], [[11, 3], [11, 6]]] as [Crossing, Crossing][]).map(([from, to]) => (
          <path key={path([from, to])} d={line(from, to)} />
        ))}
      </g>

      <motion.path
        key={best.id + way}
        d={path(best.way)}
        fill="none"
        strokeWidth={9}
        strokeLinejoin="round"
        strokeLinecap="round"
        className={urgent ? "stroke-destructive" : "stroke-brand"}
        initial={{ pathLength: calm ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, ease: [0.5, 0, 0.2, 1] }}
      />

      {places.map((place) => {
        const { x, y } = spot(place.at)
        const first = place.id === best.id
        const fits = open.includes(place.id)
        const label = place.name.length * 8.6 + 64
        // Signs near the right edge of the small map stand on the other side.
        const flip = close && x > 850
        return (
          <g key={place.id} transform={`translate(${x} ${y}) scale(${sign})`} className={cn("transition-opacity duration-300", !fits && "opacity-45")}>
            <rect
              x={-15}
              y={-15}
              width={30}
              height={30}
              strokeWidth={3}
              className={cn("stroke-background transition-colors duration-300", first ? (urgent ? "fill-destructive" : "fill-brand") : fits ? "fill-foreground" : "fill-muted-foreground")}
            />
            <path d="M0 -8V8M-8 0H8" strokeWidth={4} className="stroke-background" />
            {fits && (
              <g transform={`translate(${flip ? -22 - label : 22} -13)`}>
                <rect width={label} height={26} className="fill-background" />
                <text x={9} y={18} className="fill-foreground text-[15px] font-medium">
                  {place.name}
                </text>
                <text x={label - 9} y={18} textAnchor="end" className="fill-muted-foreground text-[14px] tabular-nums">
                  {place.wait} min
                </text>
              </g>
            )}
          </g>
        )
      })}

      <g transform={`translate(${here.x} ${here.y}) scale(${sign})`}>
        {!calm && (
          <motion.circle
            r={14}
            className="fill-foreground/40"
            animate={{ scale: [1, 2.6], opacity: [0.7, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
          />
        )}
        <circle r={12} strokeWidth={5} className="fill-foreground stroke-background" />
        <text y={36} textAnchor="middle" strokeWidth={5} paintOrder="stroke" className="fill-foreground stroke-background text-[15px] font-semibold">
          You
        </text>
      </g>
    </svg>
  )
}
