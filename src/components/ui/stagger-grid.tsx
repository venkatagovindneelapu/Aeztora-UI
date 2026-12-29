"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

type StaggerFrom = "first" | "last" | "center" | "edges" | number
type StaggerEffect = "rise" | "pop" | "turn" | "wave"

/** `wave` only nudges what is already there. The others let it arrive. */
const FRAMES: Record<StaggerEffect, Keyframe[]> = {
  rise: [{ opacity: 0, translate: "0 1.25rem" }],
  pop: [{ opacity: 0, scale: "0.6" }, { scale: "1.04", offset: 0.7 }],
  turn: [{ opacity: 0, transform: "perspective(40rem) rotateY(-80deg)" }],
  wave: [{ scale: "1" }, { scale: "0.82", offset: 0.35 }, { scale: "1.05", offset: 0.7 }],
}

/**
 * A grid whose items arrive in order of their distance from one point: a corner, the middle, the edges or any item.
 * It measures where the items really are, so the order is right for any number of columns.
 * Without scripts and for people who ask for less motion, everything is simply there.
 */
function StaggerGrid({
  from = "first",
  effect = "rise",
  spread = 0.5,
  duration = 0.45,
  play,
  amount = 0.2,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  /** Where the movement starts. A number is the place of an item, counted from 0. */
  from?: StaggerFrom
  effect?: StaggerEffect
  /** Seconds between the first and the last item. */
  spread?: number
  /** Seconds one item takes. */
  duration?: number
  /** Change this value to play it again, for example with the chosen filter. */
  play?: React.Key
  /** How much of the grid must be in view before it starts, from 0 to 1. */
  amount?: number
}) {
  const root = React.useRef<HTMLDivElement>(null)
  const [seen, setSeen] = React.useState(false)
  const settings = React.useRef({ from, effect, spread, duration })

  React.useLayoutEffect(() => {
    settings.current = { from, effect, spread, duration }
  })

  React.useEffect(() => {
    const grid = root.current
    if (!grid) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        setSeen(true)
        observer.disconnect()
      },
      { threshold: amount }
    )
    observer.observe(grid)
    return () => observer.disconnect()
  }, [amount])

  React.useLayoutEffect(() => {
    const grid = root.current
    if (!grid || !seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const now = settings.current
    const items = [...grid.children] as HTMLElement[]
    const spots = items.map((item) => ({ x: item.offsetLeft + item.offsetWidth / 2, y: item.offsetTop + item.offsetHeight / 2 }))
    const start =
      typeof now.from === "number"
        ? spots[now.from]
        : now.from === "first"
          ? spots[0]
          : now.from === "last"
            ? spots.at(-1)
            : { x: grid.offsetLeft + grid.offsetWidth / 2, y: grid.offsetTop + grid.offsetHeight / 2 }
    if (!start) return
    const far = spots.map((spot) => Math.hypot(spot.x - start.x, spot.y - start.y))
    const most = Math.max(1, ...far)
    const running = items.map((item, index) => {
      const share = (far[index] ?? 0) / most
      return item.animate(FRAMES[now.effect], {
        duration: now.duration * 1000,
        delay: (now.from === "edges" ? 1 - share : share) * now.spread * 1000,
        easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
        fill: "backwards",
      })
    })
    return () => running.forEach((one) => one.cancel())
  }, [seen, play])

  return (
    <div
      ref={root}
      data-slot="stagger-grid"
      data-waiting={!seen && effect !== "wave" ? "" : undefined}
      className={cn(
        "relative grid motion-safe:data-waiting:*:opacity-0 print:*:opacity-100! [@media(scripting:none)]:*:opacity-100!",
        className
      )}
      {...props}
    />
  )
}

export { StaggerGrid, type StaggerEffect, type StaggerFrom }
