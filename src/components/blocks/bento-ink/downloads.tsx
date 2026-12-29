"use client"

import * as React from "react"

import { NumberTicker } from "@/components/ui/number-ticker"
import { cn } from "@/lib/utils"

import { Caption } from "./caption"
import { downloads } from "./data"

const top = 0.56
const total = downloads.reduce((sum, value) => sum + value, 0)

const clock = (index: number) => `${String(Math.floor(index / 2)).padStart(2, "0")}:${index % 2 ? "30" : "00"}`

export function Downloads() {
  const [at, setAt] = React.useState<number | null>(null)
  const shown = at ?? downloads.indexOf(Math.max(...downloads))

  return (
    <div className="flex flex-1 flex-col gap-6 p-5 @2xl/bento:flex-row @2xl/bento:gap-10">
      <div className="flex shrink-0 flex-col @2xl/bento:w-64">
        <Caption title="Brought down today" />
        <p className="flex items-baseline text-7xl leading-[1.2] font-semibold tracking-[-0.05em]">
          <NumberTicker value={total} from={0} duration={1.2} format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }} />
          <span className="ml-2 text-base font-normal tracking-normal text-muted-foreground">TB</span>
        </p>
        <p className="mt-1 text-sm text-pretty text-muted-foreground">
          In your bucket before the satellite is below the horizon, eleven seconds after the last bit.
        </p>
        <p role="status" className="mt-auto pt-4 text-sm tabular-nums">
          <span className="font-medium">{Math.round(downloads[shown] * 1000)} GB</span>{" "}
          <span className="text-muted-foreground">
            {at === null ? "at the busiest, " : "from "}
            {clock(shown)}
          </span>
        </p>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="relative min-h-40 flex-1 rounded-sm has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
          <div aria-hidden className="absolute inset-0 flex flex-col justify-between">
            {[0, 1, 2, 3].map((line) => (
              <span key={line} className="border-t border-foreground/10" />
            ))}
          </div>
          <div aria-hidden className="absolute inset-0 flex items-end">
            {downloads.map((value, i) => (
              <span key={i} className="relative flex h-full flex-1 justify-center">
                <span
                  className={cn(
                    "absolute bottom-0 w-px transition-colors duration-150 motion-reduce:transition-none",
                    i === shown ? "bg-brand" : "bg-foreground/50"
                  )}
                  style={{ height: `${((value / top) * 100).toFixed(1)}%` }}
                />
                <span
                  className={cn(
                    "absolute rounded-full transition-colors duration-150 motion-reduce:transition-none",
                    i === shown ? "-mb-1 size-2 bg-brand" : "-mb-[2.5px] size-[5px] bg-foreground"
                  )}
                  style={{ bottom: `${((value / top) * 100).toFixed(1)}%` }}
                />
              </span>
            ))}
          </div>
          <input
            type="range"
            min={0}
            max={downloads.length - 1}
            value={shown}
            aria-label="Half hour"
            aria-valuetext={`${Math.round(downloads[shown] * 1000)} gigabytes from ${clock(shown)}`}
            onChange={(event) => setAt(Number(event.target.value))}
            onPointerMove={(event) => {
              const box = event.currentTarget.getBoundingClientRect()
              const share = (event.clientX - box.left) / box.width
              setAt(Math.min(downloads.length - 1, Math.max(0, Math.floor(share * downloads.length))))
            }}
            onPointerLeave={() => setAt(null)}
            className="absolute inset-0 size-full cursor-crosshair opacity-0"
          />
        </div>
        <p aria-hidden className="mt-2 flex justify-between font-mono text-xs text-muted-foreground">
          {["00:00", "06:00", "12:00", "18:00", "24:00"].map((time) => (
            <span key={time}>{time}</span>
          ))}
        </p>
      </div>
    </div>
  )
}
