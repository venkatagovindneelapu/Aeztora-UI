"use client"

import * as React from "react"
import { motion } from "motion/react"
import { NumberTicker } from "@/components/ui/number-ticker"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Sparkline } from "@/components/ui/sparkline"
import { cn } from "@/lib/utils"
import { cores, regions } from "./data"

export function PriceBoard() {
  const [size, setSize] = React.useState(2)
  const [order, setOrder] = React.useState<"price" | "carbon">("price")
  const sorted = regions.toSorted((a, b) => a[order] - b[order])

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 py-5">
        <h2 className="mr-auto text-sm font-medium">What one machine costs an hour, right now</h2>
        <SegmentedControl size="sm" aria-label="Machine size" value={String(size)} onValueChange={(value) => setSize(Number(value))} className="h-8">
          {cores.map((count) => (
            <SegmentedControlItem key={count} value={String(count)}>{count} cores</SegmentedControlItem>
          ))}
        </SegmentedControl>
        <SegmentedControl size="sm" aria-label="Order" value={order} onValueChange={(value) => setOrder(value as "price" | "carbon")} className="h-8">
          <SegmentedControlItem value="price">Cheapest first</SegmentedControlItem>
          <SegmentedControlItem value="carbon">Cleanest first</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <ol className="grid grid-cols-2 gap-px border bg-border md:grid-cols-4 xl:grid-cols-8">
        {sorted.map((region, i) => (
          <motion.li key={region.code} layout="position" transition={{ type: "spring", bounce: 0.1, duration: 0.5 }} className="flex min-w-0 flex-col bg-background p-4">
            <span className="flex items-baseline justify-between gap-2 text-sm">
              <span className="truncate font-medium">{region.city}</span>
              <span className={cn("text-xs tabular-nums", region.change > 0 ? "text-warning" : "text-success")}>
                {region.change > 0 ? "+" : ""}
                {region.change}%
              </span>
            </span>
            <span className="font-mono text-xs text-muted-foreground">{region.code}</span>
            <Sparkline data={region.line} label={`Price in ${region.city} over ten days`} className={cn("mt-4 h-8 w-full", i ? "text-muted-foreground" : "text-brand")} />
            <NumberTicker value={(region.price * size) / 2} format={{ style: "currency", currency: "USD", minimumFractionDigits: 3, maximumFractionDigits: 3 }} className="mt-3 text-xl font-semibold tracking-tight" />
            <span className="text-xs text-muted-foreground tabular-nums">{Math.round((region.carbon * size) / 2)} g of carbon</span>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}
