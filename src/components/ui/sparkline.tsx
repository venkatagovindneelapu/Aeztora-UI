import * as React from "react"
import { cn } from "@/lib/utils"

type Point = [x: number, y: number]

/** A smooth line that never goes above or below the numbers (monotone cubic). */
function smoothPath(points: Point[]) {
  const slopes = points
    .slice(1)
    .map(([x, y], i) => (y - points[i][1]) / (x - points[i][0]))
  const tangents = points.map((_, i) => {
    const before = slopes[i - 1] ?? slopes[i] ?? 0
    const after = slopes[i] ?? before
    return before * after <= 0 ? 0 : (2 * before * after) / (before + after)
  })
  return points.reduce((path, [x, y], i) => {
    if (i === 0) return `M${x} ${y}`
    const [px, py] = points[i - 1]
    const third = (x - px) / 3
    const from = `${(px + third).toFixed(2)} ${(py + tangents[i - 1] * third).toFixed(2)}`
    const to = `${(x - third).toFixed(2)} ${(y - tangents[i] * third).toFixed(2)}`
    return `${path}C${from} ${to} ${x.toFixed(2)} ${y.toFixed(2)}`
  }, "")
}

function Sparkline({
  data,
  variant = "line",
  label,
  min,
  max,
  showEnd = false,
  formatValue = (value) => value.toLocaleString("en-US"),
  className,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  /** The numbers, oldest first. */
  data: number[]
  variant?: "line" | "area" | "bar"
  /** What the numbers are, such as "Visitors". Screen readers get a short summary with it. */
  label?: string
  /** Bottom of the scale. The lowest number when left out; bars always include zero. */
  min?: number
  /** Top of the scale. The highest number when left out. Set both to compare several sparklines. */
  max?: number
  /** Put a dot on the last point, or keep only the last bar in full colour. */
  showEnd?: boolean
  /** Writes the numbers in the summary for screen readers. */
  formatValue?: (value: number) => string
}) {
  const isBar = variant === "bar"
  const lowest = Math.min(...data)
  const highest = Math.max(...data)
  const bottom = min ?? (isBar ? Math.min(0, lowest) : lowest)
  const top = max ?? (isBar ? Math.max(0, highest) : highest)
  // Percent from the bottom. A flat series sits in the middle.
  const level = (value: number) =>
    top === bottom ? 50 : ((value - bottom) / (top - bottom)) * 100
  const points = data.map((value, i): Point => [
    data.length > 1 ? (i / (data.length - 1)) * 100 : 50,
    100 - level(value),
  ])
  const path = points.length > 1 ? smoothPath(points) : ""
  const last = data[data.length - 1]
  const summary = data.length
    ? `from ${formatValue(data[0])} to ${formatValue(last)}, lowest ${formatValue(lowest)}, highest ${formatValue(highest)}`
    : "no data"

  return (
    <span
      data-slot="sparkline"
      data-variant={variant}
      role="img"
      aria-label={label ? `${label}: ${summary}` : summary}
      className={cn(
        "relative inline-block h-8 w-24 shrink-0 align-middle text-chart-1",
        className
      )}
      {...props}
    >
      {data.length === 0 ? (
        <span className="absolute inset-x-0 top-1/2 border-t border-dashed border-muted-foreground/40" />
      ) : isBar ? (
        <span className="absolute inset-0 flex gap-[2px]">
          {data.map((value, i) => {
            const zero = Math.min(Math.max(level(0), 0), 100)
            return (
              <span key={i} className="relative min-w-px flex-1">
                <span
                  className={cn(
                    "absolute inset-x-0 min-h-px rounded-xs bg-current",
                    showEnd && i < data.length - 1 && "opacity-35"
                  )}
                  style={{
                    bottom: `${Math.min(zero, level(value))}%`,
                    height: `${Math.abs(level(value) - zero)}%`,
                  }}
                />
              </span>
            )
          })}
        </span>
      ) : (
        <span className={cn("absolute inset-y-[3px]", showEnd ? "inset-x-[3px]" : "inset-x-px")}>
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="size-full overflow-visible"
          >
            {variant === "area" ? (
              <path
                d={`${path}L100 104L0 104Z`}
                fill="currentColor"
                fillOpacity="0.12"
              />
            ) : null}
            <path
              d={path}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {showEnd || data.length === 1 ? (
            <span
              className="absolute size-1.5 -translate-1/2 rounded-full bg-current"
              style={{
                left: `${points[points.length - 1][0]}%`,
                top: `${points[points.length - 1][1]}%`,
              }}
            />
          ) : null}
        </span>
      )}
    </span>
  )
}

export { Sparkline }
