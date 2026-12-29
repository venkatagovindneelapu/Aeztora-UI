"use client"

import * as React from "react"

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Tray,
  TrayAction,
  TrayFooter,
  TrayHeader,
  TraySheet,
  TrayTitle,
} from "@/components/ui/tray"
import { cn } from "@/lib/utils"

import { dayLabel, metrics, ranges, type RangeKey } from "./data"
import { Stat } from "./stat"

/** Hairlines between the cells for one, two and four columns. */
const edges = [
  "",
  "border-t @xl:border-t-0 @xl:border-l",
  "border-t @4xl:border-t-0 @4xl:border-l",
  "border-t @xl:border-l @4xl:border-t-0",
]

function Key({ line, children }: { line: string; children: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
      <span
        aria-hidden
        className={cn("h-0.5 w-3 rounded-xs", line)}
      />
      {children}
    </span>
  )
}

export function StatsRow() {
  const [range, setRange] = React.useState<RangeKey>("30")
  const days = Number(range)

  return (
    <section
      aria-labelledby="stats-row-title"
      className="w-full bg-background px-4 py-8 text-foreground sm:px-6 lg:px-8"
    >
      <Tray className="@container mx-auto max-w-6xl [--tray-inset:--spacing(4)]">
        <TrayHeader>
          <TrayTitle>
            <h2 id="stats-row-title">Overview</h2>
          </TrayTitle>
          <TrayAction>
            <Tabs
              value={range}
              onValueChange={(value) => setRange(value as RangeKey)}
            >
              <TabsList aria-label="Time range">
                {ranges.map((item) => (
                  <TabsTrigger
                    key={item.value}
                    value={item.value}
                    className="px-2.5"
                  >
                    {item.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </TrayAction>
        </TrayHeader>
        <TraySheet className="grid p-0 @xl:grid-cols-2 @4xl:grid-cols-4">
          {metrics.map((metric, i) => (
            <Stat
              key={metric.id}
              metric={metric}
              range={range}
              className={edges[i]}
            />
          ))}
        </TraySheet>
        <TrayFooter className="flex-wrap gap-x-4 gap-y-1">
          <Key line="bg-chart-1">
            {`${dayLabel(days - 1)} to ${dayLabel(0)}`}
          </Key>
          <Key line="bg-muted-foreground/45">
            {`${dayLabel(days * 2 - 1)} to ${dayLabel(days)}`}
          </Key>
        </TrayFooter>
      </Tray>
    </section>
  )
}
