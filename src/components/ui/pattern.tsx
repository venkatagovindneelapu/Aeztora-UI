"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const patternVariants = cva(
  "pointer-events-none absolute inset-0 size-full rounded-[inherit] select-none",
  {
    variants: {
      variant: {
        grid: "text-foreground/12 dark:text-foreground/14",
        dots: "text-foreground/25",
        crosses: "text-foreground/20",
        diagonal: "text-foreground/12 dark:text-foreground/14",
        lines: "text-foreground/12 dark:text-foreground/14",
      },
      fade: {
        none: "",
        edges:
          "mask-radial-[50%_50%] mask-radial-from-25% mask-radial-to-100% mask-radial-at-center",
        top: "mask-t-from-0% mask-t-to-100%",
        bottom: "mask-b-from-0% mask-b-to-100%",
        left: "mask-l-from-0% mask-l-to-100%",
        right: "mask-r-from-0% mask-r-to-100%",
      },
    },
    defaultVariants: {
      variant: "grid",
      fade: "none",
    },
  }
)

type PatternVariant = "grid" | "dots" | "crosses" | "diagonal" | "lines"

const DEFAULT_SIZE: Record<PatternVariant, number> = {
  grid: 24,
  dots: 16,
  crosses: 24,
  diagonal: 8,
  lines: 12,
}

/** Thin line work that fills its parent. The parent needs `relative`. */
function Pattern({
  variant = "grid",
  size = DEFAULT_SIZE[variant],
  weight = 1,
  fade = "none",
  className,
  ...props
}: React.ComponentProps<"svg"> &
  VariantProps<typeof patternVariants> & {
    /** The drawing to repeat. */
    variant?: PatternVariant
    /** Distance between two marks, in px. Each drawing has its own default. */
    size?: number
    /** Line width in px. For dots it is the radius. */
    weight?: number
    /** Lets the pattern run out towards one side, or on all of them. */
    fade?: "none" | "edges" | "top" | "bottom" | "left" | "right"
  }) {
  const id = React.useId()
  // One-pixel strokes need a half-pixel centre to stay sharp.
  const middle =
    Math.floor(size / 2) + (variant === "dots" ? 0 : (weight % 2) / 2)
  const arm = Math.max(2, Math.round(size / 8))

  return (
    <svg
      aria-hidden
      data-slot="pattern"
      data-variant={variant}
      className={cn(patternVariants({ variant, fade }), className)}
      {...props}
    >
      <defs>
        <pattern
          id={id}
          width={size}
          height={size}
          patternUnits="userSpaceOnUse"
          patternTransform={variant === "diagonal" ? "rotate(45)" : undefined}
        >
          {variant === "dots" ? (
            <circle cx={middle} cy={middle} r={weight} fill="currentColor" />
          ) : (
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth={weight}
              d={
                {
                  grid: `M${middle} 0V${size}M0 ${middle}H${size}`,
                  crosses: `M${middle} ${middle - arm - 0.5}v${arm * 2 + 1}M${middle - arm - 0.5} ${middle}h${arm * 2 + 1}`,
                  diagonal: `M${middle} 0V${size}`,
                  lines: `M0 ${middle}H${size}`,
                }[variant]
              }
            />
          )}
        </pattern>
      </defs>
      {/* Starts from the middle, on a whole pixel, so both sides end the same way. */}
      <rect
        x="-100%"
        y="-100%"
        width="200%"
        height="200%"
        fill={`url(#${id})`}
        style={{
          transformBox: "view-box",
          transform: "translate(round(50%, 1px), round(50%, 1px))",
        }}
      />
    </svg>
  )
}

export { Pattern, patternVariants }
