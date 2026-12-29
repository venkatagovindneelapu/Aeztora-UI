"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const segmentedControlVariants = cva(
  "group/segmented-control relative isolate inline-flex max-w-full items-stretch gap-0.5 rounded-lg bg-muted p-[3px] text-muted-foreground ring-1 ring-foreground/5 ring-inset data-disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "h-7 text-[0.8rem]",
        default: "h-8 text-sm",
        lg: "h-9 text-sm",
      },
      fullWidth: {
        true: "flex w-full",
        false: "w-fit",
      },
    },
    defaultVariants: {
      size: "default",
      fullWidth: false,
    },
  }
)

/**
 * Moves the thumb under the chosen item. It writes to the element directly, so choosing never re-renders the group,
 * and it only shows the thumb once it knows where it goes, so nothing slides on load.
 */
function useThumb() {
  const root = React.useRef<HTMLDivElement>(null)
  const thumb = React.useRef<HTMLSpanElement>(null)

  React.useLayoutEffect(() => {
    const node = root.current
    const mark = thumb.current
    if (!node || !mark) return

    const place = () => {
      const active = node.querySelector<HTMLElement>(
        "[data-slot=segmented-control-item][data-checked]"
      )
      if (!active) {
        node.removeAttribute("data-thumb")
        return
      }
      const first = !node.hasAttribute("data-thumb")
      if (first) mark.style.transition = "none"
      mark.style.width = `${active.offsetWidth}px`
      mark.style.translate = `${active.offsetLeft}px 0`
      if (first) {
        node.setAttribute("data-thumb", "")
        // Read the layout once, so the first position is not animated.
        void mark.offsetWidth
        mark.style.transition = ""
      }
    }

    place()
    const sizes = new ResizeObserver(place)
    sizes.observe(node)
    const changes = new MutationObserver(place)
    changes.observe(node, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["data-checked"],
    })
    return () => {
      sizes.disconnect()
      changes.disconnect()
    }
  }, [])

  return { root, thumb }
}

function SegmentedControl({
  className,
  size = "default",
  variant = "default",
  fullWidth = false,
  children,
  ...props
}: RadioGroupPrimitive.Props &
  VariantProps<typeof segmentedControlVariants> & {
    /** `default` lifts the chosen item as a white sheet. `ink` fills it with the primary colour. */
    variant?: "default" | "ink"
    /** Stretch to the width of the parent and give every item an equal share. */
    fullWidth?: boolean
  }) {
  const { root, thumb } = useThumb()

  return (
    <RadioGroupPrimitive
      ref={root}
      data-slot="segmented-control"
      data-size={size}
      data-variant={variant}
      data-full-width={fullWidth ? "" : undefined}
      className={cn(segmentedControlVariants({ size, fullWidth }), className)}
      {...props}
    >
      <span
        ref={thumb}
        aria-hidden
        data-slot="segmented-control-thumb"
        className={cn(
          "pointer-events-none absolute top-[3px] bottom-[3px] left-0 z-0 rounded-[calc(var(--radius-lg)-3px)] opacity-0 transition-[translate,width] duration-200 ease-out group-data-thumb/segmented-control:opacity-100 motion-reduce:transition-none",
          variant === "ink"
            ? "bg-primary shadow-control"
            : "bg-card shadow-raised ring-1 ring-foreground/10 dark:bg-[color-mix(in_oklab,var(--foreground)_14%,transparent)]"
        )}
      />
      {children}
    </RadioGroupPrimitive>
  )
}

function SegmentedControlItem({
  className,
  square = false,
  ...props
}: RadioPrimitive.Root.Props & {
  /** A square item for a lone icon. Give it an `aria-label`. */
  square?: boolean
}) {
  return (
    <RadioPrimitive.Root
      data-slot="segmented-control-item"
      className={cn(
        "relative z-1 inline-flex min-w-0 cursor-default items-center justify-center gap-1.5 rounded-[calc(var(--radius-lg)-3px)] px-2.5 font-medium whitespace-nowrap outline-none select-none transition-colors duration-150 group-data-[size=lg]/segmented-control:px-3 group-data-[size=sm]/segmented-control:gap-1 group-data-[size=sm]/segmented-control:px-2 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-checked:text-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 group-data-[size=sm]/segmented-control:[&_svg:not([class*='size-'])]:size-3.5",
        "group-data-[variant=ink]/segmented-control:data-checked:text-primary-foreground",
        // Until the thumb has been measured, the chosen item paints itself. This is what server-rendered pages show first.
        "in-[[data-slot=segmented-control]:not([data-thumb])]:data-checked:bg-card in-[[data-slot=segmented-control]:not([data-thumb])]:data-checked:ring-1 in-[[data-slot=segmented-control]:not([data-thumb])]:data-checked:ring-foreground/10 dark:in-[[data-slot=segmented-control]:not([data-thumb])]:data-checked:bg-[color-mix(in_oklab,var(--foreground)_14%,transparent)]",
        "in-[[data-variant=ink]:not([data-thumb])]:data-checked:bg-primary! in-[[data-variant=ink]:not([data-thumb])]:data-checked:ring-0",
        "group-data-full-width/segmented-control:flex-1",
        square && "aspect-square px-0!",
        className
      )}
      {...props}
    />
  )
}

export { SegmentedControl, SegmentedControlItem, segmentedControlVariants }
