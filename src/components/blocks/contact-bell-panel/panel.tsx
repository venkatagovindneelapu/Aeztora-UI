"use client"

import { cn } from "@/lib/utils"

import { bells, type Bell } from "./data"

function Screw({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("absolute grid size-3 place-items-center rounded-full bg-foreground/15 ring-1 ring-foreground/20", className)}>
      <span className="h-px w-2 rotate-45 bg-foreground/60" />
    </span>
  )
}

/** The plate by the door: a speaker, a name for every floor and a bell next to it. */
export function DoorPanel({ rung, ringing, onRing }: { rung: Bell; ringing: boolean; onRing: (bell: Bell) => void }) {
  return (
    <div className="relative bg-card px-5 py-9 text-card-foreground shadow-floating ring-1 ring-foreground/15 sm:px-9 sm:py-11">
      <Screw className="top-3 left-3" />
      <Screw className="top-3 right-3 rotate-90" />
      <Screw className="bottom-3 left-3 rotate-45" />
      <Screw className="right-3 bottom-3 rotate-12" />
      <div className="flex items-center justify-between gap-6 pb-7">
        <p className="font-heading text-6xl leading-none font-semibold tracking-tighter tabular-nums sm:text-7xl">27</p>
        <span aria-hidden className="grid grid-cols-12 gap-1.5">
          {Array.from({ length: 60 }, (_, dot) => (
            <span key={dot} className={cn("size-1.5 rounded-full transition-colors duration-300", ringing ? "bg-brand" : "bg-foreground/30")} style={{ transitionDelay: ringing ? `${(dot % 12) * 30}ms` : undefined }} />
          ))}
        </span>
      </div>
      <ul className="grid gap-2">
        {bells.map((bell) => {
          const on = bell.id === rung.id
          return (
            <li key={bell.id}>
              <button
                type="button"
                aria-pressed={on}
                aria-label={`Ring ${bell.plate}, floor ${bell.floor}`}
                onClick={() => onRing(bell)}
                className="group flex w-full items-stretch gap-2 text-left outline-none"
              >
                <span className="flex min-w-0 flex-1 items-center gap-4 border bg-background px-4 py-3 shadow-control transition-colors group-hover:bg-muted group-focus-visible:border-ring group-focus-visible:ring-3 group-focus-visible:ring-ring/50">
                  <span className="w-4 text-sm text-muted-foreground tabular-nums">{bell.floor}</span>
                  <span className="truncate text-base font-medium sm:text-lg">{bell.plate}</span>
                  <span className="ml-auto text-xs whitespace-nowrap text-muted-foreground max-sm:hidden">{bell.home ? "In" : "Out"}</span>
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "grid w-14 shrink-0 place-items-center border shadow-raised transition-[background-color,translate,box-shadow] duration-150 group-active:translate-y-0.5 group-active:shadow-none",
                    on ? "border-transparent bg-brand" : "bg-muted group-hover:bg-foreground/15"
                  )}
                >
                  <span className={cn("size-3 rounded-full ring-1 ring-foreground/20", on ? "bg-brand-foreground" : bell.home ? "bg-success" : "bg-foreground/20")} />
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      <p className="mt-6 text-xs text-muted-foreground">A green lamp means somebody is in.</p>
    </div>
  )
}
