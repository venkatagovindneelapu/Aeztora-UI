"use client"

import { cn } from "@/lib/utils"

import { curve, height, TOP, writeHour, type Harbour } from "./tide"

const HOURS = [0, 3, 6, 9, 12, 15, 18, 21, 24]
const NAMES: Record<number, string> = { 6: "6 am", 12: "Noon", 18: "6 pm" }

/** A day of water. The slider lies invisible on top of the drawing, so it works with a finger, a mouse and the arrow keys. */
export function TideCurve({ harbour, hour, onHourChange, turns }: { harbour: Harbour; hour: number; onHourChange: (hour: number) => void; turns: { hour: number; high: boolean }[] }) {
  const line = curve(harbour)
  const water = height(harbour, hour)
  const left = `${((hour / 24) * 100).toFixed(2)}%`
  const top = `${(100 - (water / TOP) * 100).toFixed(2)}%`

  return (
    <div className="relative mt-8 rounded-lg has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
      <div className="relative h-36 sm:h-40">
        <svg aria-hidden viewBox="0 0 1200 160" preserveAspectRatio="none" className="absolute inset-0 size-full">
          {HOURS.map((mark) => (
            <line key={mark} x1={mark * 50} x2={mark * 50} y1="0" y2="160" className="stroke-border" vectorEffect="non-scaling-stroke" />
          ))}
          <path d={`${line}V160H0Z`} className="fill-brand/10" />
          <path d={line} fill="none" className="stroke-brand" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
        {turns.map((turn) => (
          <span
            key={turn.hour}
            style={{ left: `${((turn.hour / 24) * 100).toFixed(2)}%`, top: `${(100 - (height(harbour, turn.hour) / TOP) * 100).toFixed(2)}%` }}
            className={cn("pointer-events-none absolute text-xs whitespace-nowrap text-muted-foreground tabular-nums", turn.hour < 3 ? "max-sm:translate-x-0" : "-translate-x-1/2", turn.high ? "-mt-6" : "-mt-6 max-sm:hidden", turn.hour < 3 && "sm:-translate-x-1/3")}
          >
            {turn.high ? "High" : "Low"} {writeHour(turn.hour)}
          </span>
        ))}
        <span aria-hidden style={{ left }} className="pointer-events-none absolute inset-y-0 w-px bg-foreground/40" />
        <span aria-hidden style={{ left, top }} className="pointer-events-none absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-3 border-background bg-brand shadow-raised ring-1 ring-brand" />
        <input
          type="range"
          aria-label={`Time of day at ${harbour.name}`}
          aria-valuetext={`${writeHour(hour)}, ${water.toFixed(1)} metres`}
          min={0}
          max={24}
          step={0.25}
          value={hour}
          onChange={(event) => onHourChange(Number(event.target.value))}
          className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
        />
      </div>
      <div aria-hidden className="relative h-7 border-t text-xs text-muted-foreground">
        {HOURS.filter((mark) => NAMES[mark]).map((mark) => (
          <span key={mark} style={{ left: `${(mark / 24) * 100}%` }} className="absolute top-2 -translate-x-1/2">
            {NAMES[mark]}
          </span>
        ))}
      </div>
    </div>
  )
}
