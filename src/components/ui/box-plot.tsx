"use client"

import * as React from "react"
import { motion } from "motion/react"
import { chartTicks, formatChartNumber } from "@/components/ui/chart"
import { Plot, PlotTip, PlotXAxis, plotFit, plotScale, plotTextWidth, usePlot } from "@/components/ui/plot"

type BoxPlotGroup = {
  name: string
  /** All measurements of this group. The box is worked out from them. */
  values: number[]
}

type Summary = {
  name: string
  count: number
  low: number
  q1: number
  median: number
  q3: number
  high: number
  outliers: number[]
  inside: number[]
}

function summarise({ name, values }: BoxPlotGroup): Summary {
  const sorted = [...values].sort((a, b) => a - b)
  const at = (part: number) => {
    const spot = (sorted.length - 1) * part
    const before = sorted[Math.floor(spot)] ?? 0
    return before + ((sorted[Math.ceil(spot)] ?? before) - before) * (spot % 1)
  }
  const [q1, median, q3] = [at(0.25), at(0.5), at(0.75)]
  // The usual rule: more than one and a half boxes away counts as an outlier.
  const reach = (q3 - q1) * 1.5
  const inside = sorted.filter((value) => value >= q1 - reach && value <= q3 + reach)
  return {
    name,
    count: sorted.length,
    low: inside[0] ?? q1,
    q1,
    median,
    q3,
    high: inside[inside.length - 1] ?? q3,
    outliers: sorted.filter((value) => value < q1 - reach || value > q3 + reach),
    inside,
  }
}

function Row({ box, row, size, at, color, showPoints }: {
  box: Summary
  row: number
  size: number
  at: (value: number) => number
  color: string
  showPoints: boolean
}) {
  const { width, margin, active, shown, ease } = usePlot()
  const middle = size * (row + 0.5)
  const half = Math.min(size * 0.28, 11)
  const start = at(box.median)
  const isActive = active === row

  return (
    <g data-index={row} className="transition-opacity duration-150" opacity={active === null || isActive ? 1 : 0.55}>
      <rect x={-margin.left} y={size * row} width={width + margin.left + margin.right} height={size} className="fill-transparent" />
      <text x={-margin.left} y={middle} dy="0.35em" className={isActive ? "fill-foreground" : "fill-muted-foreground"}>
        {plotFit(box.name, margin.left - 12)}
      </text>
      {/* Everything opens out from the median. */}
      <motion.path
        fill="none"
        strokeWidth={1.5}
        stroke={color}
        initial={{ d: `M${start},${middle}H${start}M${start},${middle}V${middle}M${start},${middle}V${middle}` }}
        animate={{
          d: shown
            ? `M${at(box.low)},${middle}H${at(box.high)}M${at(box.low)},${middle - 5}V${middle + 5}M${at(box.high)},${middle - 5}V${middle + 5}`
            : `M${start},${middle}H${start}M${start},${middle}V${middle}M${start},${middle}V${middle}`,
        }}
        transition={ease(row * 2)}
      />
      <motion.rect
        y={0}
        height={half * 2}
        fill={`color-mix(in oklab, ${color} ${isActive ? 48 : 34}%, var(--card))`}
        className="transition-[fill] duration-150"
        initial={{ attrX: start, attrY: middle - half, width: 0 }}
        animate={{
          attrX: shown ? at(box.q1) : start,
          attrY: middle - half,
          width: shown ? Math.max(at(box.q3) - at(box.q1), 2) : 0,
        }}
        transition={ease(row * 2 + 2)}
      />
      <line x1={start} x2={start} y1={middle - half} y2={middle + half} strokeWidth={2.5} className="stroke-foreground" />
      {[...(showPoints ? box.inside : []), ...box.outliers].map((value, i, all) => {
        const isOutlier = i >= all.length - box.outliers.length
        // Points are spread over the height of the box in a fixed order, so they never jump.
        const lane = isOutlier ? 0 : (((i * 7) % 5) - 2) * (half / 3)
        return (
          <motion.circle
            key={i}
            cx={at(value)}
            cy={middle + lane}
            r={isOutlier ? 3.5 : 2}
            fill={isOutlier ? "var(--card)" : color}
            stroke={isOutlier ? color : "none"}
            strokeWidth={1.5}
            initial={{ opacity: 0 }}
            animate={{ opacity: shown ? (isOutlier ? 1 : 0.7) : 0 }}
            transition={ease(row * 2 + 8)}
          />
        )
      })}
    </g>
  )
}

/** Compares how groups are spread out. Point at one to measure the others against its median. */
function BoxPlot({
  data,
  label,
  rowHeight = 40,
  color = "var(--chart-1)",
  showPoints = false,
  formatValue = formatChartNumber,
  words = { median: "Median", middle: "Middle half", ends: "Without outliers", count: "Measured", outliers: "Outliers" },
  view,
  loading,
  emptyMessage,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "ref"> & {
  data: BoxPlotGroup[]
  /** What the chart shows, in a few words. Screen readers read it out. */
  label: string
  /** Pixels for each group. */
  rowHeight?: number
  /** Colour of the boxes. */
  color?: string
  /** Draw every measurement on its box. Good for up to about a hundred. */
  showPoints?: boolean
  formatValue?: (value: number) => string
  /** The words in the tooltip and the table. */
  words?: Record<"median" | "middle" | "ends" | "count" | "outliers", string>
  view?: "chart" | "table"
  loading?: boolean
  emptyMessage?: React.ReactNode
}) {
  const boxes = data.filter((group) => group.values.length).map(summarise)
  const ticks = chartTicks(boxes.length ? boxes.flatMap((box) => [box.low, box.high, ...box.outliers]) : [0])
  const longest = Math.max(0, ...boxes.map((box) => plotTextWidth(box.name)))
  const writeGap = (gap: number) => `${gap < 0 ? "−" : "+"}${formatValue(Math.abs(gap))}`
  const right = Math.max(0, ...boxes.map((box) => plotTextWidth(writeGap(box.median)))) + 12
  const scaleOf = (width: number) => plotScale([ticks[0], ticks[ticks.length - 1]], [0, width])
  const between = (from: number, to: number) => `${formatValue(from)} to ${formatValue(to)}`

  return (
    <Plot
      data-slot="box-plot"
      label={label}
      height={boxes.length * rowHeight + 28}
      view={view}
      loading={loading}
      emptyMessage={emptyMessage}
      className={className}
      columns={["", words.median, words.middle, words.ends, words.outliers, words.count]}
      rows={boxes.map((box) => ({
        name: box.name,
        values: [
          formatValue(box.median),
          between(box.q1, box.q3),
          between(box.low, box.high),
          box.outliers.length,
          box.count,
        ],
      }))}
      margin={(width) => ({ left: Math.min(longest + 16, width * 0.3), right, top: 0, bottom: 28 })}
      snap="y"
      stops={({ width }) => boxes.map((box, row) => ({ x: scaleOf(width)(box.median), y: rowHeight * (row + 0.5) - 8 }))}
      tooltip={(i) => (
        <PlotTip
          title={boxes[i].name}
          rows={[
            { label: words.median, value: formatValue(boxes[i].median) },
            { label: words.middle, value: between(boxes[i].q1, boxes[i].q3) },
            { label: words.ends, value: between(boxes[i].low, boxes[i].high) },
            { label: words.count, value: boxes[i].count },
          ]}
          note={boxes[i].outliers.length ? `${words.outliers}: ${boxes[i].outliers.map(formatValue).join(", ")}` : undefined}
        />
      )}
      {...props}
    >
      {({ width, height, active }) => {
        const at = scaleOf(width)
        const chosen = active === null ? undefined : boxes[active]
        return (
          <>
            <PlotXAxis grid ticks={ticks.map((tick) => ({ x: at(tick), label: formatValue(tick) }))} />
            {chosen ? (
              <line x1={at(chosen.median)} x2={at(chosen.median)} y2={height} strokeWidth={1.5} strokeDasharray="6 4" className="stroke-muted-foreground" />
            ) : null}
            {boxes.map((box, row) => (
              <React.Fragment key={box.name}>
                <Row box={box} row={row} size={rowHeight} at={at} color={color} showPoints={showPoints} />
                <text x={width + right} y={rowHeight * (row + 0.5)} dy="0.35em" textAnchor="end" className={`pointer-events-none tabular-nums ${chosen && chosen !== box ? "fill-muted-foreground" : "fill-foreground font-medium"}`}>
                  {chosen && chosen !== box ? writeGap(box.median - chosen.median) : formatValue(box.median)}
                </text>
              </React.Fragment>
            ))}
          </>
        )
      }}
    </Plot>
  )
}

export { BoxPlot, type BoxPlotGroup }
