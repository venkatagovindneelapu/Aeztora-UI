"use client"

import * as React from "react"
import { ArrowUpIcon, ArrowUpDownIcon } from "lucide-react"
import { motion } from "motion/react"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

type StackedColumn<Row> = {
  id: string
  /** The heading of the column, and the label of the value on a card. */
  header: string
  cell: (row: Row) => React.ReactNode
  align?: "start" | "end"
  /** A CSS grid track for the wide table, such as `6rem` or `minmax(0,2fr)`. */
  width?: string
  /** Where the value goes on a card. `title` is the top left, `corner` the top right, `hidden` leaves it out. */
  place?: "title" | "corner" | "detail" | "hidden"
  /** Makes the column sortable. Return the value to sort by. */
  sortBy?: (row: Row) => string | number
}

type StackedSort = { id: string; down: boolean }

/* Tailwind needs whole class names, so every width has its own set. */
const layouts = {
  md: { head: "@md:grid", line: "@md:grid-cols-(--tracks) @md:gap-y-0 @md:py-0 @md:min-h-11", flat: "@md:hidden", cell: "@md:col-auto @md:row-auto @md:flex @md:px-3", end: "@md:justify-end", list: "@md:gap-0 @md:divide-y @md:bg-card @md:shadow-raised @md:ring-1 @md:ring-foreground/10", card: "@md:shadow-none @md:ring-0", box: "@md:bg-muted @md:p-1 @md:pt-0 @md:ring-1" },
  xl: { head: "@xl:grid", line: "@xl:grid-cols-(--tracks) @xl:gap-y-0 @xl:py-0 @xl:min-h-11", flat: "@xl:hidden", cell: "@xl:col-auto @xl:row-auto @xl:flex @xl:px-3", end: "@xl:justify-end", list: "@xl:gap-0 @xl:divide-y @xl:bg-card @xl:shadow-raised @xl:ring-1 @xl:ring-foreground/10", card: "@xl:shadow-none @xl:ring-0", box: "@xl:bg-muted @xl:p-1 @xl:pt-0 @xl:ring-1" },
  "3xl": { head: "@3xl:grid", line: "@3xl:grid-cols-(--tracks) @3xl:gap-y-0 @3xl:py-0 @3xl:min-h-11", flat: "@3xl:hidden", cell: "@3xl:col-auto @3xl:row-auto @3xl:flex @3xl:px-3", end: "@3xl:justify-end", list: "@3xl:gap-0 @3xl:divide-y @3xl:bg-card @3xl:shadow-raised @3xl:ring-1 @3xl:ring-foreground/10", card: "@3xl:shadow-none @3xl:ring-0", box: "@3xl:bg-muted @3xl:p-1 @3xl:pt-0 @3xl:ring-1" },
}

/** A table that becomes a list of cards when its own box gets narrow. Sorting works in both. */
function StackedTable<Row extends { id: string }>({
  label,
  columns,
  rows,
  stackBelow = "md",
  defaultSort,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** What the table is about, for screen readers. */
  label: string
  columns: StackedColumn<Row>[]
  rows: Row[]
  /** The width of the box under which rows become cards: 448, 576 or 768 pixels. */
  stackBelow?: keyof typeof layouts
  defaultSort?: StackedSort
}) {
  const calm = useReducedMotion()
  const sortId = React.useId()
  const [sort, setSort] = React.useState<StackedSort | undefined>(defaultSort)
  const at = layouts[stackBelow]
  const sortable = columns.filter((column) => column.sortBy)
  const by = columns.find((column) => column.id === sort?.id)?.sortBy

  const shown = by
    ? [...rows].sort((a, b) => {
        const [one, two] = [by(a), by(b)]
        const order = typeof one === "number" && typeof two === "number" ? one - two : String(one).localeCompare(String(two), "en-US")
        return sort?.down ? -order : order
      })
    : rows

  return (
    <div data-slot="stacked-table" className={cn("@container w-full min-w-0 text-sm", className)} {...props}>
      {sortable.length > 0 && (
        <div className={cn("mb-2 flex items-center gap-2", at.flat)}>
          <label htmlFor={sortId} className="mr-auto text-muted-foreground">
            Sort by
          </label>
          <NativeSelect
            id={sortId}
            size="sm"
            value={sort ? `${sort.id}:${sort.down ? "down" : "up"}` : ""}
            onChange={(event) => {
              const [id, way] = event.target.value.split(":")
              setSort(id ? { id, down: way === "down" } : undefined)
            }}
          >
            {!defaultSort && <NativeSelectOption value="">Given order</NativeSelectOption>}
            {sortable.flatMap((column) => [
              <NativeSelectOption key={`${column.id}:up`} value={`${column.id}:up`}>{`${column.header}, up`}</NativeSelectOption>,
              <NativeSelectOption key={`${column.id}:down`} value={`${column.id}:down`}>{`${column.header}, down`}</NativeSelectOption>,
            ])}
          </NativeSelect>
        </div>
      )}
      <div
        role="table"
        aria-label={label}
        className={cn("rounded-xl ring-foreground/5", at.box)}
        style={{ "--tracks": columns.map((column) => column.width ?? "minmax(0,1fr)").join(" ") } as React.CSSProperties}
      >
        <div role="row" className={cn("hidden h-9 grid-cols-(--tracks) items-center text-[0.8rem] font-medium text-muted-foreground", at.head)}>
          {columns.map((column) => {
            const active = sort?.id === column.id
            return (
              <span
                key={column.id}
                role="columnheader"
                aria-sort={active ? (sort.down ? "descending" : "ascending") : undefined}
                className={cn("flex min-w-0 items-center px-3", column.align === "end" && "justify-end")}
              >
                {column.sortBy ? (
                  <button
                    type="button"
                    onClick={() => setSort({ id: column.id, down: active ? !sort.down : false })}
                    className={cn("group/sort -mx-1.5 flex h-7 min-w-0 items-center gap-1 rounded-md px-1.5 outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50", active && "text-foreground")}
                  >
                    <span className="truncate">{column.header}</span>
                    {active ? (
                      <ArrowUpIcon className={cn("size-3.5 shrink-0 transition-transform duration-200 motion-reduce:transition-none", sort.down && "rotate-180")} />
                    ) : (
                      <ArrowUpDownIcon className="size-3.5 shrink-0 opacity-40 group-hover/sort:opacity-100" />
                    )}
                  </button>
                ) : (
                  <span className="truncate">{column.header}</span>
                )}
              </span>
            )
          })}
        </div>
        <div role="rowgroup" className={cn("grid gap-2 rounded-lg", at.list)}>
          {shown.map((row) => (
            <motion.div
              key={row.id}
              layout={calm ? false : "position"}
              transition={{ type: "spring", duration: 0.4, bounce: 0.1 }}
              role="row"
              data-slot="stacked-table-row"
              className={cn(
                "grid grid-cols-2 items-center gap-y-3 rounded-lg bg-card py-3 shadow-raised ring-1 ring-foreground/10 transition-colors hover:bg-[color-mix(in_oklab,var(--card),var(--muted)_55%)]",
                at.line,
                at.card
              )}
            >
              {columns.map((column) => {
                const place = column.place ?? "detail"
                return (
                  <div
                    key={column.id}
                    role="cell"
                    className={cn(
                      "min-w-0 px-3.5 @md:items-center",
                      place === "title" && "col-start-1 row-start-1 overflow-hidden font-medium",
                      place === "corner" && "col-start-2 row-start-1 flex justify-end",
                      place === "hidden" && "hidden",
                      column.align === "end" && ["tabular-nums", at.end],
                      place === "corner" && column.align !== "end" && "@md:justify-start",
                      at.cell
                    )}
                  >
                    {place === "detail" && <span className={cn("mb-0.5 block text-xs text-muted-foreground", at.flat)}>{column.header}</span>}
                    {column.cell(row)}
                  </div>
                )
              })}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export { StackedTable, type StackedColumn, type StackedSort }
