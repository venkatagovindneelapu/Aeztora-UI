"use client"

import * as React from "react"

import { NumberTicker } from "@/components/ui/number-ticker"
import { cn } from "@/lib/utils"

import { Caption } from "./caption"
import { dishes, places } from "./data"

const rows = 4
const columns = dishes.length / rows
const states = { f: "free", b: "busy", y: "yours" }
const free = [...dishes].filter((dish) => dish === "f").length

export function Dishes() {
  const [at, setAt] = React.useState<number | null>(null)
  const shown = at ?? 10
  const state = dishes[shown] as keyof typeof states

  return (
    <div className="flex flex-1 flex-col p-5">
      <Caption title="Dishes free now" />
      <p className="flex items-baseline text-7xl leading-[1.2] font-semibold tracking-[-0.05em]">
        <NumberTicker value={free} from={0} duration={1} />
        <span className="ml-2 text-base font-normal tracking-normal text-muted-foreground">
          of {dishes.length}
        </span>
      </p>
      <div className="relative mt-auto rounded-sm has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
        <div aria-hidden className="grid grid-flow-col grid-rows-4 gap-[3px]" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
          {[...dishes].map((dish, i) => (
            <span
              key={i}
              className={cn(
                "aspect-square rounded-xs border transition-colors duration-150 motion-reduce:transition-none",
                dish === "f" && "border-foreground/30",
                dish === "b" && "border-foreground/80 bg-foreground/80",
                dish === "y" && "border-brand bg-brand",
                i === at && "border-foreground outline-1 outline-offset-1 outline-foreground"
              )}
            />
          ))}
        </div>
        <input
          type="range"
          min={0}
          max={dishes.length - 1}
          value={shown}
          aria-label="Dish"
          aria-valuetext={`${places[Math.floor(shown / rows)]}, dish ${(shown % rows) + 1}, ${states[state]}`}
          onChange={(event) => setAt(Number(event.target.value))}
          onPointerMove={(event) => {
            const box = event.currentTarget.getBoundingClientRect()
            const column = Math.min(columns - 1, Math.max(0, Math.floor(((event.clientX - box.left) / box.width) * columns)))
            const row = Math.min(rows - 1, Math.max(0, Math.floor(((event.clientY - box.top) / box.height) * rows)))
            setAt(column * rows + row)
          }}
          className="absolute inset-0 size-full cursor-crosshair opacity-0"
        />
      </div>
      <p className="mt-3 flex justify-between gap-3 text-sm">
        <span className="truncate">
          {places[Math.floor(shown / rows)]} {(shown % rows) + 1}
        </span>
        <span className="flex items-center gap-1.5 text-muted-foreground">
          {state === "y" ? <span aria-hidden className="size-1.5 rounded-full bg-brand" /> : null}
          {state === "y" ? "Yours" : state === "b" ? "Busy" : "Free"}
        </span>
      </p>
    </div>
  )
}
