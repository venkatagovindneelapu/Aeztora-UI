"use client"

import * as React from "react"
import { motion } from "motion/react"
import { ChartLegendList, chartTicks, formatChartNumber } from "@/components/ui/chart"
import { Plot, PlotTip, PlotXAxis, plotFit, plotScale, plotTextWidth } from "@/components/ui/plot"

type DumbbellItem = { name: string; from: number; to: number }

const FROM = "color-mix(in oklab, var(--foreground) 45%, var(--card))"

/** Two dots per row with a line between them, so the size and the direction of a change stand out. */
function DumbbellChart({
  data,
  label,
  fromLabel,
  toLabel,
  changeLabel = "Change",
  sort = "none",
  rowHeight = 36,
  color = "var(--chart-1)",
  formatValue = formatChartNumber,
  formatChange = formatValue,
  view,
  loading,
  emptyMessage,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "ref"> & {
  data: DumbbellItem[]
  /** What the chart shows, in a few words. Screen readers read it out. */
  label: string
  /** Name of the grey dot, such as "2024". */
  fromLabel: string
  /** Name of the coloured dot, such as "2026". */
  toLabel: string
  changeLabel?: string
  /** Order of the rows, largest first. They glide to their new place when it changes. */
  sort?: "none" | "from" | "to" | "change"
  rowHeight?: number
  color?: string
  formatValue?: (value: number) => string
  /** Writes the size of a change. The sign is added for you. Use it for points between two percentages. */
  formatChange?: (value: number) => string
  view?: "chart" | "table"
  loading?: boolean
  emptyMessage?: React.ReactNode
}) {
  const weigh = (item: DumbbellItem) => (sort === "change" ? item.to - item.from : sort === "from" ? item.from : item.to)
  const sorted = sort === "none" ? data : [...data].sort((a, b) => weigh(b) - weigh(a))
  const ticks = chartTicks(data.length ? data.flatMap((item) => [item.from, item.to]) : [0])
  const signed = (item: DumbbellItem) => {
    const change = item.to - item.from
    return `${change < 0 ? "−" : change > 0 ? "+" : ""}${formatChange(Math.abs(change))}`
  }
  const longest = Math.max(0, ...data.map((item) => plotTextWidth(item.name)))
  const right = Math.max(0, ...data.map((item) => plotTextWidth(signed(item)))) + 16
  const scaleOf = (width: number) => plotScale([ticks[0], ticks[ticks.length - 1]], [0, width])

  return (
    <Plot
      data-slot="dumbbell-chart"
      label={label}
      height={data.length * rowHeight + 28}
      view={view}
      loading={loading}
      emptyMessage={emptyMessage}
      className={className}
      columns={["", fromLabel, toLabel, changeLabel]}
      rows={sorted.map((item) => ({ name: item.name, values: [formatValue(item.from), formatValue(item.to), signed(item)] }))}
      legend={<ChartLegendList config={{ from: { label: fromLabel, color: FROM }, to: { label: toLabel, color } }} />}
      margin={(width) => ({ left: Math.min(longest + 18, width * 0.36), right, top: 0, bottom: 28 })}
      snap="y"
      stops={({ width }) =>
        sorted.map((item, row) => ({
          x: scaleOf(width)((item.from + item.to) / 2),
          y: rowHeight * (row + 0.5) - 4,
        }))
      }
      tooltip={(row) => (
        <PlotTip
          title={sorted[row].name}
          rows={[
            { label: fromLabel, value: formatValue(sorted[row].from), color: FROM, mark: "dot" },
            { label: toLabel, value: formatValue(sorted[row].to), color, mark: "dot" },
            { label: changeLabel, value: signed(sorted[row]) },
          ]}
        />
      )}
      {...props}
    >
      {({ width, margin, active, shown, ease }) => {
        const x = scaleOf(width)
        return (
          <>
            <PlotXAxis grid ticks={ticks.map((tick) => ({ x: x(tick), label: formatValue(tick) }))} />
            {/* Drawn in the order of the data, so a row keeps its element while it moves. */}
            {data.map((item) => {
              const row = sorted.indexOf(item)
              const isActive = active === row
              const [start, end] = [x(item.from), x(item.to)]
              const way = end < start ? -1 : 1
              // The line stops before the dots, or is left out when they touch.
              const [near, far] = [start + way * 6, end - way * 6]
              const hasLine = Math.abs(end - start) > 12
              return (
                <g
                  key={item.name}
                  opacity={active === null || isActive ? 1 : 0.4}
                  className="transition-[transform,opacity] duration-400 ease-out motion-reduce:transition-none"
                  style={{ transform: `translateY(${rowHeight * (row + 0.5)}px)` }}
                >
                  <text x={-margin.left} dy="0.35em" className="fill-foreground">
                    {plotFit(item.name, margin.left - 14)}
                  </text>
                  <motion.path
                    fill="none"
                    stroke={color}
                    strokeWidth={isActive ? 4 : 3}
                    strokeOpacity={0.45}
                    initial={{ d: `M${start},0H${start}` }}
                    animate={{ d: shown && hasLine ? `M${near},0H${far}` : `M${start},0H${start}` }}
                    transition={ease(row * 2)}
                  />
                  <circle cx={start} r={5} fill="var(--card)" stroke={FROM} strokeWidth={2} />
                  <motion.circle
                    r={6}
                    fill={color}
                    initial={{ cx: start }}
                    animate={{ cx: shown ? end : start }}
                    transition={ease(row * 2)}
                  />
                  <text
                    x={width + margin.right}
                    dy="0.35em"
                    textAnchor="end"
                    className={isActive ? "fill-foreground font-medium tabular-nums" : "fill-muted-foreground tabular-nums"}
                  >
                    {signed(item)}
                  </text>
                </g>
              )
            })}
          </>
        )
      }}
    </Plot>
  )
}

export { DumbbellChart, type DumbbellItem }
