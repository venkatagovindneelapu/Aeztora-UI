"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

import { euro, parts } from "./data"
import { PriceColumns } from "./price-columns"

export function ComparisonPriceStack() {
  const [picked, setPicked] = React.useState("farmer")
  const [scale, setScale] = React.useState("price")
  const part = parts.find((item) => item.id === picked) ?? parts[0]

  return (
    <section
      aria-labelledby="comparison-price-stack-title"
      className="w-full bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div className="flex flex-col">
          <h2
            id="comparison-price-stack-title"
            className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
          >
            Our coffee costs more. Here is who gets it.
          </h2>
          <p aria-live="polite" className="mt-6 max-w-md text-pretty text-muted-foreground lg:min-h-[4lh]">
            {part.why}
          </p>

          <div className="mt-8 lg:mt-auto lg:pt-8">
            <div aria-hidden className="grid grid-cols-[minmax(0,1fr)_4.5rem_4.5rem] pb-2 text-right text-xs text-muted-foreground">
              <span />
              <span>Ours</span>
              <span>Theirs</span>
            </div>
            <ul className="border-b">
              {[...parts].reverse().map((item) => {
                const on = item.id === picked
                return (
                  <li key={item.id} className="border-t">
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setPicked(item.id)}
                      onPointerEnter={() => setPicked(item.id)}
                      className={cn(
                        "grid w-full grid-cols-[auto_minmax(0,1fr)_4.5rem_4.5rem] items-center gap-0 py-2.5 text-left text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                        on ? "text-foreground" : "text-muted-foreground"
                      )}
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "mr-3 h-4 w-1 origin-bottom bg-brand transition-transform duration-200 motion-reduce:transition-none",
                          !on && "scale-y-0"
                        )}
                      />
                      <span className="font-medium">{item.name}</span>
                      <span className="text-right tabular-nums">
                        <span className="sr-only">Ours </span>
                        {euro(item.ours)}
                      </span>
                      <span className="text-right tabular-nums">
                        <span className="sr-only">Theirs </span>
                        {euro(item.theirs)}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <div>
          <SegmentedControl
            aria-label="Height of the columns"
            value={scale}
            onValueChange={(value) => setScale(`${value}`)}
            className="mb-6"
          >
            <SegmentedControlItem value="price">In euros</SegmentedControlItem>
            <SegmentedControlItem value="share">Share of each price</SegmentedControlItem>
          </SegmentedControl>
          <PriceColumns picked={picked} share={scale === "share"} onPick={setPicked} />
        </div>
      </div>
    </section>
  )
}
