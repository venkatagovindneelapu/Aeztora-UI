"use client"

import { cn } from "@/lib/utils"

import { clock, COMFORT, degrees, hours, read, type Floor } from "./data"

const [LOW, HIGH, TALL] = [17, 27, 180]

/** One floor through the day: a column for every hour, against the band in which people feel well. */
export function FloorDay({ floor, set, hour, onHour }: { floor: Floor; set: number; hour: number; onHour: (hour: number) => void }) {
  const day = hours.map((at) => read(floor, set, at))
  const y = (value: number) => TALL - ((Math.max(LOW, Math.min(HIGH, value)) - LOW) / (HIGH - LOW)) * TALL
  const most = 1500
  return (
    <div className="space-y-5">
      <figure>
        <figcaption className="flex justify-between text-xs text-muted-foreground">
          <span>Warmth</span>
          <span className="font-medium text-foreground tabular-nums">{degrees(day[hour].warm)}</span>
        </figcaption>
        <div className="relative mt-2" style={{ height: TALL }}>
          <span aria-hidden className="absolute inset-x-0 border-y border-foreground/20 bg-foreground/6" style={{ top: y(COMFORT.high), height: y(COMFORT.low) - y(COMFORT.high) }} />
          <span aria-hidden className="absolute left-0 text-xs text-muted-foreground" style={{ top: y(COMFORT.high) - 18 }}>20° to 24° feels right</span>
          <svg aria-hidden viewBox={`0 0 240 ${TALL}`} preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
            <path d={`M${day.map((item, i) => `${i * 10 + 5},${y(item.warm).toFixed(1)}`).join("L")}`} fill="none" strokeWidth={2} strokeLinejoin="round" vectorEffect="non-scaling-stroke" className="stroke-foreground" />
          </svg>
          <span aria-hidden className="absolute size-3 -translate-1/2 rounded-full bg-foreground ring-2 ring-background" style={{ left: `${((hour + 0.5) / 24) * 100}%`, top: y(day[hour].warm) }} />
          <Hours hour={hour} onHour={onHour} read={(at) => degrees(day[at].warm)} />
        </div>
      </figure>
      <figure>
        <figcaption className="flex justify-between text-xs text-muted-foreground">
          <span>Used air, CO₂ in ppm</span>
          <span className="font-medium text-foreground tabular-nums">{day[hour].air.toLocaleString("en-US")}</span>
        </figcaption>
        <div className="relative mt-2 h-32 border-b">
          <span aria-hidden className="absolute inset-x-0 z-1 border-t border-dashed border-foreground/50" style={{ bottom: `${(COMFORT.air / most) * 100}%` }}>
            <span className="absolute bottom-3 left-0 text-xs text-muted-foreground">Open a window at 1,000</span>
          </span>
          <span aria-hidden className="absolute inset-0 grid grid-cols-24 items-end gap-0.5">
            {day.map((item, i) => <i key={i} className={cn("transition-[height] duration-300 motion-reduce:transition-none", item.air > COMFORT.air ? "bg-warning" : i === hour ? "bg-foreground" : "bg-foreground/25")} style={{ height: `${(item.air / most) * 100}%` }} />)}
          </span>
          <Hours hour={hour} onHour={onHour} read={(at) => `${day[at].air} ppm`} />
        </div>
        <p aria-hidden className="mt-1 grid grid-cols-4 text-xs text-muted-foreground tabular-nums">{[0, 6, 12, 18].map((at) => <span key={at}>{clock(at)}</span>)}</p>
      </figure>
    </div>
  )
}

function Hours({ hour, onHour, read: say }: { hour: number; onHour: (hour: number) => void; read: (hour: number) => string }) {
  return (
    <span className="absolute inset-0 z-2 grid grid-cols-24">
      {hours.map((at) => <button key={at} type="button" tabIndex={-1} aria-label={`${clock(at)}, ${say(at)}`} title={`${clock(at)}, ${say(at)}`} onClick={() => onHour(at)} className={cn("hover:bg-foreground/8", at === hour && "bg-foreground/8")} />)}
    </span>
  )
}
