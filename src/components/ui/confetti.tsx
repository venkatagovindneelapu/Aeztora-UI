"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

/** Flat shapes in theme colours. A disc, a square, a strip and a triangle. */
const COLOURS = ["bg-brand", "bg-foreground", "bg-chart-2", "bg-chart-3", "bg-chart-4"]
const SHAPES = ["size-2 rounded-full", "size-2", "h-1 w-3.5", "size-2.5 [clip-path:polygon(50%_0,100%_100%,0_100%)]"]

const between = (low: number, high: number) => low + Math.random() * (high - low)

/**
 * A short burst of flat paper shapes around whatever is inside, for a moment worth marking. Raise `fire` to set it off.
 * It takes about a second and cleans up after itself. With reduced motion a ring lights up once instead.
 */
function Confetti({
  fire,
  count = 26,
  distance = 90,
  spread = "around",
  colors = COLOURS,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Set it off by changing this value, for example a counter. 0, false and undefined do nothing. */
  fire?: number | string | boolean
  /** How many pieces. */
  count?: number
  /** How far they fly, in px. */
  distance?: number
  /** `around` flies off every edge, `up` shoots from the top edge and falls. */
  spread?: "around" | "up"
  /** Background classes for the pieces. */
  colors?: string[]
}) {
  const root = React.useRef<HTMLDivElement>(null)
  const stage = React.useRef<HTMLDivElement>(null)
  const settings = React.useRef({ count, distance, spread, colors })
  const last = React.useRef(fire)

  React.useEffect(() => {
    settings.current = { count, distance, spread, colors }
  })

  React.useEffect(() => {
    const before = last.current
    last.current = fire
    const box = root.current
    const layer = stage.current
    if (!fire || fire === before || !box || !layer) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const ring = document.createElement("span")
      ring.className = "absolute -inset-1 ring-2 ring-brand"
      layer.append(ring)
      ring.animate([{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 0 }], { duration: 900 }).onfinish = () => ring.remove()
      return
    }

    const now = settings.current
    const { offsetWidth: width, offsetHeight: height } = box
    for (let index = 0; index < now.count; index++) {
      const piece = document.createElement("span")
      piece.className = cn("absolute top-0 left-0", SHAPES[index % SHAPES.length], now.colors[index % now.colors.length])
      layer.append(piece)

      const up = now.spread === "up"
      // Even steps with a little noise look fuller than pure chance.
      const angle = up ? -Math.PI / 2 + ((index + 0.5) / now.count - 0.5) * 1.5 : ((index + between(0, 0.9)) / now.count) * Math.PI * 2
      const start = up
        ? { x: width / 2 + (Math.cos(angle) * width) / 3, y: 0 }
        : { x: width / 2 + (Math.cos(angle) * width) / 2, y: height / 2 + (Math.sin(angle) * height) / 2 }
      const power = now.distance * between(0.45, 1.1)
      const drop = now.distance * (up ? 1.5 : 0.75)
      const spin = between(-420, 420)
      const frames = Array.from({ length: 9 }, (_, step) => {
        const t = step / 8
        const out = 1 - (1 - t) ** 3
        const x = start.x + Math.cos(angle) * power * out
        const y = start.y + Math.sin(angle) * power * (up ? 1.4 : 1) * out + drop * t * t
        return { transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%) rotate(${(spin * t).toFixed(0)}deg) rotateX(${(spin * 1.4 * t).toFixed(0)}deg) scale(${t === 0 ? 0.2 : 1})`, opacity: t > 0.7 ? (1 - t) / 0.3 : 1 }
      })
      piece.animate(frames, { duration: between(800, 1200), delay: between(0, 60), fill: "both", easing: "linear" }).onfinish = () => piece.remove()
    }
    return () => layer.replaceChildren()
  }, [fire])

  return (
    <div ref={root} data-slot="confetti" className={cn("relative w-fit", className)} {...props}>
      <div ref={stage} aria-hidden data-slot="confetti-stage" className="pointer-events-none absolute inset-0 z-10" />
      {children}
    </div>
  )
}

export { Confetti }
