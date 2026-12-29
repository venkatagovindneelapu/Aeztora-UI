"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

function Label({
  className,
  required = false,
  optional = false,
  children,
  ...props
}: React.ComponentProps<"label"> & {
  /** Adds a red star. Put `required` on the input as well, so it is announced. */
  required?: boolean
  /** Adds a quiet "Optional" after the text. Pass a string to use your own word. */
  optional?: boolean | string
}) {
  return (
    <label
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50 peer-data-[disabled]:cursor-not-allowed peer-data-[disabled]:opacity-50",
        className
      )}
      {...props}
    >
      {children}
      {required ? (
        <span aria-hidden="true" className="-ml-1 text-destructive">
          *
        </span>
      ) : null}
      {optional ? (
        <span className="-ml-0.5 font-normal text-muted-foreground">
          {optional === true ? "Optional" : optional}
        </span>
      ) : null}
    </label>
  )
}

export { Label }
