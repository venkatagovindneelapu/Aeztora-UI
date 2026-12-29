"use client"

import * as React from "react"
import { motion, useInView } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { NumberTicker } from "@/components/ui/number-ticker"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

import { lines, periods, type Line } from "./data"

const format = { maximumFractionDigits: 1 }
const figure = "text-[2.6rem] leading-none font-semibold tracking-[-0.045em] sm:text-6xl lg:text-8xl"

function LedgerRow({ line, days }: { line: Line; days: number }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { once: true, amount: 0.7 })
  const calm = useReducedMotion()
  const struck = seen || calm

  return (
    <div
      ref={ref}
      role="row"
      className="group grid grid-cols-2 items-end gap-x-6 gap-y-5 border-t py-6 transition-colors duration-200 hover:border-foreground sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:py-8 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)_minmax(0,1fr)]"
    >
      <div role="rowheader" className="col-span-2 lg:col-span-1 lg:self-start">
        <p className="font-medium text-balance">{line.label}</p>
        <p className="mt-1 text-sm text-pretty text-muted-foreground">{line.note}</p>
      </div>
      <div role="cell" className="lg:text-right">
        <span className={`relative inline-block text-muted-foreground ${figure}`}>
          <NumberTicker value={line.before * days} format={format} />
          <motion.span
            aria-hidden
            initial={false}
            animate={{ scaleX: struck ? 1 : 0, rotate: -3 }}
            transition={{ duration: calm ? 0 : 0.45, delay: calm ? 0 : 0.25, ease: [0.65, 0, 0.35, 1] }}
            className="absolute top-[52%] -right-2 -left-2 h-[3px] origin-left bg-destructive sm:h-1"
          />
        </span>
      </div>
      <div role="cell" className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1 lg:pl-10">
        <span className={figure}>
          <NumberTicker value={line.after * days} format={format} />
        </span>
        <span className="pb-1 text-sm text-muted-foreground tabular-nums">
          <NumberTicker value={(line.before - line.after) * days} format={format} /> fewer
        </span>
      </div>
    </div>
  )
}

export function ComparisonLedger() {
  const [id, setId] = React.useState("week")
  const period = periods.find((item) => item.id === id) ?? periods[0]

  return (
    <section
      aria-labelledby="comparison-ledger-title"
      className="w-full bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <h2
            id="comparison-ledger-title"
            className="max-w-2xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
          >
            Three garages counted everything twice
          </h2>
          <SegmentedControl aria-label="Count by" value={id} onValueChange={(value) => setId(`${value}`)}>
            {periods.map((item) => (
              <SegmentedControlItem key={item.id} value={item.id}>
                {item.name}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </div>

        <div role="table" aria-label="Before and after Rampside" className="mt-12 border-b sm:mt-16">
          <div
            role="row"
            className="grid grid-cols-2 gap-x-6 pb-3 text-sm lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)_minmax(0,1fr)]"
          >
            <span role="columnheader" className="text-muted-foreground max-lg:sr-only">
              What was counted
            </span>
            <span role="columnheader" className="text-muted-foreground lg:text-right">
              March, on paper
            </span>
            <span role="columnheader" className="font-medium lg:pl-10">
              June, with Rampside
            </span>
          </div>
          {lines.map((line) => (
            <LedgerRow key={line.id} line={line} days={period.days} />
          ))}
        </div>

        <div className="mt-6 grid gap-x-12 gap-y-3 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]">
          <p className="text-sm text-pretty text-muted-foreground">
            Counted by hand at Hollin, Marsh Lane and Tye, twenty working days each time.
          </p>
          <p aria-live="polite" className="text-xl font-medium tracking-tight text-balance sm:text-2xl">
            {period.sum}
          </p>
        </div>
      </div>
    </section>
  )
}
