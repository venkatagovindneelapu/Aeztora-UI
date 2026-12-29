"use client"

import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"
import { cn } from "@/lib/utils"

function Separator({
  className,
  orientation = "horizontal",
  variant = "solid",
  ...props
}: SeparatorPrimitive.Props & {
  /** `dashed` is for a softer break, such as the line above a total. */
  variant?: "solid" | "dashed"
}) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      data-variant={variant}
      orientation={orientation}
      className={cn(
        "shrink-0 data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch",
        variant === "dashed"
          ? "border-dashed border-foreground/20 data-horizontal:border-t data-vertical:border-l"
          : "bg-border",
        className
      )}
      {...props}
    />
  )
}

export { Separator }
