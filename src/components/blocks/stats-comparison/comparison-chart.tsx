"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

import type { Row } from "./data"

const compact = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
})

export function ComparisonChart({
  row,
  names,
}: {
  row: Row
  names: { now: string; before: string }
}) {
  const chartConfig = {
    before: {
      label: names.before,
      color: "color-mix(in oklab, var(--muted-foreground) 35%, var(--card))",
    },
    now: { label: names.now, color: "var(--chart-1)" },
  } satisfies ChartConfig

  const money = row.format(1).startsWith("$")

  return (
    <ChartContainer
      config={chartConfig}
      className="aspect-auto h-64 w-full shrink-0 @3xl:h-auto @3xl:min-h-64 @3xl:flex-1"
      role="group"
      aria-label={`${row.label}: ${names.now} and ${names.before}`}
    >
      <BarChart
        data={row.points}
        barGap={2}
        margin={{ top: 8, right: 0, bottom: 0, left: 0 }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="slot"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tick={{ fill: "var(--muted-foreground)" }}
        />
        <YAxis
          width={44}
          tickLine={false}
          axisLine={false}
          tickCount={5}
          tick={{ fill: "var(--muted-foreground)" }}
          tickFormatter={(value: number) =>
            `${money ? "$" : ""}${compact.format(value)}`
          }
        />
        <ChartTooltip
          cursor={{ stroke: "none" }}
          content={({ active, label, payload }) => (
            <ChartTooltipContent
              active={active}
              label={label}
              payload={[...payload].reverse()}
              className="min-w-40"
              valueFormatter={row.format}
            />
          )}
        />
        <Bar
          dataKey="before"
          fill="var(--color-before)"
          maxBarSize={24}
          radius={0}
          isAnimationActive={false}
        />
        <Bar
          dataKey="now"
          fill="var(--color-now)"
          maxBarSize={24}
          radius={0}
          isAnimationActive={false}
        />
      </BarChart>
    </ChartContainer>
  )
}
