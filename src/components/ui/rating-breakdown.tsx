"use client"

import * as React from "react"
import { StarIcon, XIcon } from "lucide-react"
import { NumberTicker } from "@/components/ui/number-ticker"
import { cn } from "@/lib/utils"

const number = new Intl.NumberFormat("en-US")

function Stars({ value, max, className }: { value: number; max: number; className?: string }) {
  return (
    <span aria-hidden className={cn("flex gap-0.5", className)}>
      {Array.from({ length: max }, (_, place) => (
        <span key={place} className="relative size-4">
          <StarIcon className="size-full fill-current opacity-15" />
          <span className="absolute inset-0 overflow-hidden transition-[clip-path] duration-300 motion-reduce:transition-none" style={{ clipPath: `inset(0 ${100 - Math.min(1, Math.max(0, value - place)) * 100}% 0 0)` }}>
            <StarIcon className="size-full fill-current" />
          </span>
        </span>
      ))}
    </span>
  )
}

/** The average, and how many people gave each number of stars. Every bar is a filter. */
function RatingBreakdown({
  counts,
  value,
  defaultValue = null,
  onValueChange,
  noun = "reviews",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & {
  /** How many people gave each rating, lowest first: `[12, 9, 31, 148, 612]`. The average is worked out from it. */
  counts: number[]
  /** The rating people want to see, or `null` for all. Use with `onValueChange`. */
  value?: number | null
  defaultValue?: number | null
  onValueChange?: (value: number | null) => void
  /** What is counted. */
  noun?: string
}) {
  const [inner, setInner] = React.useState<number | null>(defaultValue)
  const picked = value === undefined ? inner : value
  const max = counts.length
  const total = counts.reduce((sum, count) => sum + count, 0)
  const average = total ? counts.reduce((sum, count, place) => sum + count * (place + 1), 0) / total : 0
  const shares = counts.map((count) => (total ? count / total : 0))

  function pick(next: number | null) {
    setInner(next)
    onValueChange?.(next)
  }

  return (
    <div data-slot="rating-breakdown" className={cn("@container/breakdown w-full min-w-0 text-sm text-foreground", className)} {...props}>
      <div className="grid gap-5 @sm/breakdown:grid-cols-[8.5rem_minmax(0,1fr)] @sm/breakdown:gap-7">
        <div className="flex flex-row items-center gap-4 @sm/breakdown:flex-col @sm/breakdown:items-start @sm/breakdown:gap-2.5">
          <NumberTicker value={picked ?? average} format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }} className="font-heading text-6xl font-semibold tracking-tight" />
          <div aria-live="polite">
            <Stars value={picked ?? average} max={max} />
            <p className="mt-1.5 text-muted-foreground tabular-nums">
              {picked === null ? (
                <>
                  {number.format(total)} {noun}
                </>
              ) : (
                <>
                  {number.format(counts[picked - 1])} of {number.format(total)}
                </>
              )}
            </p>
            {picked === null ? null : (
              <button type="button" onClick={() => pick(null)} className="mt-1 -ml-1 inline-flex h-8 cursor-pointer items-center gap-1 rounded-md px-1 font-medium outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50">
                <XIcon aria-hidden className="size-3.5" />
                Show all
              </button>
            )}
          </div>
        </div>

        <ul className="flex min-w-0 flex-col">
          {shares
            .map((share, place) => ({ share, stars: place + 1 }))
            .reverse()
            .map(({ share, stars }, row) => {
              const on = picked === stars
              return (
                <li key={stars}>
                  <button
                    type="button"
                    aria-pressed={on}
                    disabled={!counts[stars - 1]}
                    aria-label={`${stars} ${stars === 1 ? "star" : "stars"}: ${number.format(counts[stars - 1])} ${noun}, ${Math.round(share * 100)}%`}
                    onClick={() => pick(on ? null : stars)}
                    data-dim={picked !== null && !on ? "" : undefined}
                    className="group/row grid h-8 w-full cursor-pointer grid-cols-[1.75rem_minmax(0,1fr)_2.75rem] items-center gap-2 rounded-md px-1.5 outline-none transition-colors duration-150 hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-default disabled:hover:bg-transparent aria-pressed:bg-muted"
                  >
                    <span className="flex items-center gap-1 font-medium tabular-nums">
                      {stars}
                      <StarIcon aria-hidden className="size-3 fill-current" />
                    </span>
                    <span className="block h-2 overflow-hidden bg-foreground/12 transition-opacity duration-150 group-data-dim/row:opacity-45">
                      <span
                        className="block h-full origin-left bg-foreground transition-[scale,background-color] duration-700 ease-out group-aria-pressed/row:bg-brand motion-reduce:transition-none starting:scale-x-0"
                        style={{ scale: `${share} 1`, transitionDelay: `${row * 60}ms, 0ms` }}
                      />
                    </span>
                    <span className="text-right text-muted-foreground tabular-nums group-aria-pressed/row:text-foreground">{Math.round(share * 100)}%</span>
                  </button>
                </li>
              )
            })}
        </ul>
      </div>
    </div>
  )
}

export { RatingBreakdown }
