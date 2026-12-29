import { Tabs } from "@base-ui/react/tabs"
import { ArrowDownIcon, ArrowRightIcon, ArrowUpIcon } from "lucide-react"

import { cn } from "@/lib/utils"

import type { Row } from "./data"

export function Change({ row, className }: { row: Row; className?: string }) {
  const change = (row.now / row.before - 1) * 100
  const flat = Math.abs(change) < 0.05
  const up = change > 0
  const good = up === (row.better === "up")
  const Icon = flat ? ArrowRightIcon : up ? ArrowUpIcon : ArrowDownIcon

  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 text-xs font-medium",
        flat ? "text-muted-foreground" : good ? "text-success" : "text-destructive",
        className
      )}
    >
      <Icon aria-hidden className="size-3" />
      <span className="sr-only">{flat ? "Level" : up ? "Up" : "Down"}</span>
      {Math.abs(change).toFixed(1)}%
    </span>
  )
}

/** One bar with its value at the end. Bars in a pair share a scale; pairs do not. */
function Bar({
  value,
  max,
  text,
  name,
  current = false,
}: {
  value: number
  max: number
  text: string
  name: string
  current?: boolean
}) {
  return (
    <span className="col-span-full grid grid-cols-subgrid items-center">
      <span className="sr-only">{name}</span>
      <span aria-hidden className="h-2">
        <span
          className={cn(
            "block h-full rounded-r-xs transition-[width] duration-200 ease-out motion-reduce:transition-none",
            current ? "bg-chart-1" : "bg-muted-foreground/35"
          )}
          style={{ width: `${(value / max) * 100}%` }}
        />
      </span>
      <span
        className={cn(
          "text-right text-xs leading-4",
          current ? "font-medium text-foreground" : "text-muted-foreground"
        )}
      >
        {text}
      </span>
    </span>
  )
}

export function MetricTab({
  row,
  names,
}: {
  row: Row
  names: { now: string; before: string }
}) {
  const max = Math.max(row.now, row.before)

  return (
    <Tabs.Tab
      value={row.id}
      className="grid cursor-default grid-cols-[1fr_auto] gap-x-3 rounded-lg px-(--tray-inset) py-2.5 text-left ring-foreground/10 transition-colors outline-none hover:bg-foreground/4 focus-visible:ring-3 focus-visible:ring-ring/50 data-active:bg-card data-active:shadow-raised data-active:ring-1 data-active:focus-visible:ring-3 data-active:focus-visible:ring-ring/50"
    >
      <span className="mb-1 text-sm font-medium">{row.label}</span>
      <Change row={row} className="mb-1 justify-self-end" />
      <Bar
        current
        value={row.now}
        max={max}
        text={row.format(row.now)}
        name={names.now}
      />
      <Bar
        value={row.before}
        max={max}
        text={row.format(row.before)}
        name={names.before}
      />
    </Tabs.Tab>
  )
}
