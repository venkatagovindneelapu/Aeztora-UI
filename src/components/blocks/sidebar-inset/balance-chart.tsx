import { money } from "./data"

/** Money moves in steps, so the line does too. */
export function BalanceChart({ days }: { days: number[] }) {
  const low = Math.min(...days)
  const high = Math.max(...days)
  const flat = high === low
  const width = 100
  const height = 40
  const step = width / days.length
  const y = (value: number) =>
    flat ? height / 2 : 3 + (1 - (value - low) / (high - low)) * (height - 6)

  const line = days
    .map((value, index) =>
      index === 0
        ? `M0 ${y(value)}H${step}`
        : `V${y(value)}H${(index + 1) * step}`
    )
    .join("")

  return (
    <figure className="min-w-0">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        role="img"
        aria-label={`Balance in December, between ${money(low)} and ${money(high)}`}
        className="h-20 w-full"
      >
        <path d={`${line}V${height}H0Z`} fill="var(--muted)" />
        <path
          d={line}
          fill="none"
          stroke="var(--foreground)"
          strokeWidth="1.5"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <figcaption className="flex justify-between border-t pt-1.5 text-xs text-muted-foreground">
        <span>1 December</span>
        <span>Today</span>
      </figcaption>
    </figure>
  )
}
