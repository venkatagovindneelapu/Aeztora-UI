"use client"

import { motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"
import { parts, placeOf, reach, rings } from "./data"

/** The bakery in the middle, rings of distance around it, and a photo where each part comes from. */
export function RingMap({ picked, limit, onPick }: { picked: string; limit: number; onPick: (id: string) => void }) {
  const calm = useReducedMotion()
  const part = parts.find((item) => item.id === picked)!
  const place = placeOf(part)

  return (
    <div className="relative mx-auto aspect-square w-full max-w-160">
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full overflow-visible" aria-hidden>
        {Array.from({ length: 72 }, (_, i) => (
          <line key={i} x1="100" x2="100" y1="0.5" y2={i % 18 === 0 ? 6 : i % 2 === 0 ? 3 : 2} transform={`rotate(${i * 5} 100 100)`} stroke="currentColor" strokeOpacity={i % 18 === 0 ? 0.9 : 0.3} vectorEffect="non-scaling-stroke" />
        ))}
        {rings.map((km) => (
          <circle key={km} cx="100" cy="100" r={reach(km) * 96} fill="none" stroke="currentColor" strokeOpacity="0.2" strokeDasharray={km === 100 ? undefined : "2 4"} vectorEffect="non-scaling-stroke" />
        ))}
        <circle cx="100" cy="100" r="96" className="fill-brand/10 transition-transform duration-300 ease-out motion-reduce:transition-none" style={{ transform: `scale(${reach(limit)})`, transformOrigin: "100px 100px" }} />
        <circle cx="100" cy="100" r="96" fill="none" stroke="var(--brand)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" className="transition-transform duration-300 ease-out motion-reduce:transition-none" style={{ transform: `scale(${reach(limit)})`, transformOrigin: "100px 100px" }} />
        {parts.map((item) => {
          const spot = placeOf(item)
          return <line key={item.id} x1={spot.x} y1={spot.y} x2="100" y2="100" stroke="currentColor" strokeOpacity={item.km > limit ? 0.06 : 0.22} vectorEffect="non-scaling-stroke" />
        })}
        <motion.path
          key={`way-${picked}`}
          d={`M${place.x} ${place.y}L100 100`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          initial={calm ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.4 + part.km / 90, ease: "easeInOut" }}
        />
      </svg>

      {rings.map((km) => (
        <span key={km} className="absolute -translate-1/2 bg-background px-1.5 text-[0.6875rem] text-muted-foreground tabular-nums" style={{ left: `${50 + reach(km) * 33}%`, top: `${50 + reach(km) * 34.8}%` }}>
          {km} km
        </span>
      ))}

      <img src={samplePhoto("bread")} alt="Half a sourdough loaf on paper, with an open crumb" className="absolute top-1/2 left-1/2 size-[18%] -translate-1/2 object-cover shadow-floating ring-4 ring-background" />

      {parts.map((item) => {
        const spot = placeOf(item)
        const far = item.km > limit
        const on = item.id === picked
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={on}
            aria-label={`${item.name}, ${item.km} kilometres`}
            onClick={() => onPick(item.id)}
            className={cn(
              "absolute z-1 size-[11.5%] min-h-9 min-w-9 -translate-1/2 transition-[scale,opacity] duration-300 outline-none hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring motion-reduce:transition-none",
              on ? "z-2 scale-125 shadow-floating ring-2 ring-foreground hover:scale-125" : "ring-3 ring-background",
              far && !on && "opacity-25"
            )}
            style={{ left: `${spot.x / 2}%`, top: `${spot.y / 2}%` }}
          >
            <img src={samplePhoto(item.photo)} alt="" className={cn("size-full object-cover", far && "grayscale")} />
          </button>
        )
      })}
    </div>
  )
}
