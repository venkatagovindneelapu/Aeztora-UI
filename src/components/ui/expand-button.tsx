"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"

const inset = { sm: "px-[5px]", default: "px-[7px]", lg: "px-[9px]" }

/** An icon that opens into words when you point at it or reach it with the keyboard. */
function ExpandButton({
  icon,
  children,
  open = false,
  labelSide = "end",
  size = "default",
  variant = "outline",
  className,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "size"> & {
  /** The icon that is always there. */
  icon: React.ReactNode
  /** The words. They are the name of the button too, also while they are folded away. */
  children: React.ReactNode
  /** Keeps the words open, for the active one in a row or on touch screens. */
  open?: boolean
  /** Where the words come out. Use `start` at the right edge of a page. */
  labelSide?: "start" | "end"
  size?: "sm" | "default" | "lg"
}) {
  const before = labelSide === "start"
  return (
    <Button
      data-slot="expand-button"
      data-open={open ? "" : undefined}
      variant={variant}
      size={size}
      className={cn("group/expand gap-0", inset[size], className)}
      {...props}
    >
      <span aria-hidden className={cn("contents", before && "[&>svg]:order-1")}>
        {icon}
      </span>
      {/* The column grows from nothing to the width of the words, so no width has to be measured. */}
      <span
        className={cn(
          "grid grid-cols-[0fr] transition-[grid-template-columns] duration-250 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none",
          "group-hover/expand:grid-cols-[1fr] group-focus-visible/expand:grid-cols-[1fr] group-data-open/expand:grid-cols-[1fr]"
        )}
      >
        <span className="min-w-0 overflow-hidden">
          <span
            className={cn(
              "inline-block opacity-0 transition-[opacity,translate] duration-250 ease-out motion-reduce:transition-none",
              "group-hover/expand:translate-x-0 group-hover/expand:opacity-100 group-focus-visible/expand:translate-x-0 group-focus-visible/expand:opacity-100 group-data-open/expand:translate-x-0 group-data-open/expand:opacity-100",
              before ? "translate-x-2 pr-1.5 pl-1" : "-translate-x-2 pr-1 pl-1.5"
            )}
          >
            {children}
          </span>
        </span>
      </span>
    </Button>
  )
}

export { ExpandButton }
