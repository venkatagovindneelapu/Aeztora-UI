import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const statusDotVariants = cva(
  "relative inline-flex size-2 shrink-0 rounded-full bg-current",
  {
    variants: {
      /** What the state means. The word next to it says which state it is. */
      variant: {
        neutral: "text-muted-foreground",
        brand: "text-brand",
        success: "text-success",
        warning: "text-warning",
        destructive: "text-destructive",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  }
)

function StatusDot({
  className,
  variant,
  pulse = false,
  hollow = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof statusDotVariants> & {
    /** Sends out a slow ring, for something that is happening right now. */
    pulse?: boolean
    /** Draws a ring instead of a dot, for something switched off or not started. */
    hollow?: boolean
  }) {
  return (
    <span
      data-slot="status-dot"
      aria-hidden={props["aria-label"] ? undefined : true}
      role={props["aria-label"] ? "img" : undefined}
      className={cn(
        statusDotVariants({ variant }),
        hollow && "border-[1.5px] border-current bg-transparent",
        className
      )}
      {...props}
    >
      {pulse ? (
        <span className="absolute inset-0 animate-ping rounded-full bg-current opacity-60 [animation-duration:1.8s] motion-reduce:hidden" />
      ) : null}
    </span>
  )
}

const statusVariants = cva(
  "inline-flex w-fit shrink-0 items-center font-medium whitespace-nowrap",
  {
    variants: {
      /** Plain sits in text and tables. Outline is a small pill. */
      appearance: {
        plain: "text-foreground",
        outline:
          "rounded-md border bg-card text-card-foreground shadow-control",
      },
      size: {
        sm: "gap-1.5 text-xs",
        default: "gap-2 text-sm",
      },
    },
    compoundVariants: [
      { appearance: "outline", size: "sm", className: "px-2 py-px" },
      { appearance: "outline", size: "default", className: "px-2.5 py-[3px]" },
    ],
    defaultVariants: {
      appearance: "plain",
      size: "default",
    },
  }
)

function Status({
  className,
  variant,
  appearance = "plain",
  size = "default",
  pulse,
  hollow,
  icon,
  children,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof statusVariants> &
  VariantProps<typeof statusDotVariants> & {
    /** Sends out a slow ring, for something that is happening right now. */
    pulse?: boolean
    /** Draws a ring instead of a dot, for something switched off or not started. */
    hollow?: boolean
    /** Shown in place of the dot, in the same colour. */
    icon?: React.ReactNode
  }) {
  return (
    <span
      data-slot="status"
      data-variant={variant ?? "neutral"}
      className={cn(statusVariants({ appearance, size }), className)}
      {...props}
    >
      {icon ? (
        <span
          data-slot="status-icon"
          aria-hidden="true"
          className={cn(
            statusDotVariants({ variant }),
            "rounded-none bg-transparent [&>svg]:size-full",
            size === "sm" ? "size-3" : "size-3.5"
          )}
        >
          {icon}
        </span>
      ) : (
        <StatusDot
          variant={variant}
          pulse={pulse}
          hollow={hollow}
          className={size === "sm" ? "size-1.5" : undefined}
        />
      )}
      <span data-slot="status-label" className="self-baseline">
        {children}
      </span>
    </span>
  )
}

export { Status, StatusDot, statusVariants, statusDotVariants }
