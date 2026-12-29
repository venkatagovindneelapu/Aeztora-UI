"use client"

import * as React from "react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

/**
 * Words with a light passing over them. Use it while something is running, and set `active` to false when it is done.
 * Screen readers hear the words once and nothing about the light.
 */
function ShimmerText({
  active = true,
  tone = "foreground",
  duration = 1.8,
  pause = 0.5,
  once = false,
  className,
  style,
  children,
  ...props
}: React.ComponentProps<"span"> & {
  /** Switch it on while something runs. */
  active?: boolean
  /** Colour of the light. */
  tone?: "foreground" | "brand" | `chart-${1 | 2 | 3 | 4 | 5}`
  /** Seconds for one pass. */
  duration?: number
  /** Seconds between two passes. */
  pause?: number
  /** One pass only, when the words come into view. */
  once?: boolean
}) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const reduceMotion = useReducedMotion()
  const moving = active && !reduceMotion

  React.useEffect(() => {
    const root = ref.current
    const window = root?.querySelector<HTMLElement>("[data-window]")
    const words = window?.firstElementChild
    if (!root || !window || !words || !moving) return
    // The window moves over the words while the bright copy inside moves back, so only the light seems to travel.
    const travel = duration / (duration + (once ? 0 : pause))
    const options = { duration: (duration + (once ? 0 : pause)) * 1000, iterations: once ? 1 : Infinity, fill: "both" as const }
    const slide = (from: string, to: string) => [
      { transform: `translateX(${from})`, offset: 0 },
      { transform: `translateX(${to})`, offset: travel },
      { transform: `translateX(${to})`, offset: 1 },
    ]
    const runs = [window.animate(slide("-100%", "100%"), options), words.animate(slide("100%", "-100%"), options)]
    runs.forEach((run) => run.pause())
    const sight = new IntersectionObserver(([entry]) =>
      runs.forEach((run) => {
        if (!entry.isIntersecting) run.pause()
        else if (run.playState !== "finished") run.play()
      })
    )
    sight.observe(root)
    return () => {
      sight.disconnect()
      runs.forEach((run) => run.cancel())
    }
  }, [moving, duration, pause, once])

  return (
    <span
      ref={ref}
      data-slot="shimmer-text"
      data-active={active ? "" : undefined}
      className={cn("relative inline-block overflow-hidden text-foreground data-active:text-muted-foreground", className)}
      style={style}
      {...props}
    >
      {children}
      {moving && (
        <span
          aria-hidden
          data-window
          className="pointer-events-none absolute inset-0 -translate-x-full overflow-hidden select-none"
          style={{ maskImage: "linear-gradient(100deg, transparent 22%, black 46% 54%, transparent 78%)" }}
        >
          <span className="absolute inset-0 translate-x-full" style={{ color: `var(--${tone})` }}>
            {children}
          </span>
        </span>
      )}
    </span>
  )
}

export { ShimmerText }
