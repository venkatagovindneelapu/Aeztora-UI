"use client"

import { cn } from "@/lib/utils"

import type { Bell } from "./data"

/** The panel at the front door: a plate and a round button per firm. */
export function BellPanel({ bells, ringing, picked, onRing }: { bells: Bell[]; ringing: boolean; picked: string; onRing: (id: string) => void }) {
  return (
    <div className="rounded-xl bg-muted p-3 shadow-raised ring-1 ring-foreground/15 sm:p-4">
      <div className="flex items-center justify-between px-1 pb-4">
        <Screw />
        <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">14 Weaver Yard</p>
        <Screw />
      </div>
      <div aria-hidden className="grid grid-cols-16 gap-1.5 rounded-lg border bg-card p-4">
        {Array.from({ length: 64 }, (_, hole) => (
          <span key={hole} className="mx-auto size-1.5 rounded-full bg-foreground/50" />
        ))}
      </div>
      <ul className="mt-3 grid gap-1.5">
        {bells.map((bell) => {
          const on = bell.id === picked
          return (
            <li key={bell.id}>
              <button
                type="button"
                aria-pressed={on}
                aria-label={`Ring ${bell.plate}, ${bell.trade}, floor ${bell.floor}`}
                onClick={() => onRing(bell.id)}
                className="group flex w-full items-center gap-3 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span className="flex h-11 min-w-0 flex-1 items-center justify-between gap-3 rounded-lg border bg-card px-3 text-left transition-colors group-hover:bg-background">
                  <span className={cn("truncate text-lg", bell.plateClass)}>{bell.plate}</span>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground">{bell.floor}</span>
                </span>
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-foreground/20 bg-card shadow-control transition-transform duration-150 group-active:scale-90 motion-reduce:transform-none">
                  <span
                    className={cn(
                      "size-6 rounded-full border transition-colors duration-200",
                      on ? "border-brand bg-brand" : "border-foreground/30 bg-foreground/10 group-hover:bg-foreground/25",
                      on && ringing && "motion-safe:animate-pulse"
                    )}
                  />
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      <div className="flex justify-between px-1 pt-4">
        <Screw />
        <Screw />
      </div>
    </div>
  )
}

function Screw() {
  return (
    <span aria-hidden className="grid size-3 rotate-45 place-items-center rounded-full border border-foreground/40">
      <span className="h-px w-2 bg-foreground/50" />
    </span>
  )
}
