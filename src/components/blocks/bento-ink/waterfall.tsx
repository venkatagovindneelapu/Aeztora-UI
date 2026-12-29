"use client"

import * as React from "react"

import { Status } from "@/components/ui/status"

import { Caption } from "./caption"
import type { Satellite } from "./data"
import { momentOf, shiftAt } from "./sky"
import type { Pass } from "./use-pass"

const columns = 64
const rows = 17

/** A little noise that is the same on every visit. */
const noise = (x: number, y: number) => ((Math.imul(x * 73 + y * 151 + 11, 2654435761) >>> 0) % 100) / 100

/** One square of the picture: bright where the signal is, dim where only the sky hums. */
function strength(satellite: Satellite, x: number, y: number) {
  const part = x / (columns - 1)
  const line = ((1 - shiftAt(satellite, part)) / 2) * (rows - 3) + 1
  const away = Math.abs(y - line)
  const loud = momentOf(satellite, part).signal / 17
  const signal = away < 0.6 ? 0.45 + loud * 0.55 : away < 1.6 ? 0.12 + loud * 0.3 : 0
  return Number(Math.max(signal, 0.03 + noise(x, y) * 0.11).toFixed(2))
}

export function Waterfall({ pass }: { pass: Pass }) {
  const { satellite, part } = pass
  const now = momentOf(satellite, part)
  const squares = React.useMemo(
    () =>
      Array.from({ length: columns }, (_, x) => Array.from({ length: rows }, (_, y) => strength(satellite, x, y))),
    [satellite]
  )
  const heard = Math.round(part * (columns - 1))

  return (
    <div className="flex flex-1 flex-col">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 p-5 pb-4">
        <div>
          <Caption title="What the dish hears" />
          <p className="mt-2 text-5xl leading-none font-semibold tracking-[-0.04em] tabular-nums">
            {now.signal.toFixed(1)}
            <span className="ml-1.5 text-base font-normal tracking-normal text-muted-foreground">dB</span>
          </p>
        </div>
        <div className="text-right text-sm">
          <Status variant={now.signal > 6 ? "success" : "warning"} size="sm">
            {now.signal > 6 ? "Clear signal" : "Low on the horizon"}
          </Status>
          <p className="mt-1 font-mono text-xs text-muted-foreground tabular-nums">
            {now.shift > 0 ? "+" : ""}
            {now.shift.toFixed(1)} kHz
          </p>
        </div>
      </div>
      <svg
        role="img"
        aria-label={`The signal of ${satellite.name} over one pass. Its pitch falls as it flies by.`}
        viewBox={`0 0 ${columns * 10} ${rows * 10}`}
        preserveAspectRatio="none"
        className="block min-h-36 w-full flex-1 border-t"
      >
        {squares.map((column, x) => (
          <g key={x} className="fill-foreground">
            {column.map((opacity, y) => (
              <rect
                key={y}
                x={x * 10 + 0.75}
                y={y * 10 + 0.75}
                width="8.5"
                height="8.5"
                opacity={x <= heard ? opacity : 0.035}
              />
            ))}
          </g>
        ))}
        <rect x={heard * 10 + 9.5} width="1.5" height={rows * 10} className="fill-brand" />
      </svg>
    </div>
  )
}
