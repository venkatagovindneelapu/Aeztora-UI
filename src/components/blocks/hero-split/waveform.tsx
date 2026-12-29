"use client"

import { cn } from "@/lib/utils"

import { bars, length, stamp } from "./transcript"

/** A native range input lies over the drawing, so arrow keys, Home and End all work. */
export function Waveform({
  time,
  onSeek,
}: {
  time: number
  onSeek: (time: number) => void
}) {
  const played = (time / length) * bars.length

  return (
    <div className="relative h-9 min-w-0 flex-1 rounded-md has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
      <div aria-hidden className="flex h-full items-center gap-px sm:gap-0.5">
        {bars.map((height, i) => (
          <span
            key={i}
            style={{ height: `${height}%` }}
            className={cn(
              "min-w-px flex-1 rounded-full",
              i < played ? "bg-foreground" : "bg-foreground/20",
              i % 2 && "max-sm:hidden"
            )}
          />
        ))}
      </div>
      <input
        type="range"
        min={0}
        max={length}
        step={0.1}
        value={time}
        onChange={(event) => onSeek(Number(event.target.value))}
        aria-label="Place on the tape"
        aria-valuetext={stamp(time)}
        className="absolute inset-0 size-full cursor-pointer opacity-0"
      />
    </div>
  )
}
