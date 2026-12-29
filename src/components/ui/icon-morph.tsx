"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

/** Line icons on a field of 24 by 24. Every string is one stroke. */
const morphIcons = {
  menu: ["M4 7H20", "M4 12H20", "M4 17H20"],
  close: ["M6 6L18 18", "M12 12L12 12", "M6 18L18 6"],
  play: ["M7 5L19 12L7 19Z"],
  pause: ["M8 5L8 19", "M16 5L16 19"],
  stop: ["M6 6H18V18H6Z"],
  plus: ["M12 5V19", "M5 12H19"],
  minus: ["M5 12H19", "M5 12H19"],
  check: ["M5 12.5L10 17.5L19 7"],
  "arrow-right": ["M4 12H20", "M14 6L20 12L14 18"],
  "arrow-left": ["M20 12H4", "M10 6L4 12L10 18"],
  "arrow-down": ["M12 4V20", "M6 14L12 20L18 14"],
  "arrow-up": ["M12 20V4", "M6 10L12 4L18 10"],
  "chevron-down": ["M6 9L12 15L18 9"],
  "chevron-up": ["M6 15L12 9L18 15"],
  download: ["M12 4V15", "M7 10L12 15L17 10", "M5 20H19"],
  search: ["M17 10.5A6.5 6.5 0 1 1 4 10.5A6.5 6.5 0 1 1 17 10.5", "M15.2 15.2L20 20"],
  sun: ["M16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12", "M12 2V4M12 20V22", "M2 12H4M20 12H22", "M5 5L6.4 6.4M17.6 17.6L19 19", "M5 19L6.4 17.6M17.6 6.4L19 5"],
  moon: ["M20 14.5A8.5 8.5 0 1 1 9.5 4A6.8 6.8 0 0 0 20 14.5Z"],
  bell: ["M6 16V11A6 6 0 0 1 18 11V16L20 18H4Z", "M10 21H14"],
  heart: ["M12 20L4.5 12.5A4.6 4.6 0 0 1 12 7A4.6 4.6 0 0 1 19.5 12.5Z"],
} as const
type MorphIcon = keyof typeof morphIcons

const DOTS = 40
type Stroke = [number, number][]

/** Walks along a stroke and notes a place every few steps. The pen may jump, so every piece is walked by itself. */
function walk(d: string, ruler: SVGPathElement): Stroke[] {
  return d.split(/(?=M)/).map((piece) => {
    ruler.setAttribute("d", piece)
    const total = ruler.getTotalLength()
    return Array.from({ length: DOTS }, (_, step) => {
      const { x, y } = ruler.getPointAtLength((step / (DOTS - 1)) * total)
      return [x, y]
    })
  })
}

/** Strokes without a partner shrink into, or grow out of, the nearest one. */
function match(from: Stroke[], to: Stroke[]) {
  const count = Math.max(from.length, to.length)
  const pick = (list: Stroke[], index: number): Stroke => {
    const own = list[index]
    if (own) return own
    const other = list[index % Math.max(1, list.length)]
    const middle = other?.[DOTS >> 1] ?? [12, 12]
    return Array.from({ length: DOTS }, () => middle)
  }
  return Array.from({ length: count }, (_, index) => [pick(from, index), pick(to, index)] as const)
}

/**
 * A line icon that bends into another one. Name an icon from the set, or give your own strokes.
 * It can be interrupted at any moment. With reduced motion the icon changes at once.
 */
function IconMorph({
  icon,
  strokes,
  duration = 0.42,
  turn = 0,
  className,
  ...props
}: Omit<React.ComponentProps<"svg">, "children"> & {
  icon?: MorphIcon
  /** Your own strokes on a field of 24 by 24, instead of `icon`. */
  strokes?: readonly string[]
  /** Seconds. */
  duration?: number
  /** Degrees it turns on the way, for a little more drama. */
  turn?: number
}) {
  const wanted = (strokes ?? (icon ? morphIcons[icon] : [])).join("|")
  const lines = React.useRef<SVGPathElement>(null)
  const ruler = React.useRef<SVGPathElement>(null)
  const spin = React.useRef<SVGGElement>(null)
  const now = React.useRef<Stroke[] | null>(null)
  const [first] = React.useState(wanted)

  React.useEffect(() => {
    const line = lines.current
    const measure = ruler.current
    if (!line || !measure) return
    const goal = wanted.split("|").flatMap((stroke) => walk(stroke, measure))
    const start = now.current
    const exact = wanted.replaceAll("|", "")
    if (!start || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      now.current = goal
      line.setAttribute("d", exact)
      return
    }
    const pairs = match(start, goal)
    const began = performance.now()
    let frame = requestAnimationFrame(function step(time) {
      const t = Math.min(1, Math.max(0, (time - began) / 1000 / duration))
      // Runs a little past the goal and comes back.
      const s = 1.4
      const share = 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2
      const shape = pairs.map(([a, b]) => a.map(([x, y], index): [number, number] => {
        const [toX, toY] = b[index] ?? [x, y]
        return [x + (toX - x) * share, y + (toY - y) * share]
      }))
      now.current = shape
      line.setAttribute("d", shape.map((stroke) => `M${stroke.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L")}`).join(""))
      spin.current?.setAttribute("transform", `rotate(${((share - 1) * turn).toFixed(2)} 12 12)`)
      if (t < 1) frame = requestAnimationFrame(step)
      else {
        now.current = goal
        line.setAttribute("d", exact)
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [wanted, duration, turn])

  return (
    <svg data-slot="icon-morph" data-icon-name={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={cn("size-4 shrink-0", className)} {...props}>
      <g ref={spin}>
        <path ref={lines} d={first.replaceAll("|", "")} />
      </g>
      <path ref={ruler} className="invisible" />
    </svg>
  )
}

export { IconMorph, morphIcons, type MorphIcon }
