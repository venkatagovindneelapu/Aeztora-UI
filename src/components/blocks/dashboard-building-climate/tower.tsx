"use client"

import { AlertTriangleIcon } from "lucide-react"

import { cn } from "@/lib/utils"

import { clock, count, degrees, floors, outside, read, sunHeight, tint, trouble, troubleWords } from "./data"

const row = "grid grid-cols-[minmax(0,1fr)_7.5rem] gap-x-4 sm:grid-cols-[minmax(0,1fr)_17rem] sm:gap-x-6"

/** The building from the south, one row per floor. The windows take the colour of the room behind them. */
export function Tower({ hour, sets, picked, onPick }: { hour: number; sets: Record<string, number>; picked: string; onPick: (id: string) => void }) {
  const height = sunHeight(hour)
  const day = height > 0
  const across = Math.min(1, Math.max(0, (hour - 6.5) / 11.5))

  return (
    <div>
      {/* The sky, with the sun where it stands at this hour */}
      <div className={cn(row, "relative")}>
        <div aria-hidden className="relative h-32">
          <span
            className={cn("absolute size-9 -translate-x-1/2 rounded-full transition-transform duration-300 motion-reduce:transition-none", day ? "bg-chart-2" : "border-[1.5px] border-foreground/40")}
            style={{ left: day ? `${8 + across * 84}%` : "78%", transform: `translateY(${day ? 92 - height * 86 : 14}px)` }}
          />
          <span className="absolute inset-x-[14%] bottom-0 flex h-6 items-end gap-2">
            <i className="h-6 w-16 border border-b-0 border-foreground/40 bg-card" />
            <i className="h-3 w-24 border border-b-0 border-foreground/40 bg-card" />
            <i className="ml-auto h-10 w-px bg-foreground/40" />
          </span>
        </div>
        <p className="flex flex-col justify-end pb-1.5 text-xs text-muted-foreground">
          <span>Outside at {clock(hour)}</span>
          <span className="text-sm font-medium text-foreground tabular-nums">{degrees(outside(hour))}</span>
        </p>
      </div>

      <div className="relative">
        {floors.map((floor, f) => {
          const now = read(floor, sets[floor.id], hour)
          const bad = trouble(now)
          const active = floor.id === picked
          const ground = f === floors.length - 1
          const windows = 14
          const lit = Math.ceil((now.people / floor.seats) * windows)
          return (
            <button
              key={floor.id}
              type="button"
              aria-pressed={active}
              onClick={() => onPick(floor.id)}
              aria-label={`Floor ${floor.name}, ${floor.tenant}: ${degrees(now.warm)}, ${count(now.people)}${bad ? `, ${troubleWords[bad].toLowerCase()}` : ""}`}
              className={cn(row, "group relative w-full items-stretch text-left outline-none focus-visible:z-1 focus-visible:ring-3 focus-visible:ring-ring")}
            >
              <span aria-hidden className={cn("relative mx-[8%] block border-x-2 border-t-2 border-foreground/50 bg-card px-2 py-2 transition-colors", active && "border-foreground bg-muted", ground && "h-18")}>
                <span className="grid h-full min-h-7 grid-cols-14 gap-1 sm:gap-1.5">
                  {Array.from({ length: windows }, (_, i) => {
                    const door = ground && (i === 6 || i === 7)
                    // The lights go on where people are, from the middle outwards.
                    const on = !day && Math.abs(i - 6.5) * 2 < lit
                    return (
                      <i
                        key={i}
                        className={cn("relative transition-[background-color] duration-300 motion-reduce:transition-none", door ? "-mb-2 border-x border-t border-foreground/50 bg-background" : "", on && "outline-1 outline-foreground/70")}
                        style={door ? undefined : { background: tint(now.warm) }}
                      />
                    )
                  })}
                </span>
              </span>
              <span className={cn("grid content-center border-t text-sm sm:grid-cols-[1.5rem_3.5rem_minmax(0,1fr)] sm:items-center sm:gap-x-2", active && "border-foreground")}>
                <span className={cn("font-medium max-sm:hidden", !active && "text-muted-foreground")}>{floor.name}</span>
                <span className="font-heading text-lg leading-tight font-semibold tracking-tight tabular-nums">{degrees(now.warm)}</span>
                <span className="flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground group-hover:text-foreground">
                  {bad ? <><AlertTriangleIcon className="size-3.5 shrink-0 text-warning" /><span className="truncate text-foreground">{troubleWords[bad]}</span></> : <span className="truncate">{now.people === 0 ? "Empty" : now.people === 1 ? "One person" : `${now.people} people`}</span>}
                </span>
              </span>
            </button>
          )
        })}
        <div aria-hidden className={row}><span className="h-0.5 bg-foreground/60" /><span className="h-px bg-border" /></div>
      </div>
    </div>
  )
}
