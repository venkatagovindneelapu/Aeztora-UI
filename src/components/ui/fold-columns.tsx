"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

type FoldContext = {
  open: string[]
  toggle: (id: string) => void
}
const FoldColumnsContext = React.createContext<FoldContext | null>(null)

/** Columns of links. Below 32rem of its own width each column folds into one row. */
function FoldColumns({
  single = false,
  defaultOpen = [],
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Opening one fold closes the others. */
  single?: boolean
  /** Titles of the columns that start open on narrow screens. */
  defaultOpen?: string[]
}) {
  const [open, setOpen] = React.useState(defaultOpen)
  const toggle = (id: string) =>
    setOpen((now) =>
      now.includes(id) ? now.filter((one) => one !== id) : single ? [id] : [...now, id]
    )

  return (
    <FoldColumnsContext value={{ open, toggle }}>
      <div data-slot="fold-columns" className={cn("@container w-full text-sm", className)} {...props}>
        <div className="grid border-t @lg:grid-cols-[repeat(auto-fit,minmax(7.5rem,1fr))] @lg:gap-x-6 @lg:gap-y-10 @lg:border-t-0">
          {children}
        </div>
      </div>
    </FoldColumnsContext>
  )
}

/** One column. On narrow screens its title is the button that opens it. */
function FoldColumn({
  title,
  hint,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  title: string
  /** A taste of what is inside, shown on the closed row. */
  hint?: string
}) {
  const context = React.useContext(FoldColumnsContext)
  if (!context) throw new Error("FoldColumn must stand inside FoldColumns.")
  const id = React.useId()
  const open = context.open.includes(title)

  return (
    <section
      data-slot="fold-column"
      data-open={open ? "" : undefined}
      aria-labelledby={`${id}-title`}
      className={cn("group/fold min-w-0 border-b @lg:border-b-0", className)}
      {...props}
    >
      <h3 id={`${id}-title`} className="hidden border-b pb-3 font-medium @lg:block">
        {title}
      </h3>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-links`}
        onClick={() => context.toggle(title)}
        className="flex h-12 w-full items-center gap-3 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset @lg:hidden"
      >
        <span className="shrink-0 font-medium">{title}</span>
        <span className="min-w-0 flex-1 truncate text-right text-xs text-muted-foreground transition-[opacity,translate] duration-200 group-data-open/fold:translate-x-2 group-data-open/fold:opacity-0 motion-reduce:transition-none">
          {hint}
        </span>
        <span aria-hidden className="relative size-3 shrink-0">
          <span className="absolute inset-x-0 top-1/2 h-px bg-foreground" />
          <span className="absolute inset-x-0 top-1/2 h-px rotate-90 bg-foreground transition-transform duration-200 group-data-open/fold:rotate-0 motion-reduce:transition-none" />
        </span>
      </button>
      <div
        id={`${id}-links`}
        className="hidden duration-250 ease-out group-data-open/fold:block motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-top-2 @lg:block @lg:animate-none"
      >
        <ul className="@lg:pt-2">{children}</ul>
      </div>
    </section>
  )
}

function FoldLink({
  badge,
  className,
  children,
  ...props
}: React.ComponentProps<"a"> & {
  /** A short word after the link, such as `New` or a number of open jobs. */
  badge?: React.ReactNode
}) {
  return (
    <li data-slot="fold-link" className="last:max-@lg:pb-3">
      <a
        className={cn(
          "group/link relative flex min-h-8 items-center gap-2 text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
          className
        )}
        {...props}
      >
        <span
          aria-hidden
          className="absolute left-0 h-px w-2.5 origin-left scale-x-0 bg-foreground transition-transform duration-200 group-hover/link:scale-x-100 group-focus-visible/link:scale-x-100 motion-reduce:transition-none"
        />
        <span className="min-w-0 truncate transition-transform duration-200 group-hover/link:translate-x-4 group-focus-visible/link:translate-x-4 motion-reduce:transition-none">
          {children}
        </span>
        {badge != null ? (
          <span className="shrink-0 rounded-sm bg-muted px-1.5 text-[0.7rem]/4.5 font-medium text-foreground tabular-nums ring-1 ring-foreground/10 ring-inset">
            {badge}
          </span>
        ) : null}
      </a>
    </li>
  )
}

export { FoldColumn, FoldColumns, FoldLink }
