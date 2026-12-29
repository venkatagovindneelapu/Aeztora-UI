import { cn } from "@/lib/utils"

import { clock, type Booking } from "./parse"

const ROW = 26
const ROWS = 10

/** One day, ten hours tall. It starts later for an evening and earlier for a dawn. */
export function DayColumn({
  label,
  booked,
  draft,
  clash,
}: {
  label: string
  booked: Booking[]
  draft: Booking | null
  clash: boolean
}) {
  const hour = draft ? Math.floor(draft.start / 60) : 12
  const first = hour >= 16 ? 13 : hour < 8 ? Math.max(0, hour - 1) : 8
  const place = (item: Booking) => ({
    top: ((item.start - first * 60) / 60) * ROW,
    height: Math.max((item.length / 60) * ROW, 14),
  })

  return (
    <div className="rounded-lg bg-card text-card-foreground shadow-raised ring-1 ring-foreground/10">
      <p className="flex h-9 items-center justify-between border-b px-3 text-[0.8125rem]">
        <span className="font-medium">{label}</span>
        <span className="font-mono text-[0.6875rem] text-muted-foreground">June</span>
      </p>
      <div className="relative overflow-hidden" style={{ height: ROW * ROWS }}>
        {Array.from({ length: ROWS }, (_, row) => (
          <div
            key={row}
            className="absolute inset-x-0 flex border-t border-foreground/8 first:border-t-0"
            style={{ top: row * ROW, height: ROW }}
          >
            <span className="w-11 pt-0.5 pr-2 text-right font-mono text-[0.625rem] text-muted-foreground tabular-nums">
              {clock((first + row) * 60)}
            </span>
          </div>
        ))}
        {booked.map((item) => (
          <div
            key={`${item.title}${item.start}`}
            className="absolute right-2 left-11 overflow-hidden rounded-xs bg-muted px-1.5 text-[0.6875rem] leading-3.5 font-medium ring-1 ring-foreground/10"
            style={place(item)}
          >
            {item.title}
          </div>
        ))}
        {draft ? (
          <div
            className={cn(
              "absolute right-2 overflow-hidden rounded-xs bg-primary px-1.5 text-[0.6875rem] leading-3.5 font-medium text-primary-foreground shadow-floating transition-[top,height,left] duration-200 motion-reduce:transition-none",
              clash ? "left-[52%] ring-2 ring-warning" : "left-11"
            )}
            style={place(draft)}
          >
            <span className="block truncate">{draft.title || "New"}</span>
          </div>
        ) : null}
      </div>
    </div>
  )
}
