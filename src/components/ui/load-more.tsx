"use client"

import * as React from "react"
import { ArrowDownIcon, RotateCwIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

/** The end of a list that has more to come. It loads on a press or by itself, and says clearly when there is nothing left. */
function LoadMore({
  status,
  onLoad,
  auto = false,
  ahead = 240,
  shown,
  total,
  label = "Show more",
  loadingLabel = "Loading more",
  errorLabel = "Could not load the rest",
  endLabel,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "onLoad"> & {
  /** `idle` has more to load, `end` has nothing left. */
  status: "idle" | "loading" | "error" | "end"
  /** Load the next part. */
  onLoad: () => void
  /** Load by itself when the end of the list comes near. */
  auto?: boolean
  /** How far before the end that starts, in pixels. */
  ahead?: number
  /** How many are in the list now. */
  shown?: number
  /** How many there are. With `shown` it draws how far down the list you are. */
  total?: number
  label?: string
  loadingLabel?: string
  errorLabel?: string
  /** Words at the end. Without them it counts what was shown. */
  endLabel?: string
}) {
  const root = React.useRef<HTMLDivElement>(null)
  const load = React.useEffectEvent(onLoad)
  const end = status === "end"
  const part = end ? 1 : shown !== undefined && total ? Math.min(1, shown / total) : 0

  React.useEffect(() => {
    const node = root.current
    if (!node || !auto || status !== "idle") return
    // The nearest box that scrolls, or the window. The margin only counts for the box that is watched.
    let scroller = node.parentElement
    while (scroller && !/auto|scroll/.test(getComputedStyle(scroller).overflowY)) scroller = scroller.parentElement
    const watch = new IntersectionObserver(([entry]) => entry.isIntersecting && load(), { root: scroller, rootMargin: `0px 0px ${ahead}px 0px` })
    watch.observe(node)
    return () => watch.disconnect()
  }, [auto, status, ahead])

  return (
    <div ref={root} data-slot="load-more" data-status={status} className={cn("flex w-full min-w-0 items-center gap-3 py-3 text-sm", className)} {...props}>
      <Line part={part} side="left" />
      <div className="flex min-h-8 shrink-0 items-center gap-2">
        <span role="status" className={cn("tabular-nums", end || status === "loading" ? "flex items-center gap-2 text-muted-foreground" : "sr-only")}>
          {status === "loading" ? (
            <>
              <Spinner role={undefined} aria-label={undefined} aria-hidden />
              {loadingLabel}
            </>
          ) : end ? (
            <>
              <span aria-hidden data-slot="load-more-end" className="size-1.5 rotate-45 bg-foreground/60" />
              {endLabel ?? (shown ? `That is all ${shown.toLocaleString("en-US")}` : "That is everything")}
              <span aria-hidden className="size-1.5 rotate-45 bg-foreground/60" />
            </>
          ) : null}
        </span>
        {status === "error" ? (
          <>
            <span role="alert" className="text-destructive">
              {errorLabel}
            </span>
            <Button size="sm" variant="outline" onClick={onLoad}>
              <RotateCwIcon data-icon="inline-start" /> Try again
            </Button>
          </>
        ) : null}
        {status === "idle" ? (
          <Button variant="outline" onClick={onLoad}>
            <ArrowDownIcon data-icon="inline-start" />
            {label}
            {shown !== undefined && total ? <span className="font-normal text-muted-foreground tabular-nums">{`${shown} of ${total}`}</span> : null}
          </Button>
        ) : null}
      </div>
      <Line part={part} side="right" />
    </div>
  )
}

/** Two lines grow from the edges to the middle as the list fills. When they touch the words, that was all. */
function Line({ part, side }: { part: number; side: "left" | "right" }) {
  return (
    <span aria-hidden className="relative h-px min-w-3 flex-1 bg-foreground/10">
      <span
        style={{ transform: `scaleX(${part})` }}
        className={cn("absolute inset-0 bg-foreground/45 transition-transform duration-500 ease-out motion-reduce:transition-none", side === "left" ? "origin-left" : "origin-right")}
      />
    </span>
  )
}

export { LoadMore }
