"use client"

import * as React from "react"
import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"

import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { cn } from "@/lib/utils"

import { Box } from "./box"
import { contents, rhythms, sizes, type Rhythm } from "./data"

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })
const amount = new Intl.NumberFormat("en-US")
const largest = Math.max(...sizes.map(({ width }) => width))

/** Plans as one box in three sizes. They stand on one line, so the difference can be seen. */
export function PricingSizes() {
  const [id, setId] = React.useState("medium")
  const [often, setOften] = React.useState<Rhythm>("week")
  const at = sizes.findIndex((size) => size.id === id)
  const size = sizes[at]
  const rhythm = rhythms.find((item) => item.id === often)!
  const priceOf = (price: number) => Math.round(price * (1 - rhythm.less) * 100) / 100
  const each = priceOf(size.price)
  const inside = contents.filter(({ amounts }) => amounts[at] > 0)

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl">How big is your table?</h2>
        <p className="mt-4 text-pretty text-muted-foreground">Vegetables and fruit from five farms around Lowfield, picked the day before. The box is the only thing you choose.</p>
      </div>

      <RadioGroup aria-label="Size of the box" value={id} onValueChange={(value) => setId(String(value))} className="mt-10 grid grid-cols-3">
        {sizes.map((item) => (
          <Radio.Root key={item.id} value={item.id} className="group isolate flex min-w-0 cursor-pointer flex-col text-left outline-none focus-visible:ring-3 focus-visible:ring-ring">
            <span className="flex flex-1 items-end justify-center border-b border-foreground/50 px-1.5 pt-4 sm:px-6">
              <Box size={item} largest={largest} active={item.id === id} />
            </span>
            <span className={cn("block border-t-2 px-1.5 pt-3 pb-4 transition-colors sm:px-6", item.id === id ? "border-brand" : "border-transparent text-muted-foreground group-hover:text-foreground")}>
              <span className="flex flex-wrap items-baseline justify-between gap-x-3">
                <span className="font-heading text-lg font-semibold tracking-tight sm:text-2xl">{item.name}</span>
                <span className="text-sm tabular-nums sm:text-lg">{dollars.format(priceOf(item.price))}</span>
              </span>
              <span className="hidden text-sm text-muted-foreground sm:block">{item.feeds}, {item.kilos} kg</span>
            </span>
          </Radio.Root>
        ))}
      </RadioGroup>

      <div className="mt-8 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div>
          <h3 className="flex items-baseline justify-between gap-4 font-medium">
            In the {size.name.toLowerCase()} box this week
            <span className="text-sm font-normal text-muted-foreground tabular-nums">about {size.kilos} kg</span>
          </h3>
          <ul className="mt-3 grid gap-x-10 border-t sm:grid-cols-2">
            {contents.map((item) => {
              const now = item.amounts[at]
              return (
                <li key={item.name} className={cn("flex items-baseline justify-between gap-4 border-b py-2.5 text-sm transition-colors", !now && "text-muted-foreground/70")}>
                  <span className={cn(!now && "line-through")}>{item.name}</span>
                  <span className="tabular-nums">{now ? <>{amount.format(now)} {item.unit[now === 1 ? 0 : 1]}</> : <>not in this size</>}</span>
                </li>
              )
            })}
          </ul>
          <p className="mt-3 text-sm text-muted-foreground tabular-nums">{inside.length} of 8 kinds. Do not like leeks? Swap any of them before Tuesday.</p>
        </div>

        <div>
          <SegmentedControl fullWidth size="lg" aria-label="How often it comes" value={often} onValueChange={(value) => setOften(value as Rhythm)}>
            {rhythms.map((item) => <SegmentedControlItem key={item.id} value={item.id} className="px-1">{item.name}</SegmentedControlItem>)}
          </SegmentedControl>
          <div className="mt-6 flex items-end gap-3">
            <NumberTicker value={each} format={{ style: "currency", currency: "USD" }} className="font-heading text-6xl leading-none font-semibold tracking-tight" />
            <p className="pb-1 text-sm leading-5 text-muted-foreground">a box<span className="block">delivery included</span></p>
          </div>
          <dl aria-live="polite" className="mt-5 grid gap-1.5 border-t pt-4 text-sm">
            <div className="flex justify-between gap-4"><dt className="text-muted-foreground">{rhythm.note}</dt><dd className="tabular-nums">{rhythm.less ? <>−{dollars.format(size.price - each)}</> : dollars.format(0)}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted-foreground">In an ordinary month</dt><dd className="tabular-nums">{dollars.format(Math.round(each * rhythm.perMonth * 100) / 100)}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted-foreground">One kilo</dt><dd className="tabular-nums">{dollars.format(each / size.kilos)}</dd></div>
          </dl>
          <Button size="lg" className="mt-5 h-11 w-full" nativeButton={false} render={<a href="#order" />}>Order the {size.name.toLowerCase()} box</Button>
        </div>
      </div>
    </section>
  )
}
