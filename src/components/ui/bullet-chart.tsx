"use client"

import * as React from "react"
import { CheckIcon, MinusIcon } from "lucide-react"
import { useInView } from "motion/react"
import { cn } from "@/lib/utils"
import { formatChartNumber } from "@/components/ui/chart"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

type BulletItem = {
  name: string
  /** A quiet word under the name, such as the unit. */
  description?: string
  value: number
  target: number
  /** Where the grey bands end, from low to high. The last one is the end of the scale. */
  ranges: number[]
  /** For numbers that should stay under the target, such as costs or waiting time. */
  lowerIsBetter?: boolean
  /** Writes the numbers of this row. */
  formatValue?: (value: number) => string
}

const BANDS = ["bg-foreground/18", "bg-foreground/11", "bg-foreground/6"]

/** One row per number: a bar for where it is, a tick for where it should be, grey bands for what that means. */
function BulletChart({
  data,
  label,
  formatValue = formatChartNumber,
  rangeLabels = ["Poor", "Fair", "Good"],
  words = { met: "On target", missed: "Off target", target: "Target" },
  showLegend = true,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** The rows. Each one has its own scale, so different units can stand together. */
  data: BulletItem[]
  /** What the rows have in common, for screen readers. */
  label: string
  /** Writes the numbers of rows without their own `formatValue`. */
  formatValue?: (value: number) => string
  /** Names of the grey bands, in the order of `ranges`. */
  rangeLabels?: string[]
  /** The words for the state and the target. */
  words?: { met: string; missed: string; target: string }
  /** The key under the rows. */
  showLegend?: boolean
}) {
  const list = React.useRef<HTMLUListElement>(null)
  const shown = useInView(list, { once: true, amount: 0.2 })
  // Bands go from strong to light. With two of them the strongest is left out.
  const bandOf = (index: number, count: number) => BANDS[Math.min(index + Math.max(3 - count, 0), 2)]

  return (
    <div data-slot="bullet-chart" className={cn("@container w-full min-w-0 text-sm", className)} {...props}>
      <ul ref={list} aria-label={label} className="grid gap-4 @md:gap-3">
        {data.map((item, row) => {
          const end = Math.max(item.ranges[item.ranges.length - 1] ?? 0, item.value, item.target) || 1
          const share = (value: number) => (Math.max(value, 0) / end) * 100
          const write = item.formatValue ?? formatValue
          const isMet = item.lowerIsBetter ? item.value <= item.target : item.value >= item.target
          const gap = Math.abs(item.value - item.target)
          const band = item.ranges.findIndex((limit) => item.value <= limit)
          const Icon = isMet ? CheckIcon : MinusIcon
          const side = item.value === item.target ? "" : item.value > item.target ? "above" : "below"

          return (
            <li
              key={item.name}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 @md:grid-cols-[8.5rem_minmax(0,1fr)_5.5rem]"
            >
              <div className="min-w-0">
                <div className="truncate font-medium">{item.name}</div>
                {item.description ? <div className="truncate text-xs text-muted-foreground">{item.description}</div> : null}
              </div>
              <Tooltip>
                <TooltipTrigger
                  render={
                    <div
                      tabIndex={0}
                      role="img"
                      aria-label={`${item.name}: ${write(item.value)}. ${words.target} ${write(item.target)}. ${isMet ? words.met : words.missed}.`}
                    />
                  }
                  className="group/bullet relative order-last col-span-2 flex h-8 items-center outline-none focus-visible:ring-3 focus-visible:ring-ring/50 @md:order-none @md:col-span-1"
                >
                  <span className="absolute inset-x-0 inset-y-1 flex gap-[2px]">
                    {item.ranges.map((limit, i) => (
                      <span
                        key={limit}
                        className={cn("h-full first:rounded-l-xs last:rounded-r-xs", bandOf(i, item.ranges.length))}
                        style={{ flex: `${Math.max(limit - (item.ranges[i - 1] ?? 0), 0)} 0 0` }}
                      />
                    ))}
                  </span>
                  <span
                    className={cn(
                      "relative h-2 origin-left rounded-r-xs bg-chart-1 transition-[scale] duration-700 ease-out group-hover/bullet:brightness-110 motion-reduce:transition-none",
                      !shown && "scale-x-0 motion-reduce:scale-x-100"
                    )}
                    style={{ width: `${share(item.value)}%`, transitionDelay: `${row * 70}ms` }}
                  />
                  <span
                    className="absolute inset-y-0.5 -ml-px w-0.5 bg-foreground ring-2 ring-card"
                    style={{ left: `${share(item.target)}%` }}
                  />
                </TooltipTrigger>
                <TooltipContent>
                  {side ? `${write(gap)} ${side} ${words.target.toLowerCase()}, ${write(item.target)}` : `Exactly ${write(item.target)}`}
                  {rangeLabels[band] ? `. ${rangeLabels[band]}.` : null}
                </TooltipContent>
              </Tooltip>
              <div className="text-right">
                <div className="font-medium tabular-nums">{write(item.value)}</div>
                <div
                  className={cn(
                    "flex items-center justify-end gap-1 text-xs whitespace-nowrap",
                    isMet ? "text-success" : "text-muted-foreground"
                  )}
                >
                  <Icon aria-hidden="true" className="size-3" />
                  {isMet ? words.met : words.missed}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
      {showLegend ? (
        <div aria-hidden="true" className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-foreground @md:pl-[9.5rem]">
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-0.5 bg-foreground" />
            {words.target}
          </span>
          {rangeLabels.map((name, i) => (
            <span key={name} className="flex items-center gap-1.5">
              <span className={cn("size-2.5 rounded-xs", bandOf(i, rangeLabels.length))} />
              {name}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  )
}

export { BulletChart, type BulletItem }
