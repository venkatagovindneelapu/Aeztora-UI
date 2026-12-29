"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

type BentoLook = "tray" | "card" | "flat"

const BentoContext = React.createContext<{
  columns: number
  look: BentoLook
  reveal: boolean
}>({ columns: 3, look: "tray", reveal: false })

/*
 * Three stages, measured on the grid itself and not on the window:
 * one column, then two across (a lone cell fills its row), then the full grid.
 * Cells never need to know which stage is on. The full stage hands them
 * `--bento-direction` and `--bento-side` for cells that lie on their side.
 */
const bentoGridVariants = cva(
  "flex grid-flow-dense auto-rows-[minmax(var(--bento-row),auto)] grid-cols-[repeat(var(--bento-columns),minmax(0,1fr))] flex-col gap-(--bento-gap) @lg/bento:flex-row @lg/bento:flex-wrap",
  {
    variants: {
      look: {
        tray: "",
        card: "",
        // The gaps are the lines: one sheet, ruled into cells.
        flat: "overflow-clip rounded-xl bg-border ring-1 ring-border [--bento-gap:1px]",
      },
      fullAt: {
        sm: "@xl/bento:grid @xl/bento:[--bento-direction:row] @xl/bento:[--bento-side:40%]",
        md: "@2xl/bento:grid @2xl/bento:[--bento-direction:row] @2xl/bento:[--bento-side:40%]",
        lg: "@4xl/bento:grid @4xl/bento:[--bento-direction:row] @4xl/bento:[--bento-side:40%]",
        xl: "@5xl/bento:grid @5xl/bento:[--bento-direction:row] @5xl/bento:[--bento-side:40%]",
      },
    },
    defaultVariants: {
      look: "tray",
      fullAt: "lg",
    },
  }
)

const bentoCellVariants = cva(
  "group/bento-cell relative flex min-h-[calc(var(--bento-row)*var(--bento-rows)+var(--bento-gap)*(var(--bento-rows)_-_1))] min-w-0 grow outline-none [a,button]:text-left [a,button]:transition-colors [a,button]:focus-visible:z-1 [a,button]:focus-visible:ring-3 [a,button]:focus-visible:ring-ring/50 motion-reduce:transition-none",
  {
    variants: {
      look: {
        tray: "gap-1 rounded-xl bg-muted p-1 text-sm ring-1 ring-foreground/5 [--bento-inset:--spacing(3)] [a,button]:hover:bg-[color-mix(in_oklab,var(--muted),var(--foreground)_4%)]",
        card: "overflow-clip rounded-xl bg-card text-sm text-card-foreground shadow-raised ring-1 ring-foreground/10 [--bento-inset:--spacing(4)] [a,button]:hover:bg-[color-mix(in_oklab,var(--card),var(--muted)_55%)]",
        flat: "bg-background text-sm [--bento-inset:--spacing(5)] [a,button]:hover:bg-[color-mix(in_oklab,var(--background),var(--muted)_55%)]",
      },
      // Two across in the middle stage. A cell that takes half the grid or more gets the whole row.
      wide: {
        true: "@lg/bento:basis-full",
        false: "@lg/bento:basis-[calc(50%-var(--bento-gap)/2)]",
      },
      orientation: {
        vertical: "flex-col",
        horizontal: "[flex-direction:var(--bento-direction,column)]",
      },
      reveal: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      {
        // Trays and cards arrive whole.
        look: ["tray", "card"],
        reveal: true,
        className:
          "group-data-[reveal=waiting]/bento:translate-y-3 group-data-[reveal=waiting]/bento:opacity-0 group-data-[reveal=showing]/bento:transition-[opacity,translate] group-data-[reveal=showing]/bento:delay-[var(--bento-delay,0ms)] group-data-[reveal=showing]/bento:duration-500 group-data-[reveal=showing]/bento:ease-out motion-reduce:translate-none! motion-reduce:opacity-100!",
      },
      {
        // A ruled sheet stays where it is and fills in.
        look: "flat",
        reveal: true,
        className:
          "group-data-[reveal=waiting]/bento:*:translate-y-3 group-data-[reveal=waiting]/bento:*:opacity-0 group-data-[reveal=showing]/bento:*:transition-[opacity,translate] group-data-[reveal=showing]/bento:*:delay-[var(--bento-delay,0ms)] group-data-[reveal=showing]/bento:*:duration-500 group-data-[reveal=showing]/bento:*:ease-out motion-reduce:*:translate-none! motion-reduce:*:opacity-100!",
      },
    ],
    defaultVariants: {
      look: "tray",
      wide: false,
      orientation: "vertical",
      reveal: false,
    },
  }
)

/** An uneven grid of cells. It measures itself, so it also folds up correctly inside a narrow panel. */
function BentoGrid({
  columns = 3,
  look = "tray",
  fullAt = columns <= 2 ? "sm" : columns === 3 ? "md" : "lg",
  reveal = false,
  className,
  style,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** How many columns the full grid has. Cells span them with `colSpan`. */
  columns?: number
  /** `tray`: a muted tray with the live area on a white sheet. `card`: one raised card per cell. `flat`: one sheet ruled into cells by hairlines. */
  look?: BentoLook
  /** How wide the grid must be before every column shows: `sm` 36rem, `md` 42rem, `lg` 56rem, `xl` 64rem. Below that, cells sit two across, then one. Follows `columns` when left out. */
  fullAt?: "sm" | "md" | "lg" | "xl"
  /** Let the cells arrive one after another, the first time the grid scrolls into view. */
  reveal?: boolean
}) {
  const track = React.useRef<HTMLDivElement>(null)
  const [stage, setStage] = React.useState<"waiting" | "showing" | "done">(
    "waiting"
  )

  React.useEffect(() => {
    const node = track.current
    if (!reveal || !node) return
    let timer: ReturnType<typeof setTimeout>
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const cells = node.querySelectorAll<HTMLElement>("[data-slot=bento-cell]")
        cells.forEach((cell, i) =>
          cell.style.setProperty("--bento-delay", `${i * 70}ms`)
        )
        setStage("showing")
        // Afterwards the delay must not hold back hover and focus.
        timer = setTimeout(() => setStage("done"), cells.length * 70 + 600)
      },
      { threshold: 0.1 }
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
      clearTimeout(timer)
    }
  }, [reveal])

  const context = React.useMemo(
    () => ({ columns, look, reveal }),
    [columns, look, reveal]
  )

  return (
    <div
      data-slot="bento-grid"
      data-look={look}
      data-reveal={reveal && stage !== "done" ? stage : undefined}
      className={cn(
        "group/bento @container/bento w-full [--bento-gap:--spacing(3)] [--bento-row:--spacing(44)]",
        className
      )}
      style={{ "--bento-columns": columns, ...style } as React.CSSProperties}
      {...props}
    >
      <div
        ref={track}
        data-slot="bento-grid-track"
        className={bentoGridVariants({ look, fullAt })}
      >
        <BentoContext.Provider value={context}>{children}</BentoContext.Provider>
      </div>
    </div>
  )
}

/**
 * One cell. Put a `BentoMedia` and a `BentoContent` in it, in the order you want them.
 * Cells fill the grid in the order they are written; pin one with `col-start-2` behind the same `@…/bento:` width as `fullAt`.
 */
function BentoCell({
  colSpan = 1,
  rowSpan = 1,
  orientation = "vertical",
  className,
  style,
  render,
  ...props
}: useRender.ComponentProps<"div"> & {
  /** Columns this cell covers in the full grid. */
  colSpan?: number
  /** Rows this cell covers in the full grid. On small screens it keeps the same height. */
  rowSpan?: number
  /** `horizontal` puts the words beside the live area once the full grid shows. Use it on wide cells. */
  orientation?: "vertical" | "horizontal"
}) {
  const { columns, look, reveal } = React.useContext(BentoContext)
  const span = Math.min(colSpan, columns)

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          bentoCellVariants({
            look,
            orientation,
            reveal,
            // In a grid of two columns the halves stay side by side.
            wide: span * 2 > columns || (span * 2 === columns && columns > 2),
          }),
          className
        ),
        style: {
          "--bento-rows": rowSpan,
          // Only the end is set, so `col-start-*` and `row-start-*` can still pin a cell.
          gridColumnEnd: `span ${span}`,
          gridRowEnd: `span ${rowSpan}`,
          ...style,
        } as React.CSSProperties,
      },
      props
    ),
    render,
    state: {
      slot: "bento-cell",
      orientation,
    },
  })
}

const bentoMediaVariants = cva(
  // A `Pattern` put in here goes behind everything else.
  "relative isolate flex min-h-0 min-w-0 flex-1 flex-col overflow-clip *:data-[slot=pattern]:-z-1",
  {
    variants: {
      look: {
        tray: "rounded-lg bg-card text-card-foreground shadow-raised ring-1 ring-foreground/10",
        // The ring is the hairline towards the words, whichever side they are on.
        card: "bg-muted/50 ring-1 ring-foreground/10",
        flat: "",
      },
    },
    defaultVariants: {
      look: "tray",
    },
  }
)

/** The live area: a small working piece of interface. It fills the room the words leave and crops what runs over. */
function BentoMedia({ className, ...props }: React.ComponentProps<"div">) {
  const { look } = React.useContext(BentoContext)
  return (
    <div
      data-slot="bento-media"
      className={cn(bentoMediaVariants({ look }), className)}
      {...props}
    />
  )
}

/** The words of a cell: a label, a title and a line of text. */
function BentoContent({ className, ...props }: React.ComponentProps<"div">) {
  const { look } = React.useContext(BentoContext)
  return (
    <div
      data-slot="bento-content"
      className={cn(
        "flex min-w-0 flex-col gap-1 px-(--bento-inset) group-data-[orientation=horizontal]/bento-cell:w-[var(--bento-side,auto)] group-data-[orientation=horizontal]/bento-cell:shrink-0",
        look === "tray" ? "py-2.5" : "py-(--bento-inset)",
        className
      )}
      {...props}
    />
  )
}

/** A small caption above the title, such as a number or a section name. */
function BentoLabel({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="bento-label"
      className={cn(
        "font-mono text-[0.6875rem]/4 font-medium tracking-[0.1em] text-muted-foreground uppercase",
        className
      )}
      {...props}
    />
  )
}

/** The title of a cell. An `h3`; pass `render` for another level. */
function BentoTitle({
  className,
  render,
  ...props
}: useRender.ComponentProps<"h3">) {
  return useRender({
    defaultTagName: "h3",
    props: mergeProps<"h3">(
      {
        className: cn(
          "font-heading text-base leading-snug font-medium text-foreground",
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "bento-title",
    },
  })
}

function BentoText({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="bento-text"
      className={cn("text-sm text-pretty text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  BentoGrid,
  BentoCell,
  BentoMedia,
  BentoContent,
  BentoLabel,
  BentoTitle,
  BentoText,
  bentoGridVariants,
  bentoCellVariants,
}
