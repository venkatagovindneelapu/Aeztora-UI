"use client"

import * as React from "react"

import { NumberTicker } from "@/components/ui/number-ticker"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { cn } from "@/lib/utils"

import { bottoms, inThings, tops } from "./data"

const all = tops.reduce((sum, item) => sum + item.amount, 0)
const figure = "-ml-[0.05em] text-[clamp(3.4rem,8.3vw,7.75rem)] leading-none font-semibold tracking-[-0.05em]"

export function StatsBigFraction() {
  const [topId, setTop] = React.useState<string>("roads")
  const [bottomId, setBottom] = React.useState<string>("person")
  const top = tops.find((item) => item.id === topId) ?? tops[0]
  const bottom = bottoms.find((item) => item.id === bottomId) ?? bottoms[0]
  const answer = Math.round(top.amount / bottom.count)

  return (
    <section
      aria-labelledby="stats-big-fraction-title"
      className="w-full overflow-hidden bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <h2 id="stats-big-fraction-title" className="max-w-2xl font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          The town budget, with you under the line
        </h2>

        <div className="mt-12 grid items-center gap-y-12 lg:mt-16 lg:grid-cols-[minmax(0,1.35fr)_auto_minmax(0,1fr)]">
          <div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <SegmentedControl aria-label="What the money is for" value={topId} onValueChange={(value) => setTop(String(value))}>
                {tops.map((item) => (
                  <SegmentedControlItem key={item.id} value={item.id}>
                    {item.name}
                  </SegmentedControlItem>
                ))}
              </SegmentedControl>
              <p className="text-sm text-muted-foreground">{top.text}</p>
            </div>
            <NumberTicker
              value={top.amount}
              format={{ style: "currency", currency: "EUR", maximumFractionDigits: 0 }}
              className={`mt-5 ${figure}`}
            />
            <div aria-hidden className="my-5 h-1.5 bg-foreground sm:my-6 sm:h-2.5" />
            <NumberTicker value={bottom.count} className={figure} />
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <SegmentedControl aria-label="Share it between" value={bottomId} onValueChange={(value) => setBottom(String(value))}>
                {bottoms.map((item) => (
                  <SegmentedControlItem key={item.id} value={item.id}>
                    {item.name}
                  </SegmentedControlItem>
                ))}
              </SegmentedControl>
              <p className="text-sm text-muted-foreground">{bottom.text}</p>
            </div>
          </div>

          <div aria-hidden className="grid w-14 gap-2 lg:mx-12 lg:w-16 lg:gap-3">
            <span className="h-1.5 bg-foreground sm:h-2.5" />
            <span className="h-1.5 bg-foreground sm:h-2.5" />
          </div>

          {/* The bar of the fraction and the middle of the answer stand on one line, so the words hang below it. */}
          <div className="relative">
            <NumberTicker
              value={answer}
              format={{ style: "currency", currency: "EUR", maximumFractionDigits: 0 }}
              className="-ml-[0.05em] text-[clamp(6rem,26vw,9rem)] leading-none font-semibold tracking-[-0.06em] text-brand lg:text-[clamp(6.5rem,11vw,9.5rem)]"
            />
            <div role="status" className="mt-3 lg:absolute lg:top-full lg:mt-2">
              <p className="text-lg font-medium text-balance">{bottom.each}</p>
              <p className="mt-1 text-muted-foreground">
                <span>About the price of</span> <span>{inThings(answer)}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 lg:mt-24">
          <p className="flex items-baseline justify-between gap-6 text-sm">
            <span className="text-muted-foreground">All four together, for the same share</span>
            <NumberTicker value={Math.round(all / bottom.count)} format={{ style: "currency", currency: "EUR", maximumFractionDigits: 0 }} className="text-lg font-semibold" />
          </p>
          <ul className="mt-3 flex gap-1">
            {tops.map((item) => {
              const on = item.id === top.id
              return (
                <li key={item.id} style={{ flex: `${item.amount} 0 0` }} className={cn("min-w-0 transition-colors", !on && "text-muted-foreground")}>
                  <span aria-hidden className={cn("block h-3 transition-colors duration-300", on ? "bg-brand" : "bg-foreground/20")} />
                  <span className="mt-2 block text-sm max-lg:hidden">{item.name}</span>
                  <span className={cn("block font-medium max-lg:hidden tabular-nums", on && "text-brand")}>€{Math.round(item.amount / bottom.count).toLocaleString("en-US")}</span>
                </li>
              )
            })}
          </ul>
          {/* On small screens the narrow parts have no room for words, so these stand in even columns. */}
          <dl className="mt-2 grid grid-cols-4 gap-x-3 lg:hidden">
            {tops.map((item) => (
              <div key={item.id}>
                <dt className="text-sm text-muted-foreground">{item.name}</dt>
                <dd className={cn("font-medium tabular-nums", item.id === top.id && "text-brand")}>€{Math.round(item.amount / bottom.count).toLocaleString("en-US")}</dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="mt-10 border-t pt-4 text-sm text-pretty text-muted-foreground">
          Averby town council, accounts of 2025. Shares are rounded to a whole euro.
        </p>
      </div>
    </section>
  )
}
