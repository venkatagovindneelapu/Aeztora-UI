"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { motion } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

type RailNavContextValue = {
  value: string | undefined
  select: (value: string) => void
  marker: string
}

const RailNavContext = React.createContext<RailNavContextValue | null>(null)
/** The place in the list. Labels arrive one after another. */
const PlaceContext = React.createContext(0)

/**
 * A rail of icons that keeps its own narrow place on the page. Point at it, or reach it with the keyboard,
 * and one sheet with all the names slides out over the page. Nothing on the page moves.
 */
function RailNav({
  value,
  defaultValue,
  onValueChange,
  open = false,
  label = "Main",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"nav">, "defaultValue"> & {
  /** The open page. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Keeps the names out, for example on a touch screen where nothing can be pointed at. */
  open?: boolean
  /** Names the navigation for screen readers. */
  label?: string
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const marker = React.useId()

  function select(next: string) {
    if (value === undefined) setInner(next)
    onValueChange?.(next)
  }

  return (
    <RailNavContext value={{ value: value ?? inner, select, marker }}>
      <nav
        data-slot="rail-nav"
        data-open={open || undefined}
        aria-label={label}
        className={cn(
          "group/rail relative z-20 h-full w-(--rail-width) shrink-0 border-r text-sm [--rail-surface:var(--card)] [--rail-open:--spacing(52)] [--rail-width:--spacing(14)]",
          className
        )}
        {...props}
      >
        <div
          data-slot="rail-nav-sheet"
          className={cn(
            "absolute inset-y-0 left-0 flex w-(--rail-open) flex-col bg-(--rail-surface) transition-[clip-path,box-shadow] duration-250 ease-out [clip-path:inset(0_calc(100%-var(--rail-width)+1px)_0_0)] motion-reduce:transition-none",
            "group-hover/rail:shadow-floating group-hover/rail:delay-75 group-hover/rail:[clip-path:inset(0_-3rem_0_0)]",
            "group-has-focus-visible/rail:shadow-floating group-has-focus-visible/rail:[clip-path:inset(0_-3rem_0_0)]",
            "group-data-open/rail:shadow-floating group-data-open/rail:[clip-path:inset(0_-3rem_0_0)]"
          )}
        >
          <span aria-hidden className="absolute inset-y-0 -right-px w-px bg-border" />
          <ul className="flex min-h-0 flex-1 flex-col gap-1 p-2 [scrollbar-width:none]">
            {React.Children.toArray(children).map((child, index) => (
              <PlaceContext key={index} value={index}>
                {child}
              </PlaceContext>
            ))}
          </ul>
        </div>
      </nav>
    </RailNavContext>
  )
}

const labelMotion =
  "-translate-x-2 opacity-0 transition-[translate,opacity] duration-200 ease-out group-hover/rail:translate-x-0 group-hover/rail:opacity-100 group-hover/rail:delay-(--rail-delay) group-has-focus-visible/rail:translate-x-0 group-has-focus-visible/rail:opacity-100 group-data-open/rail:translate-x-0 group-data-open/rail:opacity-100 motion-reduce:translate-x-0 motion-reduce:transition-none"

function RailNavItem({
  value,
  icon,
  count,
  className,
  render,
  children,
  ...props
}: useRender.ComponentProps<"button"> & {
  /** Id of the page. Leave it out for a button that opens something else. */
  value?: string
  icon: React.ReactNode
  /** Waiting things. A dot on the closed rail, a number on the open one. */
  count?: number
}) {
  const rail = React.useContext(RailNavContext)
  if (!rail) throw new Error("RailNavItem must be used within a RailNav.")
  const place = React.useContext(PlaceContext)
  const calm = useReducedMotion()
  const active = value !== undefined && rail.value === value

  const content = (
    <>
      <span
        data-slot="rail-nav-icon"
        className={cn(
          "relative flex size-10 shrink-0 items-center justify-center transition-colors duration-150 [&_svg:not([class*='size-'])]:size-4.5",
          active ? "text-primary-foreground" : "text-muted-foreground group-hover/rail-item:text-foreground"
        )}
      >
        {active ? (
          <motion.span
            layoutId={calm ? undefined : rail.marker}
            className="absolute inset-0.5 rounded-lg bg-primary shadow-control"
            transition={{ type: "spring", stiffness: 520, damping: 38 }}
          />
        ) : null}
        <span className="relative flex">{icon}</span>
        {count ? (
          <span
            aria-hidden
            className="absolute top-1.5 right-1.5 size-2 rounded-full bg-brand ring-2 ring-(--rail-surface) transition-[scale] duration-200 group-hover/rail:scale-0 group-has-focus-visible/rail:scale-0 group-data-open/rail:scale-0 motion-reduce:transition-none"
          />
        ) : null}
      </span>
      <span className={cn("min-w-0 flex-1 truncate font-medium", labelMotion)}>
        {children}
      </span>
      {count ? (
        <span className={cn("pr-3 text-xs text-muted-foreground tabular-nums", labelMotion)}>
          {count.toLocaleString("en-US")}
          <span className="sr-only"> waiting</span>
        </span>
      ) : null}
    </>
  )

  const element = useRender({
    defaultTagName: "button",
    render,
    props: mergeProps<"button">(
      {
        "aria-current": active ? "page" : undefined,
        className: cn(
          "group/rail-item flex w-full items-center gap-1.5 rounded-lg text-left text-muted-foreground outline-none hover:bg-foreground/5 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset data-active:text-foreground",
          className
        ),
        onClick: () => value !== undefined && rail.select(value),
        children: content,
        ...{ "data-slot": "rail-nav-item", "data-active": active ? "" : undefined },
        ...(render ? {} : { type: "button" as const }),
      },
      props
    ),
  })

  return (
    <li style={{ "--rail-delay": `${90 + place * 22}ms` } as React.CSSProperties}>
      {element}
    </li>
  )
}

/** Pushes everything after it to the bottom of the rail. */
function RailNavSpacer({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      role="presentation"
      data-slot="rail-nav-spacer"
      className={cn("min-h-2 flex-1", className)}
      {...props}
    />
  )
}

/** A thin line between two groups. */
function RailNavSeparator({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      role="separator"
      data-slot="rail-nav-separator"
      className={cn("mx-2 my-1 h-px shrink-0 bg-border", className)}
      {...props}
    />
  )
}

export { RailNav, RailNavItem, RailNavSpacer, RailNavSeparator }
