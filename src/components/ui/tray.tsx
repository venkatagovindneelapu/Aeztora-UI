import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "@/lib/utils"

/**
 * A muted tray that holds one or more white sheets. Headers and footers sit on the tray itself.
 * `--tray-inset` is the side padding shared by the header, the sheets and the footer, so their text lines up.
 */
function Tray({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="tray"
      className={cn(
        "flex min-w-0 flex-col gap-1 rounded-xl bg-muted p-1 text-sm ring-1 ring-foreground/5 [--tray-inset:--spacing(3)]",
        className
      )}
      {...props}
    />
  )
}

function TrayHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="tray-header"
      className={cn(
        "flex min-h-9 items-center gap-2 px-(--tray-inset) py-1 [&>svg]:shrink-0 [&>svg]:text-muted-foreground [&>svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function TrayTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="tray-title"
      className={cn(
        "min-w-0 truncate font-heading font-medium text-foreground",
        className
      )}
      {...props}
    />
  )
}

/** A quiet word next to the title, such as a count or a date. */
function TrayDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="tray-description"
      className={cn("min-w-0 truncate text-muted-foreground", className)}
      {...props}
    />
  )
}

/** The right end of a header or footer. Buttons move out to the corner, plain text stays in line with the sheet. */
function TrayAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="tray-action"
      className={cn(
        "ml-auto flex shrink-0 items-center gap-1 has-[button]:-mr-[calc(var(--tray-inset)-(--spacing(1)))]",
        className
      )}
      {...props}
    />
  )
}

/** The white sheet. Render it as a link or a button and it gets hover and focus styles. */
function TraySheet({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "min-w-0 rounded-lg bg-card p-(--tray-inset) text-card-foreground shadow-raised ring-1 ring-foreground/10 outline-none [a,button]:text-left [a,button]:transition-colors [a,button]:hover:bg-[color-mix(in_oklab,var(--card),var(--muted)_55%)] [a,button]:focus-visible:ring-3 [a,button]:focus-visible:ring-ring/50",
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "tray-sheet",
    },
  })
}

function TrayFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="tray-footer"
      className={cn(
        "flex min-h-8 items-center gap-2 px-(--tray-inset) py-1 text-xs text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  Tray,
  TrayAction,
  TrayDescription,
  TrayFooter,
  TrayHeader,
  TraySheet,
  TrayTitle,
}
