"use client"

import { CheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

import { Caption } from "./caption"
import { pricePerMinute } from "./data"
import type { Pass } from "./use-pass"

const two = (value: number) => String(value).padStart(2, "0")

export function NextPass({ pass }: { pass: Pass }) {
  const { left, satellite, booked, minutes } = pass
  const second = left % 60

  return (
    <div className="flex flex-1 flex-col p-5">
      <Caption title="Next pass">
        <span className="text-sm">{satellite.name}</span>
      </Caption>
      <p role="timer" className="text-7xl leading-[1.2] font-semibold tracking-[-0.05em] tabular-nums">
        {two(Math.floor(left / 60))}
        <span className="text-muted-foreground">:</span>
        {two(second)}
      </p>

      {/* One line for every second of this minute. */}
      <div aria-hidden className="mt-auto flex h-9 items-end justify-between">
        {Array.from({ length: 60 }, (_, i) => (
          <span
            key={i}
            className={
              i === 59 - second
                ? "h-9 w-px bg-brand"
                : i < 59 - second
                  ? i % 5 === 0 ? "h-5 w-px bg-foreground/20" : "h-3 w-px bg-foreground/20"
                  : i % 5 === 0 ? "h-5 w-px bg-foreground/80" : "h-3 w-px bg-foreground/60"
            }
          />
        ))}
      </div>

      <Button variant={booked ? "outline" : "default"} aria-pressed={booked} className="mt-4 w-full" onClick={pass.book}>
        {booked ? (
          <>
            <CheckIcon data-icon="inline-start" />
            Booked, {minutes} min
          </>
        ) : (
          `Book ${minutes} min for $${minutes * pricePerMinute}`
        )}
      </Button>
    </div>
  )
}
