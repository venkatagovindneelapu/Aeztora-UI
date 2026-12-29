"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"

type SortDirection = "asc" | "desc"
type Sort = { by: string; direction: SortDirection } | null

const SortContext = React.createContext<{
  sort: Sort
  choose: (next: Sort) => void
} | null>(null)

/** Where each of the four bars stands. Not sorted looks not sorted. */
const PLACES = {
  none: [1, 3, 0, 2],
  asc: [0, 1, 2, 3],
  desc: [3, 2, 1, 0],
}

function SortIcon({ direction }: { direction: SortDirection | null }) {
  const places = PLACES[direction ?? "none"]
  return (
    <svg aria-hidden data-icon="inline-start" viewBox="0 0 16 16" fill="currentColor">
      {[4, 7, 10, 13].map((width, bar) => (
        <rect
          key={width}
          x={1.5}
          y={1.5}
          width={width}
          height={1.75}
          className="transition-transform duration-300 ease-[cubic-bezier(0.34,1.3,0.64,1)] motion-reduce:transition-none"
          style={{ transform: `translateY(${places[bar] * 3.75}px)`, transitionDelay: `${bar * 25}ms` }}
        />
      ))}
    </svg>
  )
}

/** Sorts one way, then the other. The words say what comes first. */
function SortButton({
  children,
  name = "sort",
  ascText = "A to Z",
  descText = "Z to A",
  first = "asc",
  clearable = false,
  value,
  defaultValue = null,
  onValueChange,
  variant = "outline",
  className,
  onClick,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "value" | "defaultValue"> & {
  /** What it sorts by, such as "Price". */
  children: React.ReactNode
  /** Its key inside a SortGroup. */
  name?: string
  /** Says what comes first when it goes up, such as "Cheapest first". */
  ascText?: string
  /** Says what comes first when it goes down. */
  descText?: string
  /** The direction of the first press. Dates and scores usually start with `desc`. */
  first?: SortDirection
  /** A third press turns the sorting off. */
  clearable?: boolean
  /** The direction, or null when it does not sort. Leave it out inside a SortGroup. */
  value?: SortDirection | null
  defaultValue?: SortDirection | null
  onValueChange?: (value: SortDirection | null) => void
}) {
  const group = React.useContext(SortContext)
  const [inner, setInner] = React.useState(defaultValue)
  const direction = group
    ? group.sort?.by === name
      ? group.sort.direction
      : null
    : value !== undefined
      ? value
      : inner

  function press() {
    const second = first === "asc" ? "desc" : "asc"
    const next = direction === null ? first : direction === first ? second : clearable ? null : first
    setInner(next)
    onValueChange?.(next)
    group?.choose(next && { by: name, direction: next })
  }

  return (
    <Button
      data-slot="sort-button"
      data-direction={direction ?? undefined}
      variant={variant}
      className={cn(direction === null && "text-muted-foreground", className)}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) press()
      }}
      {...props}
    >
      <SortIcon direction={direction} />
      {children}
      {/* Both texts share one cell and roll past each other. The cell is only there while it sorts. */}
      <span
        className={cn(
          "-ml-1.5 grid transition-[grid-template-columns] duration-250 ease-out motion-reduce:transition-none",
          direction ? "grid-cols-[1fr]" : "grid-cols-[0fr]"
        )}
      >
        <span className="grid min-w-0 overflow-hidden text-left font-normal text-muted-foreground">
          {(["asc", "desc"] as const).map((way) => (
            <span
              key={way}
              aria-hidden={way !== direction}
              className={cn(
                "pl-1.5 transition-[translate,opacity] duration-250 ease-out [grid-area:1/1] motion-reduce:transition-none",
                way !== direction && "opacity-0",
                way !== direction && (way === "asc" ? "-translate-y-full" : "translate-y-full")
              )}
            >
              {way === "asc" ? ascText : descText}
            </span>
          ))}
        </span>
      </span>
      {direction ? null : <span className="sr-only">, not sorted</span>}
    </Button>
  )
}

/** Several sort buttons of which one is active. */
function SortGroup({
  value,
  defaultValue = null,
  onValueChange,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  /** Which button sorts and in which direction. */
  value?: Sort
  defaultValue?: Sort
  onValueChange?: (value: Sort) => void
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const sort = value !== undefined ? value : inner

  return (
    <SortContext
      value={{
        sort,
        choose: (next) => {
          setInner(next)
          onValueChange?.(next)
        },
      }}
    >
      <div
        role="group"
        aria-label="Sort by"
        data-slot="sort-group"
        className={cn("flex flex-wrap items-center gap-1.5", className)}
        {...props}
      />
    </SortContext>
  )
}

export { SortButton, SortGroup, type Sort, type SortDirection }
