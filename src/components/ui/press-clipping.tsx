"use client"

import * as React from "react"
import { ChevronsDownUpIcon, ChevronsUpDownIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const mastheads = {
  serif: "font-serif text-2xl leading-none font-bold tracking-tight",
  caps: "text-lg leading-none font-bold tracking-[0.28em] uppercase",
  italic: "font-serif text-2xl leading-none font-medium italic",
  mono: "font-mono text-base leading-none font-medium tracking-tight lowercase",
}

/** A torn edge: small uneven steps along the bottom, the same every time. */
const teeth = [0, 5, 2, 7, 3, 6, 1, 4, 7, 2, 5, 0, 6, 3, 7, 1, 5, 2, 6, 4, 0]
const torn = `polygon(0 0, 100% 0, ${teeth.map((depth, place) => `${100 - (place / (teeth.length - 1)) * 100}% calc(100% - ${depth}px)`).join(", ")})`

function Around({ open, children }: { open: boolean; children: React.ReactNode }) {
  return (
    <span
      inert={!open}
      className={cn("grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none", open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}
    >
      <span className="block min-h-0 overflow-hidden">{children}</span>
    </span>
  )
}

/** A line from a newspaper with its masthead. The sentences around it can be opened, so nobody has to take it on trust. */
function PressClipping({
  paper,
  masthead = "serif",
  date,
  headline,
  before,
  after,
  byline,
  open,
  defaultOpen = false,
  onOpenChange,
  className,
  children,
  ...props
}: React.ComponentProps<"figure"> & {
  /** Name of the paper. */
  paper: string
  /** How its name is set. */
  masthead?: keyof typeof mastheads
  /** Date, page or section. It stands under the name. */
  date?: string
  headline?: string
  /** The sentences just before the quote. */
  before?: string
  /** The sentences just after it. */
  after?: string
  byline?: string
  /** Whether the lines around the quote are shown. Use with `onOpenChange`. */
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const [inner, setInner] = React.useState(defaultOpen)
  const shown = open ?? inner
  const extra = Boolean(before || after)

  return (
    <figure data-slot="press-clipping" data-open={shown ? "" : undefined} className={cn("w-full min-w-0 text-foreground drop-shadow-[0_6px_10px_rgb(0_0_0/0.16)]", className)} {...props}>
      <div className="bg-foreground/15 p-px pb-0" style={{ clipPath: torn }}>
        <div className="bg-card px-5 pt-5 pb-8" style={{ clipPath: torn }}>
          <header className="border-b-4 border-double border-foreground/40 pb-3 text-center">
            <p data-slot="press-clipping-masthead" className={mastheads[masthead]}>
              {paper}
            </p>
            {date ? <p className="mt-2 text-xs text-muted-foreground">{date}</p> : null}
          </header>
          {headline ? <p className="mt-4 font-serif text-sm font-semibold text-muted-foreground">{headline}</p> : null}
          <blockquote className="mt-3 font-serif text-base/7">
            {before ? (
              <Around open={shown}>
                <span className="block pb-2 text-muted-foreground">{before}</span>
              </Around>
            ) : null}
            <span className={cn("-ml-3 block pl-3 text-2xl/8 font-medium tracking-tight text-balance transition-shadow duration-300 motion-reduce:transition-none", shown && "shadow-[inset_2px_0_0_var(--brand)]")}>{children}</span>
            {after ? (
              <Around open={shown}>
                <span className="block pt-2 text-muted-foreground">{after}</span>
              </Around>
            ) : null}
          </blockquote>
          <figcaption className="mt-5 flex min-h-8 flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
            <span>{byline}</span>
            {extra ? (
              <Button
                variant="ghost"
                aria-expanded={shown}
                className="-mr-2.5"
                onClick={() => {
                  setInner(!shown)
                  onOpenChange?.(!shown)
                }}
              >
                {shown ? <ChevronsDownUpIcon data-icon="inline-start" /> : <ChevronsUpDownIcon data-icon="inline-start" />}
                {shown ? "Only the quote" : "In context"}
              </Button>
            ) : null}
          </figcaption>
        </div>
      </div>
    </figure>
  )
}

export { PressClipping }
