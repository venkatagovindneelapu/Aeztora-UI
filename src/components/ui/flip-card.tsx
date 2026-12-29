"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cn } from "@/lib/utils"

const FlipCardContext = React.createContext<{
  flipped: boolean
  axis: "horizontal" | "vertical"
  toggle: () => void
} | null>(null)

function useFlipCard() {
  const context = React.useContext(FlipCardContext)
  if (!context) throw new Error("FlipCard parts must be used within <FlipCard />")
  return context
}

/** A card with two sides. The taller side decides the height, so nothing jumps when it turns. */
function FlipCard({
  flipped: flippedProp,
  defaultFlipped = false,
  onFlippedChange,
  axis = "horizontal",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Whether the back is showing. Use with `onFlippedChange`. */
  flipped?: boolean
  /** Start with the back showing. */
  defaultFlipped?: boolean
  /** Called when the card turns. */
  onFlippedChange?: (flipped: boolean) => void
  /** Turn sideways like a page, or top over bottom like a notepad. */
  axis?: "horizontal" | "vertical"
}) {
  const root = React.useRef<HTMLDivElement>(null)
  const moveFocus = React.useRef(false)
  const [inner, setInner] = React.useState(defaultFlipped)
  const flipped = flippedProp ?? inner

  const toggle = () => {
    moveFocus.current = true
    setInner(!flipped)
    onFlippedChange?.(!flipped)
  }

  // The button that was pressed is now on the hidden side, so focus goes to its twin on the other one.
  React.useEffect(() => {
    if (!moveFocus.current) return
    moveFocus.current = false
    root.current
      ?.querySelector<HTMLElement>(
        "[data-slot=flip-card-side]:not([inert]) [data-slot=flip-card-trigger]"
      )
      ?.focus({ preventScroll: true })
  }, [flipped])

  return (
    <FlipCardContext.Provider value={{ flipped, axis, toggle }}>
      <div
        ref={root}
        data-slot="flip-card"
        data-flipped={flipped ? "" : undefined}
        className={cn("group/flip w-full text-sm perspective-[1200px]", className)}
        {...props}
      >
        <div
          className={cn(
            "grid h-full transform-3d transition-transform duration-600 ease-[cubic-bezier(0.3,1.25,0.5,1)] motion-reduce:transform-none! motion-reduce:transition-none",
            flipped && (axis === "horizontal" ? "rotate-y-180" : "rotate-x-180")
          )}
        >
          {children}
        </div>
      </div>
    </FlipCardContext.Provider>
  )
}

function FlipCardSide({
  side,
  className,
  ...props
}: React.ComponentProps<"div"> & { side: "front" | "back" }) {
  const { flipped, axis } = useFlipCard()
  const hidden = side === "front" ? flipped : !flipped

  return (
    <div
      data-slot="flip-card-side"
      data-side={side}
      inert={hidden}
      className={cn(
        "relative col-start-1 row-start-1 flex min-w-0 flex-col rounded-xl bg-card text-card-foreground shadow-raised ring-1 ring-foreground/10 backface-hidden",
        // Without movement the two sides fade into each other instead.
        "motion-reduce:transform-none! motion-reduce:transition-opacity motion-reduce:duration-200",
        side === "back" && (axis === "horizontal" ? "rotate-y-180" : "rotate-x-180"),
        hidden && "motion-reduce:opacity-0",
        className
      )}
      {...props}
    />
  )
}

/** The side people see first. */
function FlipCardFront(props: React.ComponentProps<"div">) {
  return <FlipCardSide side="front" {...props} />
}

/** The other side. It can't be reached by keyboard or screen reader until the card turns. */
function FlipCardBack(props: React.ComponentProps<"div">) {
  return <FlipCardSide side="back" {...props} />
}

/** Turns the card. Put one on each side. Use `cover` to make the whole side the button. */
function FlipCardTrigger({
  cover = false,
  className,
  onClick,
  ...props
}: ButtonPrimitive.Props & {
  /** Stretches the button over the whole side. Give it an `aria-label`. */
  cover?: boolean
}) {
  const { toggle } = useFlipCard()

  return (
    <ButtonPrimitive
      data-slot="flip-card-trigger"
      className={cn(
        "cursor-pointer outline-none focus-visible:ring-3 focus-visible:ring-ring/60",
        cover && "absolute inset-0 rounded-[inherit]",
        className
      )}
      onClick={(event) => {
        onClick?.(event)
        toggle()
      }}
      {...props}
    />
  )
}

export { FlipCard, FlipCardBack, FlipCardFront, FlipCardTrigger }
