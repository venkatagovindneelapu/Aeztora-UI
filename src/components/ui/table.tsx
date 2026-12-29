"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

type TableProps = React.ComponentProps<"table"> & {
  /** `tray` puts the headings and totals on a muted tray and the rows on a white sheet. */
  variant?: "default" | "tray"
  /** Row height. `compact` for long lists, `comfortable` when rows hold avatars or two lines. */
  density?: "compact" | "default" | "comfortable"
  /** Keeps the headings in view while the rows scroll. Give the container a `max-h-*` with `containerClassName`. */
  stickyHeader?: boolean
  /** Classes for the scrolling box around the table. */
  containerClassName?: string
}

/* Rows become one sheet: hairlines on the cells, rounded-xs only at the four outer corners. */
const traySheet = cn(
  "[&_tbody_td]:border-b [&_tbody_td]:border-foreground/10 [&_tbody_td]:bg-card [&_tbody_td]:transition-colors",
  "[&_tbody_td:first-child]:border-l [&_tbody_td:last-child]:border-r [&_tbody_tr:first-child>td]:border-t",
  "[&_tbody_tr:first-child>td:first-child]:rounded-tl-lg [&_tbody_tr:first-child>td:last-child]:rounded-tr-lg",
  "[&_tbody_tr:last-child>td:first-child]:rounded-bl-lg [&_tbody_tr:last-child>td:last-child]:rounded-br-lg",
  "[&_tbody_tr:hover>td]:bg-[color-mix(in_oklab,var(--card),var(--muted)_55%)] [&_tbody_tr[data-state=selected]>td]:bg-muted",
  "[&_:is(thead,tfoot)_tr>*]:border-transparent [&_:is(thead,tfoot)_tr>:first-child]:border-l [&_:is(thead,tfoot)_tr>:last-child]:border-r",
  "[&_tfoot]:border-0 [&_tfoot]:bg-transparent [&_tr:hover]:bg-transparent"
)

function Table({
  className,
  containerClassName,
  variant = "default",
  density = "default",
  stickyHeader = false,
  ...props
}: TableProps) {
  const container = (
    <div
      data-slot="table-container"
      data-variant={variant}
      data-density={density}
      data-sticky={stickyHeader || undefined}
      className={cn(
        "group/table relative w-full overflow-x-auto",
        variant === "tray" && "rounded-lg",
        stickyHeader && "overflow-y-auto",
        containerClassName
      )}
    >
      <table
        data-slot="table"
        className={cn(
          "w-full caption-bottom text-sm",
          variant === "tray" && ["border-separate border-spacing-0", traySheet],
          className
        )}
        {...props}
      />
    </div>
  )

  if (variant === "default") return container

  /* The tray stays still while the sheet scrolls inside it. */
  return (
    <div
      data-slot="table-tray"
      className="w-full rounded-xl bg-muted p-1 pt-0 ring-1 ring-foreground/5"
    >
      {container}
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("[&_tr]:border-b", className)}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
        className
      )}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted",
        className
      )}
      {...props}
    />
  )
}

function TableHead({
  className,
  numeric,
  ...props
}: React.ComponentProps<"th"> & {
  /** Lines the heading up with a column of numbers. */
  numeric?: boolean
}) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0",
        "group-data-[density=compact]/table:h-8 group-data-[variant=tray]/table:h-9 group-data-[variant=tray]/table:px-3 group-data-[variant=tray]/table:text-[0.8rem] group-data-[variant=tray]/table:text-muted-foreground",
        "group-data-sticky/table:sticky group-data-sticky/table:top-0 group-data-sticky/table:z-10 group-data-sticky/table:bg-background group-data-[variant=tray]/table:bg-muted",
        "group-data-[variant=default]/table:group-data-sticky/table:shadow-[inset_0_-1px_0_var(--border)]",
        numeric && "text-right",
        className
      )}
      {...props}
    />
  )
}

function TableCell({
  className,
  numeric,
  ...props
}: React.ComponentProps<"td"> & {
  /** Right-aligns the value and gives every digit the same width, so columns of numbers line up. */
  numeric?: boolean
}) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0",
        "group-data-[density=comfortable]/table:py-3 group-data-[density=compact]/table:py-1 group-data-[variant=tray]/table:px-3",
        numeric && "text-right tabular-nums",
        className
      )}
      {...props}
    />
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn(
        "mt-4 text-sm text-muted-foreground group-data-[variant=tray]/table:mt-1 group-data-[variant=tray]/table:mb-1 group-data-[variant=tray]/table:text-xs",
        className
      )}
      {...props}
    />
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
