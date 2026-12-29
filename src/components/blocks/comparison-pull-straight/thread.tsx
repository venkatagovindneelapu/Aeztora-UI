"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

import { slipsAt, stops, type Point, type Shape } from "./data"

const mix = (a: number, b: number, t: number) => a + (b - a) * t

/** A smooth line through every point. */
function trace(points: Point[]) {
  return points.reduce((path, [x, y], at) => {
    if (at === 0) return `M${x} ${y}`
    const [ax, ay] = points[at - 2] ?? points[at - 1]
    const [bx, by] = points[at - 1]
    const [dx, dy] = points[at + 1] ?? [x, y]
    const soft = 5.2
    return `${path}C${(bx + (x - ax) / soft).toFixed(1)} ${(by + (y - ay) / soft).toFixed(1)} ${(x - (dx - bx) / soft).toFixed(1)} ${(y - (dy - by) / soft).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`
  }, "")
}

const labelSide = {
  top: "bottom-full left-1/2 mb-3 -translate-x-1/2 text-center",
  bottom: "top-full left-1/2 mt-3 -translate-x-1/2 text-center",
  left: "top-1/2 right-full mr-3 -translate-y-1/2 text-right",
  right: "top-1/2 left-full ml-3 -translate-y-1/2",
}

/** The thread and its stops, for one shape of screen. The end can be pulled with the pointer. */
export function Thread({
  shape,
  pulled,
  onPull,
  className,
}: {
  shape: Shape
  /** From 0, all tangled, to 1, straight. */
  pulled: number
  onPull: (value: number) => void
  className?: string
}) {
  const grab = React.useRef<{ at: number; from: number } | null>(null)
  const down = shape.height > shape.width
  const last = shape.knot.length - 1
  const { from, to } = shape.line
  const points = shape.knot.map(({ at: [x, y] }, index): Point => {
    // The end leads, and the rest follows it a little later.
    const lag = 0.35 * (1 - index / last)
    const t = Math.max(0, Math.min(1, (pulled * 1.35 - lag) / 1))
    const eased = t * t * (3 - 2 * t)
    return [mix(x, mix(from[0], to[0], index / last), eased), mix(y, mix(from[1], to[1], index / last), eased)]
  })
  const place = ([x, y]: Point) => ({ left: `${(x / shape.width) * 100}%`, top: `${(y / shape.height) * 100}%` })

  return (
    <div aria-hidden className={cn("relative select-none", className)} style={{ aspectRatio: `${shape.width} / ${shape.height}` }}>
      <svg viewBox={`0 0 ${shape.width} ${shape.height}`} className="absolute inset-0 size-full overflow-visible">
        <path d={trace(points)} fill="none" stroke="currentColor" strokeWidth="9" className="text-background" />
        <path
          d={trace(points)}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          className="text-brand"
        />
      </svg>
      {shape.knot.map((knot, index) => {
        if (knot.stop === undefined) return null
        const stop = stops[knot.stop]
        const gone = pulled >= slipsAt(knot.stop)
        const straight = pulled > 0.86
        return (
          <span key={index} className="absolute size-0" style={place(points[index])}>
            <span
              className={cn(
                "absolute size-3.5 -translate-1/2 rounded-full border-2 border-brand bg-background transition-[scale,opacity] duration-300 motion-reduce:transition-none",
                straight && stop.kept && "scale-150 bg-brand",
                gone && "scale-0 opacity-0"
              )}
            />
            {down ? null : (
            <span
              className={cn(
                "absolute w-max max-w-24 lg:max-w-36 text-sm leading-tight text-balance transition-[opacity,translate] duration-300 motion-reduce:transition-none",
                labelSide[straight ? "bottom" : (knot.side ?? "top")],
                straight && stop.kept ? "font-semibold sm:text-xl" : "text-muted-foreground",
                index === 0 && "left-0 translate-x-0 text-left -ml-1.5",
                gone && "translate-y-4 opacity-0"
              )}
            >
              {straight && stop.kept ? stop.kept : stop.name}
            </span>
            )}
          </span>
        )
      })}
      {down
        ? shape.knot.map((knot, index) => {
            if (knot.stop === undefined) return null
            const stop = stops[knot.stop]
            const straight = pulled > 0.86
            return (
              <span
                key={index}
                className={cn(
                  "absolute -translate-y-1/2 text-sm transition-opacity duration-300 motion-reduce:transition-none",
                  straight && stop.kept ? "text-lg font-semibold" : "text-muted-foreground",
                  pulled >= slipsAt(knot.stop) && "opacity-0"
                )}
                style={{ left: `${mix(42, 20, pulled)}%`, top: place(points[index]).top }}
              >
                {straight && stop.kept ? stop.kept : stop.name}
              </span>
            )
          })
        : null}
      <span
        className="absolute z-1 grid size-14 -translate-1/2 cursor-grab touch-none place-items-center rounded-full active:cursor-grabbing"
        style={place(points[last])}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId)
          grab.current = { at: down ? event.clientY : event.clientX, from: pulled }
        }}
        onPointerMove={(event) => {
          if (!grab.current) return
          const moved = (down ? event.clientY : event.clientX) - grab.current.at
          onPull(Math.max(0, Math.min(1, grab.current.from + moved / 240)))
        }}
        onPointerUp={() => (grab.current = null)}
        onPointerCancel={() => (grab.current = null)}
      >
        <span className="size-7 rounded-full border-2 border-background bg-brand shadow-floating ring-4 ring-brand/25" />
      </span>
    </div>
  )
}
