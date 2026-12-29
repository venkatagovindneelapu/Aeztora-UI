"use client"

import * as React from "react"
import { animate, motion, useMotionValue } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

/**
 * A thin bar for changing pages. It never knows how long the wait is, so it runs fast at first and then slower and slower,
 * and only reaches the end when `loading` turns false.
 */
function LoadingBar({
  loading,
  delay = 120,
  position = "page",
  tone = "brand",
  label = "Loading page",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** Turn it on when the wait starts and off when it is over. */
  loading: boolean
  /** Milliseconds before the bar shows. Shorter waits show nothing at all. */
  delay?: number
  /** `page` sticks to the top of the window, `box` to the top of the nearest relative parent. */
  position?: "page" | "box"
  tone?: "brand" | "ink"
  /** What screen readers hear. */
  label?: string
}) {
  const calm = useReducedMotion()
  const x = useMotionValue(0)
  const opacity = useMotionValue(0)

  React.useEffect(() => {
    if (loading) {
      const timer = setTimeout(() => {
        x.set(0)
        opacity.set(1)
        animate(x, calm ? 0.6 : [0, 0.45, 0.7, 0.88, 0.95], calm ? { duration: 0 } : { duration: 14, times: [0, 0.03, 0.12, 0.45, 1], ease: "easeOut" })
      }, delay)
      return () => clearTimeout(timer)
    }
    // Too short to have shown: stay away.
    if (opacity.get() === 0) return
    const close = animate(x, 1, { duration: calm ? 0 : 0.22, ease: "easeOut" })
    const leave = animate(opacity, 0, { duration: calm ? 0 : 0.3, delay: calm ? 0 : 0.2 })
    return () => {
      close.stop()
      leave.stop()
    }
  }, [loading, delay, calm, x, opacity])

  return (
    <div
      data-slot="loading-bar"
      data-loading={loading || undefined}
      className={cn("pointer-events-none inset-x-0 top-0 h-0.5 overflow-hidden", position === "page" ? "fixed z-50" : "absolute z-10", className)}
      {...props}
    >
      <span role="status" className="sr-only">
        {loading ? label : ""}
      </span>
      <motion.span
        aria-hidden
        data-slot="loading-bar-fill"
        style={{ scaleX: x, opacity }}
        className={cn("block size-full origin-left", tone === "brand" ? "bg-brand" : "bg-foreground")}
      />
    </div>
  )
}

export { LoadingBar }
