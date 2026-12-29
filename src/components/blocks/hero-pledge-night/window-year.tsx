"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

import { dateOf, DAYS, type Gift, LEAD, monthMarks, WEEKS } from "./year"

const tones = ["bg-chart-2", "bg-chart-2/85", "bg-chart-2/70"]

/** A year as a front full of windows, one column per week. Arrow keys walk from night to night. */
export function WindowYear({
  gifts,
  chosen,
  mine,
  onChoose,
  onLook,
}: {
  gifts: Record<number, Gift>
  chosen: number
  mine: number[]
  onChoose: (day: number) => void
  onLook: (day: number | null) => void
}) {
  const box = React.useRef<HTMLDivElement>(null)

  // On a phone the year is wider than the page. The chosen night starts in the middle.
  React.useEffect(() => {
    const strip = box.current
    const cell = strip?.querySelector<HTMLElement>("[aria-pressed=true]")
    if (strip && cell) strip.scrollLeft = cell.offsetLeft - strip.clientWidth / 2
  }, [])

  const walk = (event: React.KeyboardEvent, day: number) => {
    const by = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -7, ArrowRight: 7 }[event.key]
    if (!by) return
    event.preventDefault()
    const next = Math.min(DAYS - 1, Math.max(0, day + by))
    onChoose(next)
    box.current?.querySelector<HTMLElement>(`[data-day="${next}"]`)?.focus()
  }

  return (
    <div ref={box} className="relative -mx-4 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:mx-0 lg:overflow-visible lg:px-0">
      <div className="min-w-[106rem] sm:min-w-[88rem] lg:min-w-0">
        <div
          role="group"
          aria-label="Nights of 2027"
          className="grid grid-flow-col grid-rows-7 gap-1 lg:gap-[0.28vw]"
          style={{ gridTemplateColumns: `repeat(${WEEKS}, minmax(0, 1fr))` }}
          onPointerLeave={() => onLook(null)}
        >
          {Array.from({ length: LEAD }, (_, index) => (
            <span key={`lead-${index}`} aria-hidden />
          ))}
          {Array.from({ length: DAYS }, (_, day) => {
            const lit = !!gifts[day]
            return (
              <button
                key={day}
                type="button"
                data-day={day}
                tabIndex={day === chosen ? 0 : -1}
                aria-pressed={day === chosen}
                aria-label={`${dateOf(day)}, ${lit ? "lit" : "still dark"}`}
                onClick={() => onChoose(day)}
                onKeyDown={(event) => walk(event, day)}
                onPointerEnter={(event) => event.pointerType === "mouse" && onLook(day)}
                className={cn(
                  "relative aspect-4/5 bg-muted outline-none hover:z-1 hover:ring-2 hover:ring-foreground focus-visible:z-1 focus-visible:ring-3 focus-visible:ring-ring",
                  day === chosen ? "z-1 ring-3 ring-foreground" : "ring-1 ring-foreground/10 ring-inset"
                )}
              >
                {lit && (
                  <span
                    className={cn(
                      "absolute inset-0 animate-in fade-in-0 fill-mode-both duration-500 motion-reduce:animate-none",
                      mine.includes(day) ? "bg-brand zoom-in-50" : tones[(day * 13) % 3]
                    )}
                    style={{ animationDelay: mine.includes(day) ? "0ms" : `${200 + Math.floor((day + LEAD) / 7) * 14 + ((day * 37) % 11) * 40}ms` }}
                  />
                )}
                {/* The bars of the window. */}
                <span aria-hidden className="absolute inset-y-0 left-1/2 w-px bg-background/45" />
                <span aria-hidden className="absolute inset-x-0 top-2/5 h-px bg-background/45" />
              </button>
            )
          })}
        </div>
        <div aria-hidden className="relative mt-2 h-5 text-xs text-muted-foreground">
          {monthMarks.map((mark) => (
            <span key={mark.name} className="absolute" style={{ left: `${(mark.week / WEEKS) * 100}%` }}>
              {mark.short}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
