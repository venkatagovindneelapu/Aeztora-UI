"use client"

import { cn } from "@/lib/utils"

import { rows } from "./data"

/** The keys go down with the letters. They are a picture of the machine: the long bar below them is the real button. */
export function Keyboard({ pressed, onType }: { pressed: string; onType: () => void }) {
  const key = pressed.toUpperCase()
  return (
    <div aria-hidden onPointerDown={onType} className="flex cursor-pointer flex-col items-center gap-1.5 select-none sm:gap-2">
      {rows.map((row, at) => (
        <div key={row} style={{ marginLeft: `${at * 1.6}%` }} className="flex gap-1 sm:gap-2">
          {[...row].map((letter) => (
            <span
              key={letter}
              className={cn(
                "grid size-6.5 place-items-center rounded-lg border bg-card font-mono text-xs shadow-control transition-[translate,background-color,color] duration-75 motion-reduce:transition-none sm:size-11 sm:text-sm",
                letter === key ? "translate-y-0.5 border-brand bg-brand text-brand-foreground shadow-none" : "hover:bg-accent"
              )}
            >
              {letter}
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}
