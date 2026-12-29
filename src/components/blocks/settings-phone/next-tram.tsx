"use client"

import { AccessibilityIcon, BellRingIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import { NumberTicker } from "@/components/ui/number-ticker"

import { minutes, stopOf, stops, type State } from "./data"

/** Every minute until the tram: the time you still have, then the walk. The taller mark is the warning. */
function Minutes({ total, go, warn }: { total: number; go: number; warn: number }) {
  const bell = warn > 0 ? Math.max(0, go - warn) : -1
  return (
    <div aria-hidden className="mt-[1.4em]">
      <div className="flex h-[2.4em] items-end gap-1">
        {Array.from({ length: total }, (_, minute) => (
          <span
            key={minute}
            className={cn(
              "h-[1.1em] flex-1 transition-[background-color,height] duration-300 motion-reduce:transition-none",
              minute >= go ? "bg-brand" : "bg-foreground/15",
              minute === bell && "h-full bg-foreground"
            )}
          />
        ))}
      </div>
      <div className="mt-[0.5em] flex text-[0.8em] text-muted-foreground">
        <span style={{ flexGrow: go, flexBasis: 0 }}>Now</span>
        <span style={{ flexGrow: total - go, flexBasis: 0 }} className="whitespace-nowrap">
          Walk
        </span>
      </div>
    </div>
  )
}

/** The card people see when they open the app. It answers every setting at once. */
export function NextTram({ state }: { state: State }) {
  const wanted = stopOf(state.stop)
  const stop = state.stairs && wanted.stairs ? (stops.find((item) => !item.stairs) ?? wanted) : wanted
  const walk = minutes({ ...state, stop: stop.id })
  const go = Math.max(0, stop.leaves - walk)
  return (
    <section aria-label="The next tram" className="border bg-card shadow-raised" style={{ fontSize: `${1 + state.text * 0.09}rem` }}>
      <div className={cn("p-5", state.bold && "font-semibold")}>
        <p className="flex items-center gap-[0.6em]">
          <span className="flex h-[1.9em] min-w-[1.9em] items-center justify-center bg-brand px-[0.4em] font-semibold text-brand-foreground tabular-nums">
            {stop.line}
          </span>
          <span className="min-w-0 truncate">{stop.to}</span>
        </p>
        <p className="mt-[1em] text-[0.9em] text-muted-foreground">Leave home in</p>
        <p className="font-heading text-[4.2em] leading-none font-semibold tracking-tight">
          <NumberTicker value={go} />
          <span className="text-[0.3em] font-normal tracking-normal text-muted-foreground"> min</span>
        </p>
        <Minutes total={stop.leaves} go={go} warn={state.warn} />
        <p className="mt-[1em] text-[0.9em] text-muted-foreground">
          {walk} min on foot to {stop.name}. The tram goes in {stop.leaves} min
          {state.crowds ? " and has seats" : ""}.
        </p>
      </div>
      <p className="flex min-h-[3.2em] items-center gap-[0.6em] border-t px-5 py-2 text-[0.85em] text-muted-foreground">
        {stop !== wanted ? <AccessibilityIcon aria-hidden className="size-[1.3em] shrink-0" /> : <BellRingIcon aria-hidden className="size-[1.3em] shrink-0" />}
        {stop !== wanted
          ? `${wanted.name} has stairs, so we send you here`
          : state.warn
            ? `We ${state.voice ? "say it" : "buzz"} ${state.warn} min before`
            : "No warning. You keep an eye on it"}
      </p>
    </section>
  )
}
