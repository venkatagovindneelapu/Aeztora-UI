import * as React from "react"
import { ArrowUpRightIcon } from "lucide-react"
import { cn } from "@/lib/utils"

/** The names of the people who use your product, in a quiet row or in a grid of hairlines. */
function LogoCloud({
  layout = "row",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  /** A loose row, or cells with hairlines on a tray. */
  layout?: "row" | "grid"
}) {
  return (
    <div
      data-slot="logo-cloud"
      data-layout={layout}
      className={cn(
        "group/logo-cloud @container/logo-cloud flex w-full min-w-0 flex-col data-[layout=grid]:rounded-xl data-[layout=grid]:bg-muted data-[layout=grid]:p-1 data-[layout=grid]:ring-1 data-[layout=grid]:ring-foreground/10 data-[layout=row]:gap-6",
        className
      )}
      {...props}
    />
  )
}

/** The line above the names. */
function LogoCloudTitle({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="logo-cloud-title"
      className={cn(
        "text-sm text-pretty text-muted-foreground group-data-[layout=grid]/logo-cloud:flex group-data-[layout=grid]/logo-cloud:min-h-9 group-data-[layout=grid]/logo-cloud:items-center group-data-[layout=grid]/logo-cloud:justify-between group-data-[layout=grid]/logo-cloud:gap-4 group-data-[layout=grid]/logo-cloud:px-3 group-data-[layout=grid]/logo-cloud:pb-1 group-data-[layout=row]/logo-cloud:text-center",
        className
      )}
      {...props}
    />
  )
}

/* The last column and the last row get no cross, because their hairlines meet the edge of the sheet. */
const wide = {
  3: "@lg/logo-cloud:grid-cols-3 @lg/logo-cloud:*:nth-[3n]:[--logo-tick:none] @lg/logo-cloud:*:nth-last-[-n+3]:[--logo-tick:none]",
  4: "@lg/logo-cloud:grid-cols-4 @lg/logo-cloud:*:nth-[4n]:[--logo-tick:none] @lg/logo-cloud:*:nth-last-[-n+4]:[--logo-tick:none]",
  5: "@lg/logo-cloud:grid-cols-5 @lg/logo-cloud:*:nth-[5n]:[--logo-tick:none] @lg/logo-cloud:*:nth-last-[-n+5]:[--logo-tick:none]",
  6: "@lg/logo-cloud:grid-cols-6 @lg/logo-cloud:*:nth-[6n]:[--logo-tick:none] @lg/logo-cloud:*:nth-last-[-n+6]:[--logo-tick:none]",
}

/** The list itself. It keeps the hairlines right for any number of names. */
function LogoCloudList({
  columns = 4,
  ticks = false,
  className,
  children,
  ...props
}: React.ComponentProps<"ul"> & {
  /** Cells next to each other when there is room. A narrow page always gets two. Only for the grid. */
  columns?: 3 | 4 | 5 | 6
  /** Draws a small cross where the hairlines meet. Only for the grid. */
  ticks?: boolean
}) {
  const list = (
    <ul
      data-slot="logo-cloud-list"
      data-ticks={ticks ? "" : undefined}
      className={cn(
        "group/logo-cloud-list min-w-0 group-data-[layout=row]/logo-cloud:flex group-data-[layout=row]/logo-cloud:flex-wrap group-data-[layout=row]/logo-cloud:items-center group-data-[layout=row]/logo-cloud:justify-center group-data-[layout=row]/logo-cloud:gap-x-9 group-data-[layout=row]/logo-cloud:gap-y-5",
        "group-data-[layout=grid]/logo-cloud:-mr-px group-data-[layout=grid]/logo-cloud:-mb-px group-data-[layout=grid]/logo-cloud:grid",
        "grid-cols-2 @max-lg/logo-cloud:*:nth-[2n]:[--logo-tick:none] @max-lg/logo-cloud:*:nth-last-[-n+2]:[--logo-tick:none]",
        wide[columns],
        className
      )}
      {...props}
    >
      {children}
    </ul>
  )

  return (
    <div
      data-slot="logo-cloud-sheet"
      className="min-w-0 group-data-[layout=grid]/logo-cloud:overflow-hidden group-data-[layout=grid]/logo-cloud:rounded-lg group-data-[layout=grid]/logo-cloud:bg-card group-data-[layout=grid]/logo-cloud:shadow-raised group-data-[layout=grid]/logo-cloud:ring-1 group-data-[layout=grid]/logo-cloud:ring-foreground/10"
    >
      {list}
    </div>
  )
}

/** One name. Put your own SVG logo in it, or a LogoCloudWordmark. */
function LogoCloudItem({
  href,
  note,
  className,
  children,
  ...props
}: React.ComponentProps<"li"> & {
  /** Makes the whole cell a link, for example to a customer story. */
  href?: string
  /** A short line that slides in when you point at the cell. It is always there on touch screens. */
  note?: React.ReactNode
}) {
  const inside = (
    <>
      <span
        className={cn(
          "flex min-w-0 items-center justify-center transition-[translate,color] duration-200 ease-out motion-reduce:transition-none",
          note &&
            "group-hover/logo-cell:-translate-y-2.5 group-focus-visible/logo-cell:-translate-y-2.5 pointer-coarse:-translate-y-2.5"
        )}
      >
        {children}
      </span>
      {note ? (
        <span className="absolute inset-x-2 bottom-4 flex translate-y-1.5 items-center justify-center gap-0.5 text-center text-xs text-muted-foreground opacity-0 transition-[translate,opacity] duration-200 ease-out group-hover/logo-cell:translate-y-0 group-hover/logo-cell:opacity-100 group-focus-visible/logo-cell:translate-y-0 group-focus-visible/logo-cell:opacity-100 motion-reduce:transition-none pointer-coarse:translate-y-0 pointer-coarse:opacity-100">
          {note}
          {href ? <ArrowUpRightIcon aria-hidden className="size-3" /> : null}
        </span>
      ) : null}
    </>
  )
  const cell = cn(
    "group/logo-cell relative flex min-w-0 items-center justify-center text-foreground/70 transition-colors hover:text-foreground",
    "group-data-[layout=grid]/logo-cloud:h-24 group-data-[layout=grid]/logo-cloud:px-3"
  )

  return (
    <li
      data-slot="logo-cloud-item"
      className={cn(
        "relative min-w-0 group-data-[layout=grid]/logo-cloud:border-r group-data-[layout=grid]/logo-cloud:border-b",
        "before:[display:var(--logo-tick)] group-data-ticks/logo-cloud-list:before:absolute group-data-ticks/logo-cloud-list:before:-right-1 group-data-ticks/logo-cloud-list:before:-bottom-px group-data-ticks/logo-cloud-list:before:z-1 group-data-ticks/logo-cloud-list:before:h-px group-data-ticks/logo-cloud-list:before:w-[7px] group-data-ticks/logo-cloud-list:before:bg-foreground/60",
        "after:[display:var(--logo-tick)] group-data-ticks/logo-cloud-list:after:absolute group-data-ticks/logo-cloud-list:after:-right-px group-data-ticks/logo-cloud-list:after:-bottom-1 group-data-ticks/logo-cloud-list:after:z-1 group-data-ticks/logo-cloud-list:after:h-[7px] group-data-ticks/logo-cloud-list:after:w-px group-data-ticks/logo-cloud-list:after:bg-foreground/60",
        className
      )}
      {...props}
    >
      {href ? (
        <a
          href={href}
          className={cn(cell, "outline-none hover:bg-muted/60 focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset active:bg-muted")}
        >
          {inside}
        </a>
      ) : (
        <div className={cell}>{inside}</div>
      )}
    </li>
  )
}

const shapes = {
  ring: "M12 2a10 10 0 1 0 10 10h-6a4 4 0 1 1-4-4V2Z",
  steps: "M2 22v-7h6.5V8.5H15V2h7v20H2Z",
  split: "M11 2a8 8 0 0 0 0 16V2ZM13 6a8 8 0 0 1 0 16V6Z",
  pinwheel: "M2 2a9 9 0 0 1 9 9H2V2ZM13 2h9a9 9 0 0 1-9 9V2ZM22 22a9 9 0 0 1-9-9h9v9ZM11 22H2a9 9 0 0 1 9-9v9Z",
  stripes: "M1 21 8 3h5L6 21H1ZM11 21l7-18h5l-7 18h-5Z",
  orbit: "M10 5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM20 1.5a2.75 2.75 0 1 0 0 5.5 2.75 2.75 0 0 0 0-5.5Z",
  fold: "M2 3h20L12 13 2 3ZM2 7l10 10L22 7v14H2V7Z",
  blocks: "M2 2h9v9H2V2ZM13 2h9v9h-9V2ZM13 13h9v9h-9v-9Z",
}

/** A name in type with a simple geometric mark. Use it until you have the real logo files. */
function LogoCloudWordmark({
  shape,
  className,
  children,
  ...props
}: React.ComponentProps<"span"> & {
  /** The mark before the name. Leave it out for type only. */
  shape?: "ring" | "steps" | "split" | "pinwheel" | "stripes" | "orbit" | "fold" | "blocks"
}) {
  return (
    <span data-slot="logo-cloud-wordmark" className={cn("inline-flex max-w-full items-center gap-2 text-base font-semibold tracking-tight whitespace-nowrap", className)} {...props}>
      {shape ? (
        <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="size-[1.15em] shrink-0">
          <path d={shapes[shape]} />
        </svg>
      ) : null}
      {children}
    </span>
  )
}

export { LogoCloud, LogoCloudItem, LogoCloudList, LogoCloudTitle, LogoCloudWordmark }
