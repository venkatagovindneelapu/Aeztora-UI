import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const inputVariants = cva(
  "w-full min-w-0 border border-input bg-transparent py-1 text-sm text-ellipsis text-foreground shadow-control transition-[color,background-color,border-color,box-shadow] outline-none autofill:bg-clip-text pointer-coarse:text-base file:mr-2.5 file:-ml-1 file:inline-flex file:h-5.5 file:cursor-pointer file:items-center file:rounded-md file:border-0 file:bg-secondary file:px-2 file:text-xs file:font-medium file:text-secondary-foreground hover:file:bg-accent dark:file:bg-input/60 placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 disabled:shadow-none aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&[readonly]]:bg-muted/60 [&[readonly]]:shadow-none dark:[&[readonly]]:bg-transparent",
  {
    variants: {
      size: {
        sm: "h-7 rounded-[min(var(--radius-md),12px)] px-2 file:h-5 text-[0.8rem]",
        default: "h-8 rounded-lg px-2.5",
        lg: "h-9 rounded-lg px-3",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

function Input({
  className,
  type,
  size = "default",
  ...props
}: Omit<React.ComponentProps<"input">, "size"> & {
  /** Height of the field: 28, 32 or 36px. A number still sets the plain HTML `size`. */
  size?: "sm" | "default" | "lg" | number
}) {
  const htmlSize = typeof size === "number" ? size : undefined

  return (
    <InputPrimitive
      type={type}
      size={htmlSize}
      data-slot="input"
      className={cn(
        inputVariants({ size: typeof size === "number" ? "default" : size }),
        className
      )}
      {...props}
    />
  )
}

export { Input, inputVariants }
