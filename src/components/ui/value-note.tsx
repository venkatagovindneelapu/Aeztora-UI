"use client"

import * as React from "react"
import { CheckIcon, TriangleIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"

const percent = new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 0 })

/** A number that marks itself when it is outside the normal range. Press it to read why. */
function ValueNote({
  value,
  normal,
  title,
  children,
  format,
  seen: seenProp,
  defaultSeen = false,
  onSeenChange,
  seenBy,
  label,
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "children" | "title" | "value"> & {
  value: number
  /** The lowest and highest number that is still normal. */
  normal: [low: number, high: number]
  /** One short line on what happened. */
  title?: React.ReactNode
  /** The reason, in a sentence or two. */
  children?: React.ReactNode
  /** Options for `Intl.NumberFormat`. */
  format?: Intl.NumberFormatOptions
  /** Someone has looked at it. The mark goes quiet. Use with `onSeenChange`. */
  seen?: boolean
  defaultSeen?: boolean
  onSeenChange?: (seen: boolean) => void
  /** Who looked at it, shown once it is seen, such as "Hana, 9:40". */
  seenBy?: React.ReactNode
  /** What the number is. Screen readers hear it with the value. */
  label?: string
}) {
  const [inner, setInner] = React.useState(defaultSeen)
  const seen = seenProp ?? inner
  const [low, high] = normal
  const number = new Intl.NumberFormat("en-US", format)
  const text = number.format(value)
  const above = value > high
  const out = above || value < low

  if (!out) {
    return (
      <span data-slot="value-note" className={cn("tabular-nums", className)}>
        {text}
      </span>
    )
  }

  const edge = above ? high : low
  const off = edge ? Math.abs(value - edge) / Math.abs(edge) : 1
  // The scale runs a little past the normal range and past the value.
  const from = Math.min(low, value)
  const to = Math.max(high, value)
  const room = (to - from) * 0.12 || 1
  const at = (amount: number) => `${((amount - from + room) / (to - from + room * 2)) * 100}%`

  return (
    <Popover>
      <PopoverTrigger
        data-slot="value-note"
        data-out={above ? "above" : "below"}
        data-seen={seen ? "" : undefined}
        aria-label={`${label ? `${label}, ` : ""}${text}, ${above ? "higher" : "lower"} than normal${seen ? ", looked at" : ""}`}
        className={cn(
          "group/note relative inline-flex items-baseline gap-1 rounded-sm px-1 -mx-1 font-medium tabular-nums outline-none transition-colors before:absolute before:-inset-y-1 before:inset-x-0 hover:bg-warning/12 focus-visible:ring-3 focus-visible:ring-ring/50 aria-expanded:bg-warning/12 data-seen:hover:bg-muted data-seen:aria-expanded:bg-muted",
          className
        )}
        {...props}
      >
        <span className="underline decoration-warning decoration-dotted decoration-2 underline-offset-4 group-data-seen/note:decoration-foreground/40">{text}</span>
        <TriangleIcon aria-hidden className={cn("size-2 self-center fill-current text-warning group-data-seen/note:text-muted-foreground", !above && "rotate-180")} />
      </PopoverTrigger>
      <PopoverContent className="w-72 gap-0 p-0" side="top">
        <div className="p-3">
          <PopoverTitle>{title ?? (above ? "Higher than normal" : "Lower than normal")}</PopoverTitle>
          {children ? <PopoverDescription className="mt-1">{children}</PopoverDescription> : null}
          <div aria-hidden className="relative mt-7 mb-6 h-2 bg-foreground/8 text-xs tabular-nums">
            <span className="absolute inset-y-0 bg-foreground/25" style={{ left: at(low), right: `calc(100% - ${at(high)})` }} />
            <span className="absolute top-full mt-1 -translate-x-1/2 text-muted-foreground" style={{ left: at(low) }}>
              {number.format(low)}
            </span>
            <span className="absolute top-full mt-1 -translate-x-1/2 text-muted-foreground" style={{ left: at(high) }}>
              {number.format(high)}
            </span>
            {/* From the edge of normal to the number itself. */}
            <span className="absolute inset-y-0 bg-warning/35" style={{ left: at(Math.min(edge, value)), right: `calc(100% - ${at(Math.max(edge, value))})` }} />
            <span className="absolute -inset-y-1 w-0.5 -translate-x-1/2 bg-warning" style={{ left: at(value) }}>
              <span className={cn("absolute bottom-full mb-0.5 font-medium text-foreground", above ? "right-0 translate-x-1/2" : "left-0 -translate-x-1/2")}>{text}</span>
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            Normal is {number.format(low)} to {number.format(high)}. This is {percent.format(off)} {above ? "above" : "below"} that.
          </p>
        </div>
        <div className="flex min-h-11 items-center gap-2 border-t bg-muted/50 px-3 py-1.5">
          {seen ? (
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <CheckIcon aria-hidden className="size-3.5 text-success" />
              {seenBy ?? "Looked at"}
            </span>
          ) : (
            <span className="text-xs text-muted-foreground">Nobody looked at it yet</span>
          )}
          <Button
            variant={seen ? "ghost" : "outline"}
            size="sm"
            className="ml-auto"
            onClick={() => {
              setInner(!seen)
              onSeenChange?.(!seen)
            }}
          >
            {seen ? "Mark again" : "Mark as seen"}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export { ValueNote }
