import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const emptyVariants = cva(
  "group/empty flex w-full min-w-0 flex-1 flex-col items-center justify-center rounded-xl border-dashed text-center text-balance",
  {
    variants: {
      /** Outline draws a dashed frame, muted fills the area. The default has neither, for use inside a card. */
      variant: {
        default: "",
        outline: "border border-input",
        muted: "bg-muted",
      },
      /** Small suits a card or a table body. */
      size: {
        default: "gap-5 p-6",
        sm: "gap-3 p-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Empty({
  className,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof emptyVariants>) {
  return (
    <div
      data-slot="empty"
      data-variant={variant}
      data-size={size}
      className={cn(emptyVariants({ variant, size }), className)}
      {...props}
    />
  )
}

function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-header"
      className={cn("flex max-w-sm flex-col items-center gap-1.5", className)}
      {...props}
    />
  )
}

const emptyMediaVariants = cva(
  "mb-2 flex shrink-0 items-center justify-center group-data-[size=sm]/empty:mb-1 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      /** Icon sets one icon on a small sheet. Stack adds two sheets behind it. */
      variant: {
        default: "bg-transparent",
        icon: "size-9 rounded-lg bg-card text-foreground shadow-control ring-1 ring-foreground/10 group-data-[size=sm]/empty:size-8 [&_svg:not([class*='size-'])]:size-4",
        stack: "relative h-12 w-20 text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function EmptyMedia({
  className,
  variant = "default",
  children,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>) {
  return (
    <div
      data-slot="empty-icon"
      data-variant={variant}
      className={cn(emptyMediaVariants({ variant, className }))}
      {...props}
    >
      {variant === "stack" ? (
        <>
          <span
            aria-hidden="true"
            className="absolute size-9 -translate-x-4.5 translate-y-0.5 -rotate-10 rounded-lg bg-card ring-1 ring-foreground/10"
          />
          <span
            aria-hidden="true"
            className="absolute size-9 translate-x-4.5 translate-y-0.5 rotate-10 rounded-lg bg-card ring-1 ring-foreground/10"
          />
          <span className="relative flex size-11 items-center justify-center rounded-lg bg-card shadow-raised ring-1 ring-foreground/10 [&_svg:not([class*='size-'])]:size-5">
            {children}
          </span>
        </>
      ) : (
        children
      )}
    </div>
  )
}

function EmptyTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-title"
      className={cn("font-heading text-sm font-medium", className)}
      {...props}
    />
  )
}

function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <div
      data-slot="empty-description"
      className={cn(
        "text-sm/relaxed text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function EmptyContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-content"
      className={cn(
        "flex w-full max-w-sm min-w-0 flex-col items-center gap-2.5 text-sm text-balance",
        className
      )}
      {...props}
    />
  )
}

export {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  EmptyMedia,
}
