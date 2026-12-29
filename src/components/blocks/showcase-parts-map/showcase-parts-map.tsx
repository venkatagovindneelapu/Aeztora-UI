"use client"

import * as React from "react"

import { samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"
import { NumberTicker } from "@/components/ui/number-ticker"
import { Slider } from "@/components/ui/slider"
import { parts } from "./data"
import { RingMap } from "./ring-map"

const all = parts.reduce((sum, part) => sum + part.grams, 0)

export function ShowcasePartsMap() {
  const [picked, setPicked] = React.useState("rye")
  const [limit, setLimit] = React.useState(50)
  const part = parts.find((item) => item.id === picked)!
  const near = parts.filter((item) => item.km <= limit).reduce((sum, item) => sum + item.grams, 0)

  return (
    <section className="w-full bg-background py-16 text-foreground sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:px-8">
        <div className="flex flex-col">
          <h2 className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl xl:text-6xl">Nothing in this loaf has been on a plane</h2>

          <div className="mt-8 grid grid-cols-[7rem_1fr] gap-5 border-t pt-5 sm:grid-cols-[10rem_1fr] lg:mt-10" aria-live="polite">
            <img key={part.id} src={samplePhoto(part.photo)} alt={part.alt} className="aspect-square w-full object-cover" />
            <div className="flex min-w-0 flex-col">
              <p className="font-heading text-5xl leading-none font-semibold tracking-tight tabular-nums sm:text-6xl">
                <NumberTicker value={part.km} />
                <span className="ml-1.5 text-xl font-medium text-muted-foreground">km</span>
              </p>
              <h3 className="mt-3 font-medium">{part.from}</h3>
              <p className="mt-1 text-sm text-pretty text-muted-foreground">{part.note}</p>
            </div>
          </div>

          <ul className="mt-6 border-t">
            {parts.map((item) => (
              <li key={item.id} className="border-b">
                <button
                  type="button"
                  aria-pressed={item.id === picked}
                  onClick={() => setPicked(item.id)}
                  className={cn(
                    "grid w-full grid-cols-[1fr_4rem_4rem] items-center gap-3 py-2 text-left text-sm transition-colors outline-none hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50",
                    item.id === picked ? "font-medium" : "text-muted-foreground"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <span className={cn("size-1.5 rounded-full transition-colors", item.id === picked ? "bg-brand" : "bg-foreground/20")} />
                    {item.name}
                  </span>
                  <span className="text-right tabular-nums">{item.grams ? `${item.grams} g` : "the heat"}</span>
                  <span className="text-right tabular-nums">{item.km} km</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-8 lg:pt-2">
          <RingMap picked={picked} limit={limit} onPick={setPicked} />
          <div className="mx-auto w-full max-w-160">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <p className="text-sm">
                Within <span className="font-medium tabular-nums">{limit} km</span> of the oven
              </p>
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground tabular-nums">{((near / all) * 100).toLocaleString("en-US", { maximumFractionDigits: 1 })}%</span> of the dough by weight
              </p>
            </div>
            <Slider aria-label="Distance from the oven" className="mt-3" min={5} max={100} value={limit} onValueChange={(value) => setLimit(Number(value))} formatValue={(value) => `${value} kilometres`} />
          </div>
        </div>
      </div>
    </section>
  )
}
