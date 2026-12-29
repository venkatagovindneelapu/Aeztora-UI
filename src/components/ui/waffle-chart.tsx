"use client"

import * as React from "react"
import { useInView } from "motion/react"
import { cn } from "@/lib/utils"
import { chartColor, formatChartNumber } from "@/components/ui/chart"

type WafflePart = {
  name: string
  value: number
  color?: string
}

/** Shares out whole cells so that they always add up: the largest remainders get the ones that are left. */
function shareOut(parts: WafflePart[], total: number, cells: number) {
  const exact = parts.map((part) => (Math.max(part.value, 0) / (total || 1)) * cells)
  const counts = exact.map((count, i) => (parts[i].value > 0 ? Math.max(Math.floor(count), 1) : 0))
  const wanted = Math.min(Math.round(exact.reduce((sum, count) => sum + count, 0)), cells)
  const order = exact.map((count, i) => ({ i, rest: count - Math.floor(count) })).sort((a, b) => b.rest - a.rest)
  let left = wanted - counts.reduce((sum, count) => sum + count, 0)
  for (let turn = 0; left > 0 && order.length; turn++, left--) counts[order[turn % order.length].i]++
  for (; left < 0; left++) counts[counts.indexOf(Math.max(...counts))]--
  return counts
}

/** A hundred small squares that share out one total. Easier to count than a pie, and every square is something. */
function WaffleChart({
  data,
  label,
  total: totalProp,
  rows = 10,
  columns = 10,
  icon: Icon,
  restLabel = "Rest",
  formatValue = formatChartNumber,
  selected: selectedProp,
  defaultSelected = null,
  onSelectedChange,
  footer,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** Up to five parts. Put the rest together in one. */
  data: WafflePart[]
  /** What the squares are about, in a few words. Screen readers read it out. */
  label: string
  /** The whole, when the parts do not add up to it. The squares that are left stay empty. */
  total?: number
  rows?: number
  columns?: number
  /** Draw this icon instead of a square, such as a person. */
  icon?: React.ComponentType<{ className?: string }>
  /** Name of the empty squares. */
  restLabel?: string
  formatValue?: (value: number) => string
  /** Name of the part that stays lit. Use with `onSelectedChange`. */
  selected?: string | null
  defaultSelected?: string | null
  onSelectedChange?: (name: string | null) => void
  /** A line under the list, such as "1 square is 12 people". */
  footer?: React.ReactNode
}) {
  const grid = React.useRef<HTMLDivElement>(null)
  const shown = useInView(grid, { once: true, amount: 0.2 })
  const [inner, setInner] = React.useState(defaultSelected)
  const [pointed, setPointed] = React.useState<string | null>(null)
  const selected = selectedProp === undefined ? inner : selectedProp
  const lit = pointed ?? selected

  const sum = data.reduce((all, part) => all + Math.max(part.value, 0), 0)
  const total = Math.max(totalProp ?? sum, sum)
  const cells = rows * columns
  const counts = shareOut(data, total, cells)
  const owners = data.flatMap((_, i) => Array<number>(counts[i]).fill(i))
  const colorOf = (i: number) => data[i].color ?? chartColor(i)
  const share = (value: number) => `${((value / (total || 1)) * 100).toLocaleString("en-US", { maximumFractionDigits: 1 })}%`

  function choose(name: string) {
    const next = selected === name ? null : name
    setInner(next)
    onSelectedChange?.(next)
  }

  return (
    <div data-slot="waffle-chart" className={cn("@container w-full min-w-0 text-sm", className)} {...props}>
      <div className="grid items-center gap-5 @sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] @sm:gap-7">
        <div
          ref={grid}
          aria-hidden="true"
          className="grid w-full max-w-60 gap-[3px]"
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
          onPointerOver={(event) => {
            const part = (event.target as Element).closest<HTMLElement>("[data-part]")?.dataset.part
            setPointed(part ? data[Number(part)].name : null)
          }}
          onPointerLeave={() => setPointed(null)}
        >
          {Array.from({ length: cells }, (_, cell) => {
            // The first square is at the bottom left, and rows fill up like water.
            const row = rows - 1 - Math.floor(cell / columns)
            const place = row * columns + (cell % columns)
            const owner = owners[place]
            const isOut = owner === undefined
            const isDim = lit !== null && (isOut || data[owner].name !== lit)
            return (
              <span
                key={cell}
                data-part={isOut ? undefined : owner}
                className={cn(
                  "flex aspect-square items-center justify-center transition-[opacity,scale] duration-300 ease-out motion-reduce:transition-none [&_svg]:size-full",
                  !Icon && "rounded-xs",
                  !shown && "scale-50 opacity-0 motion-reduce:scale-100 motion-reduce:opacity-100",
                  shown && isDim && "scale-90 opacity-25",
                  isOut && (Icon ? "text-foreground/20" : "bg-foreground/8")
                )}
                style={{
                  transitionDelay: lit === null && shown ? `${place * 5}ms` : "0ms",
                  ...(isOut ? undefined : Icon ? { color: colorOf(owner) } : { background: colorOf(owner) }),
                }}
              >
                {Icon ? <Icon /> : null}
              </span>
            )
          })}
        </div>
        <div className="min-w-0">
          <ul aria-label={label} className="grid">
            {data.map((part, i) => (
              <li key={part.name} className="border-b last:border-b-0">
                <button
                  type="button"
                  aria-pressed={selected === part.name}
                  onClick={() => choose(part.name)}
                  onPointerEnter={() => setPointed(part.name)}
                  onPointerLeave={() => setPointed(null)}
                  onFocus={(event) => event.currentTarget.matches(":focus-visible") && setPointed(part.name)}
                  onBlur={() => setPointed(null)}
                  className={cn(
                    "flex min-h-9 w-full items-center gap-2.5 px-2 text-left outline-none transition-colors duration-150 hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:bg-muted",
                    lit !== null && lit !== part.name && "text-muted-foreground"
                  )}
                >
                  <span aria-hidden="true" className="size-2.5 shrink-0 rounded-xs" style={{ background: colorOf(i) }} />
                  <span className="min-w-0 flex-1 truncate">{part.name}</span>
                  <span className="text-muted-foreground tabular-nums">{formatValue(part.value)}</span>
                  <span className="w-12 text-right font-medium tabular-nums">{share(part.value)}</span>
                </button>
              </li>
            ))}
            {total > sum ? (
              <li className="flex min-h-9 items-center gap-2.5 px-2 text-muted-foreground">
                <span aria-hidden="true" className="size-2.5 shrink-0 rounded-xs bg-foreground/15" />
                <span className="min-w-0 flex-1 truncate">{restLabel}</span>
                <span className="tabular-nums">{formatValue(total - sum)}</span>
                <span className="w-12 text-right tabular-nums">{share(total - sum)}</span>
              </li>
            ) : null}
          </ul>
          {footer ? <p className="mt-2 px-2 text-xs text-muted-foreground">{footer}</p> : null}
        </div>
      </div>
    </div>
  )
}

export { WaffleChart, type WafflePart }
