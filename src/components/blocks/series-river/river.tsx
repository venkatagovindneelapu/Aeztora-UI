"use client"

import * as React from "react"
import { useInView } from "motion/react"

type Shape = { count: number; /** Rows from the top to the first part. */ lead: number; /** Rows in all. */ rows: number; swing: number; from: number; to: number }

const STEPS = 160

/** The two banks of a river that swings from side to side and gets wider on its way down. */
function banks({ lead, rows, swing, from, to }: Shape) {
  const at = Array.from({ length: STEPS + 1 }, (_, i) => {
    const y = i / STEPS
    const calmStart = Math.min(1, y * 5)
    const middle = 50 + swing * Math.cos(Math.PI * (y * rows - lead)) * calmStart + 2.5 * Math.sin(y * 41)
    const half = (from + (to - from) * y ** 1.4) / 2 + Math.sin(y * 57) * (0.4 + y)
    return { y: y * 1000, left: middle - half, right: middle + half, middle }
  })
  const point = (x: number, y: number) => `${x.toFixed(2)},${y.toFixed(2)}`
  return {
    water: `M${at.map((p) => point(p.left, p.y)).join("L")}L${[...at].reverse().map((p) => point(p.right, p.y)).join("L")}Z`,
    flow: `M${at.map((p) => point(p.middle, p.y)).join("L")}`,
    x: (y: number) => at[Math.round(y * STEPS)].middle,
  }
}

export function River({ read, out, className, ...shape }: Shape & { read: number; out: number; className?: string }) {
  const { count, lead, rows } = shape
  const box = React.useRef<HTMLDivElement>(null)
  const seen = useInView(box)
  const { water, flow, x } = banks(shape)
  const place = (index: number) => (index + lead) / rows
  // Water reaches a little past the last part that was read. The bed of what is not written yet stays dotted.
  const full = read === 0 ? 0 : read === count ? 1 : place(read - 1) + 0.35 / rows
  const written = place(out - 1) + 0.5 / rows

  return (
    <div ref={box} aria-hidden className={className}>
      <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
        <path d={water} className="fill-foreground/8" style={{ clipPath: `inset(0 -20% ${((1 - written) * 100).toFixed(2)}% -20%)` }} />
        <path d={water} vectorEffect="non-scaling-stroke" strokeDasharray="2 5" className="fill-none stroke-foreground/40" style={{ clipPath: `inset(${(written * 100).toFixed(2)}% -20% 0 -20%)` }} />
        <g className="transition-[clip-path] duration-1000 ease-out motion-reduce:transition-none" style={{ clipPath: `inset(0 -20% ${((1 - full) * 100).toFixed(2)}% -20%)` }}>
          <path d={water} className="fill-brand" />
          {[-0.14, 0.12].map((shift, i) => (
            <path
              key={shift}
              d={flow}
              vectorEffect="non-scaling-stroke"
              strokeDasharray={i ? "26 74" : "44 116"}
              strokeWidth={1.5}
              transform={`translate(${shift * 40} 0)`}
              className="animate-[series-river-flow_7s_linear_infinite] fill-none stroke-brand-foreground/60 motion-reduce:animate-none"
              style={{ animationPlayState: seen ? "running" : "paused" }}
            />
          ))}
        </g>
      </svg>
      <style>{"@keyframes series-river-flow { from { stroke-dashoffset: 1600 } to { stroke-dashoffset: 0 } }"}</style>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          style={{ left: `${x(place(i))}%`, top: `${place(i) * 100}%` }}
          className={`absolute size-3 -translate-1/2 rounded-full border-2 border-background ring-2 transition-colors duration-500 ${i < read ? "bg-background ring-foreground" : i < out ? "bg-foreground ring-foreground" : "bg-background ring-foreground/40"}`}
        />
      ))}
    </div>
  )
}
