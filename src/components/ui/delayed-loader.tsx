"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

/**
 * Turns "is it loading" into "should people see that it is loading".
 * Short waits show nothing. Once it shows, it stays long enough to be read.
 */
function useDelayedLoading(loading: boolean, { delay = 300, minimum = 400 }: { delay?: number; minimum?: number } = {}) {
  const [visible, setVisible] = React.useState(false)
  const since = React.useRef(0)

  React.useEffect(() => {
    if (loading === visible) return
    const wait = loading ? delay : Math.max(0, minimum - (performance.now() - since.current))
    const timer = setTimeout(() => {
      since.current = performance.now()
      setVisible(loading)
    }, wait)
    return () => clearTimeout(timer)
  }, [loading, visible, delay, minimum])

  return visible
}

/** Swaps its content for a loading state, but only when the wait is worth showing. The box never gets lower while it waits. */
function DelayedLoader({
  loading,
  fallback,
  delay = 300,
  minimum = 400,
  minHeight,
  label = "Loading",
  className,
  style,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** The request is running. */
  loading: boolean
  /** What to show during a long wait: a skeleton, a spinner. */
  fallback: React.ReactNode
  /** Milliseconds before the fallback shows. Until then the old content stays. */
  delay?: number
  /** Milliseconds the fallback stays at least, once it is there. */
  minimum?: number
  /** Room to keep free before there is any content. */
  minHeight?: number | string
  /** What screen readers hear when the fallback shows. */
  label?: string
}) {
  const visible = useDelayedLoading(loading, { delay, minimum })
  const layer = "col-start-1 row-start-1 min-w-0 transition-opacity duration-150 motion-reduce:transition-none"

  return (
    <div data-slot="delayed-loader" data-visible={visible || undefined} aria-busy={loading || visible} className={cn("grid min-w-0", className)} style={{ minHeight, ...style }} {...props}>
      <span role="status" className="sr-only">
        {visible ? label : ""}
      </span>
      {/* The old content stays in place below the fallback, so the box keeps its height. */}
      <div inert={visible} className={cn(layer, visible && "opacity-0")}>
        {children}
      </div>
      {visible ? (
        <div data-slot="delayed-loader-fallback" className={cn(layer, "starting:opacity-0")}>
          {fallback}
        </div>
      ) : null}
    </div>
  )
}

export { DelayedLoader, useDelayedLoading }
