/** Three small charts, drawn by hand from the issues they stand for. Blue marks what each issue is about. */

const picture = {
  viewBox: "0 0 240 120",
  preserveAspectRatio: "none",
  "aria-hidden": true,
  className: "h-28 w-full overflow-visible md:h-32",
}

/** Keeps a line at its own width while the picture stretches to its column. */
const line = { vectorEffect: "non-scaling-stroke" } as const

/** Hours of daylight from June to June. */
export function DaylightChart() {
  const at = (step: number) => {
    const y = 60 - Math.cos((step / 48) * Math.PI * 2) * 48
    return `${(step * 5).toFixed(1)},${y.toFixed(1)}`
  }
  const between = (from: number, to: number) =>
    Array.from({ length: to - from + 1 }, (_, i) => at(from + i)).join(" ")

  return (
    <svg {...picture}>
      {[12, 60, 108].map((y) => (
        <line
          key={y}
          {...line}
          x2="240"
          y1={y}
          y2={y}
          className="stroke-border"
        />
      ))}
      <g fill="none" strokeWidth="2">
        <polyline
          {...line}
          points={between(0, 48)}
          className="stroke-foreground/30"
        />
        <polyline {...line} points={between(21, 27)} className="stroke-brand" />
      </g>
    </svg>
  )
}

/** Minutes of waiting at one bus stop: most are short, a few are very long. */
export function BusChart() {
  const heights = [34, 78, 100, 88, 61, 44, 30, 22, 15, 11, 8, 6, 9, 13, 7, 4]
  return (
    <svg {...picture}>
      {heights.map((height, i) => (
        <rect
          key={i}
          x={i * 15.1}
          y={112 - height}
          width="13.5"
          height={height}
          className={i > 10 ? "fill-brand" : "fill-foreground/20"}
        />
      ))}
      <line {...line} x2="240" y1="112" y2="112" className="stroke-border" />
    </svg>
  )
}

/** The price of the same loaf two years apart, one line for each shop. */
export function LoafChart() {
  const shops = [
    [108, 92],
    [101, 84],
    [95, 76],
    [88, 14],
    [82, 70],
    [74, 60],
    [66, 28],
  ]
  return (
    <svg {...picture}>
      <line {...line} y1="8" y2="112" className="stroke-border" />
      <line {...line} x1="240" x2="240" y1="8" y2="112" className="stroke-border" />
      {shops.map(([from, to], i) => (
        <line
          key={i}
          {...line}
          x2="240"
          y1={from}
          y2={to}
          strokeWidth="2"
          className={from - to > 30 ? "stroke-brand" : "stroke-foreground/20"}
        />
      ))}
    </svg>
  )
}
