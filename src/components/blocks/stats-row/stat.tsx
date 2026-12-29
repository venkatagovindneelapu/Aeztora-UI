"use client"

import { ArrowDownIcon, ArrowUpIcon } from "lucide-react"
import { Line, LineChart, YAxis } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { cn } from "@/lib/utils"

import { summarise, type Metric, type RangeKey } from "./data"

const chartConfig = {
  before: { label: "Before", color: "color-mix(in oklab, var(--muted-foreground) 45%, transparent)" },
  now: { label: "Now", color: "var(--chart-1)" },
} satisfies ChartConfig

export function Stat({
  metric,
  range,
  className,
}: {
  metric: Metric
  range: RangeKey
  className?: string
}) {
  const { current, change, points } = summarise(metric, range)
  const up = change >= 0
  const good = up === (metric.better === "up")
  const last = points.length - 1

  return (
    <div
      className={cn(
        "grid grid-cols-[1fr_7rem] items-center gap-4 p-4 @xl:grid-cols-1 @xl:gap-3",
        className
      )}
    >
      <dl className="grid gap-1">
        <dt className="text-sm text-muted-foreground">{metric.label}</dt>
        <dd className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="text-2xl font-semibold tracking-tight">
            {metric.format(current)}
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-0.5 text-xs font-medium [&_svg]:size-3",
              good ? "text-success" : "text-destructive"
            )}
          >
            {up ? <ArrowUpIcon aria-hidden /> : <ArrowDownIcon aria-hidden />}
            <span className="sr-only">{up ? "Up" : "Down"}</span>
            {Math.abs(change).toFixed(1)}%
          </span>
        </dd>
      </dl>
      <ChartContainer
        config={chartConfig}
        className="aspect-auto h-12 w-full"
        role="group"
        aria-label={`${metric.label}, trend`}
      >
        <LineChart
          data={points}
          margin={{ top: 5, right: 6, bottom: 5, left: 0 }}
        >
          <YAxis hide domain={["dataMin", "dataMax"]} />
          <ChartTooltip
            allowEscapeViewBox={{ y: true }}
            position={{ y: 52 }}
            content={({ active, label, payload }) => (
              <ChartTooltipContent
                active={active}
                label={label}
                payload={[...payload].reverse()}
                className="min-w-28"
                labelFormatter={(_, items) => items[0]?.payload.date}
                valueFormatter={metric.format}
              />
            )}
          />
          <Line
            dataKey="before"
            type="linear"
            stroke="var(--color-before)"
            strokeWidth={1.5}
            dot={false}
            activeDot={false}
            isAnimationActive={false}
          />
          <Line
            dataKey="now"
            type="linear"
            stroke="var(--color-now)"
            strokeWidth={1.5}
            strokeLinejoin="round"
            isAnimationActive={false}
            activeDot={{ r: 4, stroke: "var(--card)", strokeWidth: 2 }}
            dot={({ cx, cy, index }) => (
              <circle
                key={index}
                cx={cx}
                cy={cy}
                r={index === last ? 4 : 0}
                fill="var(--color-now)"
                stroke="var(--card)"
                strokeWidth={index === last ? 2 : 0}
              />
            )}
          />
        </LineChart>
      </ChartContainer>
    </div>
  )
}
