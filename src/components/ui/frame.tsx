import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const frameVariants = cva("group/frame relative border", {
  variants: {
    variant: {
      // Solid in the dark, so frames that share an edge don't draw a brighter line there.
      plus: "dark:border-secondary",
      bracket: "border-transparent",
      crop: "dark:border-secondary",
      handles: "border-brand",
    },
  },
  defaultVariants: {
    variant: "plus",
  },
})

/* Each corner is drawn once, for the top left, then turned into place. */
const CORNERS = [
  "-top-px -left-px",
  "-top-px -right-px rotate-90",
  "-right-px -bottom-px rotate-180",
  "-bottom-px -left-px -rotate-90",
]

const MARKS = {
  plus: "M0.5 -4V5M-4 0.5H5",
  bracket: "M0.5 12V0.5H12",
  crop: "M0.5 -14V-5M-14 0.5H-5",
  handles: null,
}

/** A hairline frame with marks on its corners. */
function Frame({
  variant = "plus",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof frameVariants> & {
    /** What sits on the corners. `bracket` drops the frame and keeps only the corners. */
    variant?: "plus" | "bracket" | "crop" | "handles"
  }) {
  const mark = MARKS[variant]

  return (
    <div
      data-slot="frame"
      data-variant={variant}
      className={cn(frameVariants({ variant }), className)}
      {...props}
    >
      {children}
      {CORNERS.map((corner) =>
        mark ? (
          <svg
            key={corner}
            aria-hidden
            data-slot="frame-corner"
            viewBox="0 0 12 12"
            className={cn(
              "pointer-events-none absolute z-1 size-3 overflow-visible fill-none stroke-muted-foreground",
              corner
            )}
          >
            <path d={mark} />
          </svg>
        ) : (
          <span
            key={corner}
            aria-hidden
            data-slot="frame-corner"
            className={cn(
              "pointer-events-none absolute z-1 size-px before:absolute before:-inset-[3px] before:border before:border-brand before:bg-background",
              corner
            )}
          />
        )
      )}
    </div>
  )
}

/** A small caption that sits on the line of the frame. */
function FrameLabel({
  side = "top",
  align = "start",
  className,
  ...props
}: React.ComponentProps<"span"> & {
  /** Which line it sits on. */
  side?: "top" | "bottom"
  /** Where along the line. */
  align?: "start" | "center" | "end"
}) {
  return (
    <span
      data-slot="frame-label"
      data-side={side}
      data-align={align}
      className={cn(
        "absolute z-1 bg-background px-1.5 font-mono text-xs leading-4 whitespace-nowrap text-muted-foreground data-[side=bottom]:bottom-0 data-[side=bottom]:translate-y-1/2 data-[side=top]:top-0 data-[side=top]:-translate-y-1/2 data-[align=center]:left-1/2 data-[align=center]:-translate-x-1/2 data-[align=end]:right-3 data-[align=start]:left-3",
        "group-data-[variant=handles]/frame:rounded-sm group-data-[variant=handles]/frame:bg-brand group-data-[variant=handles]/frame:text-brand-foreground",
        className
      )}
      {...props}
    />
  )
}

export { Frame, FrameLabel, frameVariants }
