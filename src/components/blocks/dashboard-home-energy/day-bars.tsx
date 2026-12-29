"use client"

import { cn } from "@/lib/utils"

import { clock, kw, type Hour } from "./data"

const TOP = 7.4

/** Every hour of the day: what the house used, by where it came from. A line shows the sun. */
export function DayBars({ day, hour, onHour }: { day: Hour[]; hour: number; onHour: (hour: number) => void }) {
  const line = day.map((item) => `${((item.hour + 0.5) / 24) * 100},${100 - (item.sun / TOP) * 100}`).join("L")
  return (
    <div
      className="relative h-40 touch-pan-y"
      onPointerMove={(event) => {
        if (event.pointerType === "mouse" && event.buttons === 0) return
        const box = event.currentTarget.getBoundingClientRect()
        onHour(Math.max(0, Math.min(23, Math.floor(((event.clientX - box.left) / box.width) * 24))))
      }}
    >
      <div className="absolute inset-0 grid grid-cols-24 items-stretch">
        {day.map((item) => {
          const parts = [
            { ink: "bg-chart-2", power: Math.min(item.sun, item.house) },
            { ink: "bg-chart-3", power: Math.max(0, -item.battery) },
            { ink: "bg-chart-1", power: Math.max(0, item.grid) },
          ]
          return (
            <button
              key={item.hour}
              type="button"
              tabIndex={-1}
              aria-label={`${clock(item.hour)}, ${kw(item.house)}`}
              onClick={() => onHour(item.hour)}
              className={cn("flex h-full flex-col-reverse gap-0.5 px-[12%] outline-none hover:bg-muted", item.hour === hour && "bg-muted")}
            >
              {parts.map((part) => part.power > 0.04 ? (
                <span key={part.ink} className={cn("w-full transition-opacity", part.ink, item.hour !== hour && "opacity-60")} style={{ height: `${(part.power / TOP) * 100}%` }} />
              ) : null)}
            </button>
          )
        })}
      </div>
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full">
        <path d={`M${line}`} fill="none" strokeWidth={2} vectorEffect="non-scaling-stroke" strokeLinejoin="round" className="stroke-chart-2" />
      </svg>
    </div>
  )
}
