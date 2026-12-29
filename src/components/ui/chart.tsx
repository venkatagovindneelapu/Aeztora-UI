"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import * as RechartsPrimitive from "recharts"
import type { TooltipValueType } from "recharts"

// Format: { THEME_NAME: CSS_SELECTOR }
const THEMES = { light: "", dark: ".dark" } as const

const INITIAL_DIMENSION = { width: 320, height: 200 } as const
type TooltipNameType = number | string

export type ChartConfig = Record<
  string,
  {
    label?: React.ReactNode
    icon?: React.ComponentType
  } & (
    | { color?: string; theme?: never }
    | { color?: never; theme: Record<keyof typeof THEMES, string> }
  )
>

type ChartContextProps = {
  config: ChartConfig
}

const ChartContext = React.createContext<ChartContextProps | null>(null)

function useChart() {
  const context = React.useContext(ChartContext)

  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />")
  }

  return context
}

function ChartContainer({
  id,
  className,
  children,
  config,
  initialDimension = INITIAL_DIMENSION,
  ...props
}: React.ComponentProps<"div"> & {
  config: ChartConfig
  children: React.ComponentProps<
    typeof RechartsPrimitive.ResponsiveContainer
  >["children"]
  initialDimension?: {
    width: number
    height: number
  }
}) {
  const uniqueId = React.useId()
  const chartId = `chart-${id ?? uniqueId.replace(/:/g, "")}`

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-slot="chart"
        data-chart={chartId}
        className={cn(
          "flex aspect-video justify-center text-xs [&_.recharts-cartesian-axis-tick-value]:fill-muted-foreground! [&_.recharts-polar-angle-axis-tick-value]:fill-muted-foreground! [&_.recharts-polar-radius-axis-tick-value]:fill-muted-foreground! [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-muted-foreground/50 [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-hidden [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:stroke-none [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border [&_.recharts-sector]:outline-hidden [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-surface]:rounded-lg [&_.recharts-surface]:outline-hidden [&_.recharts-surface:focus-visible]:ring-3 [&_.recharts-surface:focus-visible]:ring-ring/50",
          className
        )}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        {/* Recharts makes a random id while it renders. Next.js with Cache Components stops the build unless that waits for the visitor. */}
        <React.Suspense fallback={null}>
          <RechartsPrimitive.ResponsiveContainer
            initialDimension={initialDimension}
          >
            {children}
          </RechartsPrimitive.ResponsiveContainer>
        </React.Suspense>
      </div>
    </ChartContext.Provider>
  )
}

const ChartStyle = ({ id, config }: { id: string; config: ChartConfig }) => {
  const colorConfig = Object.entries(config).filter(
    ([, config]) => config.theme ?? config.color
  )

  if (!colorConfig.length) {
    return null
  }

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: Object.entries(THEMES)
          .map(
            ([theme, prefix]) => `
${prefix} [data-chart=${id}] {
${colorConfig
  .map(([key, itemConfig]) => {
    const color =
      itemConfig.theme?.[theme as keyof typeof itemConfig.theme] ??
      itemConfig.color
    return color ? `  --color-${key}: ${color};` : null
  })
  .join("\n")}
}
`
          )
          .join("\n"),
      }}
    />
  )
}

const ChartTooltip = RechartsPrimitive.Tooltip

function ChartTooltipContent({
  active,
  payload,
  className,
  indicator = "dot",
  hideLabel = false,
  hideIndicator = false,
  label,
  labelFormatter,
  labelClassName,
  formatter,
  color,
  nameKey,
  labelKey,
  valueFormatter,
  showTotal = false,
}: React.ComponentProps<typeof RechartsPrimitive.Tooltip> &
  React.ComponentProps<"div"> & {
    hideLabel?: boolean
    hideIndicator?: boolean
    indicator?: "line" | "dot" | "dashed"
    nameKey?: string
    labelKey?: string
    /** Formats each number and keeps the row as it is. Use `formatter` to replace the whole row. */
    valueFormatter?: (value: number) => string
    /** Adds a line with the sum. For stacked series. */
    showTotal?: boolean
  } & Omit<
    RechartsPrimitive.DefaultTooltipContentProps<
      TooltipValueType,
      TooltipNameType
    >,
    "accessibilityLayer"
  >) {
  const { config } = useChart()

  const tooltipLabel = React.useMemo(() => {
    if (hideLabel || !payload?.length) {
      return null
    }

    const [item] = payload
    const key = `${labelKey ?? item?.dataKey ?? item?.name ?? "value"}`
    const itemConfig = getPayloadConfigFromPayload(config, item, key)
    const value =
      !labelKey && typeof label === "string"
        ? (config[label]?.label ?? label)
        : itemConfig?.label

    if (labelFormatter) {
      return (
        <div className={cn("font-medium", labelClassName)}>
          {labelFormatter(value, payload)}
        </div>
      )
    }

    if (!value) {
      return null
    }

    return <div className={cn("font-medium", labelClassName)}>{value}</div>
  }, [
    label,
    labelFormatter,
    payload,
    hideLabel,
    labelClassName,
    config,
    labelKey,
  ])

  if (!active || !payload?.length) {
    return null
  }

  const nestLabel = payload.length === 1 && indicator !== "dot"
  const formatNumber =
    valueFormatter ?? ((value: number) => value.toLocaleString("en-US"))
  const total = payload.reduce(
    (sum, item) => sum + (typeof item.value === "number" ? item.value : 0),
    0
  )

  return (
    <div
      role="status"
      className={cn(
        "grid min-w-32 items-start gap-1.5 rounded-lg bg-popover px-2.5 py-2 text-xs text-popover-foreground shadow-floating ring-1 ring-foreground/10",
        className
      )}
    >
      {!nestLabel ? tooltipLabel : null}
      <div className="grid gap-1.5">
        {payload
          .filter((item) => item.type !== "none")
          .map((item, index) => {
            const key = `${nameKey ?? item.name ?? item.dataKey ?? "value"}`
            const itemConfig = getPayloadConfigFromPayload(config, item, key)
            const indicatorColor = color ?? item.payload?.fill ?? item.color

            return (
              <div
                key={index}
                className={cn(
                  "flex w-full flex-wrap items-stretch gap-2 [&>svg]:h-2.5 [&>svg]:w-2.5 [&>svg]:text-muted-foreground",
                  indicator === "dot" && "items-center"
                )}
              >
                {formatter && item?.value !== undefined && item.name ? (
                  formatter(item.value, item.name, item, index, item.payload)
                ) : (
                  <>
                    {itemConfig?.icon ? (
                      <itemConfig.icon />
                    ) : (
                      !hideIndicator && (
                        <div
                          className={cn(
                            "shrink-0 rounded-xs border-(--color-border) bg-(--color-bg)",
                            {
                              "h-2.5 w-2.5": indicator === "dot",
                              "w-1": indicator === "line",
                              "w-0 border-[1.5px] border-dashed bg-transparent":
                                indicator === "dashed",
                              "my-0.5": nestLabel && indicator === "dashed",
                            }
                          )}
                          style={
                            {
                              "--color-bg": indicatorColor,
                              "--color-border": indicatorColor,
                            } as React.CSSProperties
                          }
                        />
                      )
                    )}
                    <div
                      className={cn(
                        "flex flex-1 justify-between gap-4 leading-none",
                        nestLabel ? "items-end" : "items-center"
                      )}
                    >
                      <div className="grid gap-1.5">
                        {nestLabel ? tooltipLabel : null}
                        <span className="text-muted-foreground">
                          {itemConfig?.label ?? item.name}
                        </span>
                      </div>
                      {item.value != null && (
                        <span className="font-medium text-foreground tabular-nums">
                          {typeof item.value === "number"
                            ? formatNumber(item.value)
                            : String(item.value)}
                        </span>
                      )}
                    </div>
                  </>
                )}
              </div>
            )
          })}
        {showTotal && payload.length > 1 ? (
          <div className="flex justify-between gap-4 border-t pt-2 leading-none">
            <span className="text-muted-foreground">Total</span>
            <span className="font-medium tabular-nums">
              {formatNumber(total)}
            </span>
          </div>
        ) : null}
      </div>
    </div>
  )
}

const ChartLegend = RechartsPrimitive.Legend

function ChartLegendContent({
  className,
  hideIcon = false,
  payload,
  verticalAlign = "bottom",
  nameKey,
}: React.ComponentProps<"div"> & {
  hideIcon?: boolean
  nameKey?: string
} & RechartsPrimitive.DefaultLegendContentProps) {
  const { config } = useChart()

  if (!payload?.length) {
    return null
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center gap-4",
        verticalAlign === "top" ? "pb-3" : "pt-3",
        className
      )}
    >
      {payload
        .filter((item) => item.type !== "none")
        .map((item, index) => {
          const key = `${nameKey ?? item.dataKey ?? "value"}`
          const itemConfig = getPayloadConfigFromPayload(config, item, key)

          return (
            <div
              key={index}
              className={cn(
                "flex items-center gap-1.5 [&>svg]:h-3 [&>svg]:w-3 [&>svg]:text-muted-foreground"
              )}
            >
              {itemConfig?.icon && !hideIcon ? (
                <itemConfig.icon />
              ) : (
                <div
                  className="h-2 w-2 shrink-0 rounded-xs"
                  style={{
                    backgroundColor: item.color,
                  }}
                />
              )}
              {itemConfig?.label}
            </div>
          )
        })}
    </div>
  )
}

function getPayloadConfigFromPayload(
  config: ChartConfig,
  payload: unknown,
  key: string
) {
  if (typeof payload !== "object" || payload === null) {
    return undefined
  }

  const payloadPayload =
    "payload" in payload &&
    typeof payload.payload === "object" &&
    payload.payload !== null
      ? payload.payload
      : undefined

  let configLabelKey: string = key

  if (
    key in payload &&
    typeof payload[key as keyof typeof payload] === "string"
  ) {
    configLabelKey = payload[key as keyof typeof payload] as string
  } else if (
    payloadPayload &&
    key in payloadPayload &&
    typeof payloadPayload[key as keyof typeof payloadPayload] === "string"
  ) {
    configLabelKey = payloadPayload[
      key as keyof typeof payloadPayload
    ] as string
  }

  return configLabelKey in config ? config[configLabelKey] : config[key]
}

/**
 * The parts below are shared by the ready-made charts (area, line, bar and so on).
 * Use them to build your own chart with the same frame, legend and table.
 */

const CHART_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
]

/** The colour for a place in the list. After five it is grey: fold the rest into "Other". */
function chartColor(index: number) {
  return CHART_COLORS[index] ?? "var(--muted-foreground)"
}

/** Gives each series without a colour the next one, by its place in the config. */
function withChartColors(config: ChartConfig): ChartConfig {
  return Object.fromEntries(
    Object.entries(config).map(([key, item], index) => [
      key,
      item.color || item.theme ? item : { ...item, color: chartColor(index) },
    ])
  ) as ChartConfig
}

function formatChartNumber(value: number) {
  return value.toLocaleString("en-US")
}

/** Short numbers: 800, 1.5K, 10K, 1.2M. Keeps an axis narrow. */
function formatChartAxis(value: number) {
  return value.toLocaleString("en-US", {
    notation: "compact",
    maximumFractionDigits: 2,
  })
}

/** Three to five even, round steps that cover the numbers with the least empty space. */
function chartTicks(values: number[]) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = max - min || Math.abs(max) || 1
  const size = 10 ** Math.floor(Math.log10(range))
  const [best] = [0.1, 0.2, 0.25, 0.5, 1, 2]
    .map((unit) => {
      const step = unit * size
      const start = Math.floor(min / step + 1e-9)
      const count = Math.max(Math.ceil(max / step - 1e-9) - start, 1)
      return { step, start, count, length: count * step }
    })
    .filter(({ count }) => count <= 5)
    .sort((a, b) => a.length - b.length || b.count - a.count)

  return Array.from({ length: best.count + 1 }, (_, i) =>
    Number(((best.start + i) * best.step).toPrecision(12))
  )
}

/**
 * A dashed line for a goal or a limit, with its name and number on it.
 * The text goes to the end of the line where the data is furthest away.
 */
function ChartReferenceLine({
  value,
  label,
  axis = "y",
  data = [],
  series = [],
  filled = false,
}: {
  value: number
  /** The text on the line, such as "Goal 250". */
  label: string
  /** The axis the value belongs to. Use "x" for horizontal bars. */
  axis?: "x" | "y"
  /** The points in the chart, used to find a free spot for the text. */
  data?: Record<string, unknown>[]
  series?: string[]
  /** Set for bars: a bar that is taller than the line would sit behind the text. */
  filled?: boolean
}) {
  const room = (points: Record<string, unknown>[]) =>
    Math.min(
      ...points.flatMap((point) =>
        series.map((key) => {
          const above = Number(point[key] ?? value) - value
          return filled ? -above : Math.abs(above)
        })
      )
    )
  const part = Math.ceil(data.length / 4)
  const atStart = room(data.slice(0, part)) > room(data.slice(-part))

  return (
    <RechartsPrimitive.ReferenceLine
      {...{ [axis]: value }}
      ifOverflow="extendDomain"
      stroke="var(--muted-foreground)"
      strokeWidth={1.5}
      strokeDasharray="6 4"
      label={({ viewBox }: { viewBox?: object }) => {
        const box = { x: 0, y: 0, width: 0, height: 0, ...viewBox }
        const isAcross = axis === "y"
        return (
          <text
            x={isAcross ? (atStart ? box.x + 4 : box.x + box.width - 4) : box.x + 8}
            y={isAcross ? box.y - 7 : box.y + 10}
            textAnchor={isAcross && !atStart ? "end" : "start"}
            className="fill-foreground stroke-background font-medium"
            strokeWidth={4}
            strokeLinejoin="round"
            paintOrder="stroke"
          >
            {label}
          </text>
        )
      }}
    />
  )
}

/** Remembers which series are switched off. Switching off the last one brings them all back. */
function useSeriesToggle(keys: string[]) {
  const [off, setOff] = React.useState<string[]>([])
  const hidden = off.filter((key) => keys.includes(key))

  function toggle(key: string) {
    if (hidden.includes(key)) setOff(hidden.filter((item) => item !== key))
    else setOff(hidden.length < keys.length - 1 ? [...hidden, key] : [])
  }

  return { hidden, toggle }
}

function ChartLegendList({
  config,
  series = Object.keys(config),
  indicator = "dot",
  dashed = [],
  hiddenSeries = [],
  onToggle,
  className,
  ...props
}: Omit<React.ComponentProps<"ul">, "onToggle"> & {
  /** Labels and colours for each series. */
  config: ChartConfig
  /** The series to list, in order. Defaults to all of them. */
  series?: string[]
  /** Match the marks: a square for bars and areas, a line for lines. */
  indicator?: "dot" | "line"
  /** Series drawn with a dashed line. */
  dashed?: string[]
  /** Series that are switched off. */
  hiddenSeries?: string[]
  /** Turns each item into a button that shows or hides its series. */
  onToggle?: (key: string) => void
}) {
  const colors = withChartColors(config)

  return (
    <ul
      data-slot="chart-legend-list"
      className={cn(
        "flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground",
        onToggle && "gap-x-1",
        className
      )}
      {...props}
    >
      {series.map((key) => {
        const item = colors[key]
        const isHidden = hiddenSeries.includes(key)
        const content = (
          <>
            {item?.icon ? (
              <span className="shrink-0 [&_svg]:size-3">
                <item.icon />
              </span>
            ) : (
              <svg
                aria-hidden="true"
                width={indicator === "dot" ? 8 : 14}
                height="8"
                className={cn(
                  "shrink-0 transition-opacity",
                  isHidden && "opacity-30"
                )}
                style={{
                  color: item?.theme ? `var(--color-${key})` : item?.color,
                }}
              >
                {indicator === "dot" ? (
                  <rect width="8" height="8" rx="2" fill="currentColor" />
                ) : (
                  <path
                    d="M0 4H14"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray={dashed.includes(key) ? "5 4" : undefined}
                  />
                )}
              </svg>
            )}
            {item?.label ?? key}
          </>
        )

        return (
          <li key={key} className="flex">
            {onToggle ? (
              <button
                type="button"
                aria-pressed={!isHidden}
                onClick={() => onToggle(key)}
                className={cn(
                  "flex h-6 items-center gap-1.5 rounded-md px-1.5 transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
                  isHidden && "text-muted-foreground/60 line-through"
                )}
              >
                {content}
              </button>
            ) : (
              <span className="flex items-center gap-1.5">{content}</span>
            )}
          </li>
        )
      })}
    </ul>
  )
}

type ChartTableRow = { name: string; values: React.ReactNode[] }

function ChartTable({
  caption,
  columns,
  rows,
  className,
  ...props
}: React.ComponentProps<"table"> & {
  /** What the numbers are about. Read out by screen readers. */
  caption: string
  /** Column headings. The first one is for the row names. */
  columns: React.ReactNode[]
  /** One row per point. */
  rows: ChartTableRow[]
}) {
  return (
    <table
      data-slot="chart-table"
      className={cn("w-full text-sm", className)}
      {...props}
    >
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr className="text-xs text-muted-foreground">
          {columns.map((column, index) =>
            column ? (
              <th
                key={index}
                scope="col"
                className="h-8 px-2 text-right font-medium whitespace-nowrap first:pl-0 first:text-left last:pr-0"
              >
                {column}
              </th>
            ) : (
              <td key={index} />
            )
          )}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => (
          <tr key={index} className="border-t">
            <th scope="row" className="h-8 pr-2 text-left font-normal">
              {row.name}
            </th>
            {row.values.map((value, column) => (
              <td
                key={column}
                className="h-8 px-2 text-right tabular-nums last:pr-0"
              >
                {value ?? "–"}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function ChartEmpty({
  className,
  children = "No data yet",
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="chart-empty"
      className={cn(
        "relative flex min-h-24 w-full items-center justify-center text-sm text-muted-foreground",
        className
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 flex flex-col justify-between [&>i]:border-t"
      >
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="relative flex flex-col items-center gap-2 px-4 text-center text-balance">
        {children}
      </div>
    </div>
  )
}

function ChartFrame({
  label,
  height,
  columns,
  rows,
  view = "chart",
  loading = false,
  emptyMessage,
  legend,
  legendPosition = "bottom",
  className,
  children,
  ...props
}: React.ComponentProps<"figure"> & {
  /** What the chart shows, in a few words. Screen readers read it out. */
  label: string
  /** Height of the plot in pixels. The legend comes on top of that. */
  height: number
  /** Headings for the table of numbers. */
  columns: React.ReactNode[]
  /** The same numbers as the drawing. Without rows the empty message shows. */
  rows: ChartTableRow[]
  /** Show the drawing, or the same numbers as a table. */
  view?: "chart" | "table"
  /** Dims the drawing while new numbers load, so nothing jumps. */
  loading?: boolean
  /** Shown when there are no rows. */
  emptyMessage?: React.ReactNode
  legend?: React.ReactNode
  legendPosition?: "top" | "bottom"
}) {
  const isEmpty = rows.length === 0
  const isTable = view === "table" && !isEmpty

  return (
    <figure
      data-slot="chart-frame"
      aria-label={label}
      aria-busy={loading || undefined}
      className={cn("relative flex w-full min-w-0 flex-col gap-3", className)}
      {...props}
    >
      {isEmpty ? (
        <ChartEmpty style={{ height }}>
          {loading ? "Loading" : emptyMessage}
        </ChartEmpty>
      ) : (
        <>
          {!isTable && legendPosition === "top" ? legend : null}
          <div
            className={cn(
              "min-w-0 transition-opacity duration-200",
              loading && "opacity-40"
            )}
            style={isTable ? { minHeight: height } : undefined}
          >
            {isTable ? (
              <ChartTable caption={label} columns={columns} rows={rows} />
            ) : (
              children
            )}
          </div>
          {!isTable && legendPosition === "bottom" && legend ? (
            <div className="flex justify-center">{legend}</div>
          ) : null}
          {!isTable ? (
            <div className="sr-only">
              <ChartTable caption={label} columns={columns} rows={rows} />
            </div>
          ) : null}
        </>
      )}
    </figure>
  )
}

export {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartStyle,
  ChartFrame,
  ChartReferenceLine,
  ChartLegendList,
  ChartTable,
  ChartEmpty,
  chartColor,
  chartTicks,
  withChartColors,
  formatChartNumber,
  formatChartAxis,
  useSeriesToggle,
}
