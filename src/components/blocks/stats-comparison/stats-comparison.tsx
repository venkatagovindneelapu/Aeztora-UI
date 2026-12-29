"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"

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

import { ComparisonChart } from "./comparison-chart"
import { buildRows, periods, type PeriodKey } from "./data"
import { MetricTab } from "./metric-tab"

function Key({ swatch, children }: { swatch: string; children: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
      <span aria-hidden className={cn("size-2 rounded-xs", swatch)} />
      {children}
    </span>
  )
}

export function StatsComparison() {
  const [period, setPeriod] = React.useState<PeriodKey>("week")
  const [metric, setMetric] = React.useState("revenue")

  const { title, now, before, unit } = periods[period]
  const rows = buildRows(period)
  const row = rows.find((item) => item.id === metric) ?? rows[0]
  const gap = row.now - row.before
  const names = { now, before }

  return (
    <section
      aria-labelledby="stats-comparison-title"
      className="w-full bg-background px-4 py-8 text-foreground sm:px-6 lg:px-8"
    >
      <Tray className="@container mx-auto max-w-6xl [--tray-inset:--spacing(4)]">
        <TrayHeader className="flex-wrap">
          <TrayTitle>
            <h2 id="stats-comparison-title">{title}</h2>
          </TrayTitle>
          <TrayAction className="-ml-3 @md:ml-auto">
            <Tabs
              value={period}
              onValueChange={(value) => setPeriod(value as PeriodKey)}
            >
              <TabsList aria-label="Period">
                {Object.entries(periods).map(([key, item]) => (
                  <TabsTrigger key={key} value={key} className="px-2.5">
                    {item.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </TrayAction>
        </TrayHeader>

        <TabsPrimitive.Root
          orientation="vertical"
          value={metric}
          onValueChange={(value) => setMetric(String(value))}
          className="grid gap-1 @3xl:grid-cols-[20rem_1fr]"
        >
          <TabsPrimitive.List
            aria-label="Metric"
            className="order-2 grid content-start gap-0.5 @3xl:order-none"
          >
            {rows.map((item) => (
              <MetricTab key={item.id} row={item} names={names} />
            ))}
          </TabsPrimitive.List>

          <TabsPrimitive.Panel
            value={metric}
            render={<TraySheet className="flex min-w-0 flex-col gap-6" />}
          >
            <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
              <div>
                <h3 className="text-muted-foreground">
                  {row.label} {unit}
                </h3>
                <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
                  <span className="text-3xl font-semibold tracking-tight">
                    {row.format(row.now)}
                  </span>
                  <span className="text-muted-foreground">
                    {row.format(Math.abs(gap))}{" "}
                    {gap >= 0 ? "more" : row.counted ? "fewer" : "less"} than{" "}
                    {before.replace("Last", "last")}
                  </span>
                </p>
              </div>
              <div className="flex gap-4 text-xs leading-5 text-muted-foreground">
                <Key swatch="bg-chart-1">{now}</Key>
                <Key swatch="bg-muted-foreground/35">{before}</Key>
              </div>
            </div>
            <ComparisonChart row={row} names={names} />
          </TabsPrimitive.Panel>
        </TabsPrimitive.Root>

        <TrayFooter>Each pair of bars has its own scale.</TrayFooter>
      </Tray>
    </section>
  )
}
