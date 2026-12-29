"use client"

import * as React from "react"

import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Slider } from "@/components/ui/slider"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { habits, limits, plans } from "./data"
import { PlanColumn } from "./plan-column"

export function PricingFit() {
  const [use, setUse] = React.useState(habits[1].use)
  const [paid, setPaid] = React.useState("monthly")
  const calm = useReducedMotion()

  const month = Object.fromEntries(limits.map((limit) => [limit.id, use[limit.id] * limit.perMonth])) as typeof use
  const fits = plans.find((plan) => limits.every((limit) => month[limit.id] <= plan.holds[limit.id])) ?? plans[plans.length - 1]
  const habit = habits.find((item) => limits.every((limit) => item.use[limit.id] === use[limit.id]))?.id ?? ""

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
        <div>
          <h2 className="font-heading text-4xl font-semibold tracking-tight sm:text-6xl">
            <span className="block">Say how you work.</span>
            <span className="block text-muted-foreground">Pay for that.</span>
          </h2>
          <p className="mt-4 max-w-xl text-pretty text-muted-foreground">Move the four sliders to an ordinary month. The bars show how full each plan gets, and the frame lands on the cheapest one that holds it all.</p>
        </div>
        <SegmentedControl size="lg" value={paid} onValueChange={(value) => setPaid(String(value))} aria-label="How you pay">
          <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
          <SegmentedControlItem value="yearly">Yearly, two months free</SegmentedControlItem>
        </SegmentedControl>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3 lg:grid-cols-[minmax(0,1.25fr)_repeat(3,minmax(0,1fr))] lg:grid-rows-[auto_repeat(4,auto)_auto] lg:gap-x-3 lg:gap-y-0">
        <div className="max-lg:mb-4 max-lg:flex max-lg:flex-col md:max-lg:col-span-3 lg:row-span-6 lg:grid lg:grid-rows-subgrid lg:pr-6">
          <div role="group" aria-label="Start from a habit" className="flex flex-wrap content-end gap-2 pb-5">
            {habits.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === habit}
                onClick={() => setUse(item.use)}
                className="h-9 rounded-lg border border-input px-3 text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:border-foreground aria-pressed:text-foreground"
              >
                {item.name}
              </button>
            ))}
          </div>
          {limits.map((limit) => (
            <div key={limit.id} className="flex flex-col justify-center gap-3 border-t py-4 lg:h-24">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-medium">{limit.name}</span>
                <span className="text-sm text-muted-foreground">
                  <span className="font-heading text-lg font-semibold text-foreground tabular-nums">{use[limit.id]}</span> {limit.unit}
                </span>
              </div>
              <Slider
                aria-label={`${limit.name} ${limit.unit}`}
                value={use[limit.id]}
                max={limit.max}
                step={limit.step}
                onValueChange={(value) => setUse((all) => ({ ...all, [limit.id]: Array.isArray(value) ? value[0] : value }))}
              />
            </div>
          ))}
          <p className="border-t pt-4 text-sm text-muted-foreground max-lg:hidden">Running out never stops you. Oriel switches to the quick model until the month ends.</p>
        </div>

        {plans.map((plan) => (
          <PlanColumn key={plan.id} plan={plan} month={month} price={paid === "yearly" ? plan.yearly : plan.monthly} fits={plan.id === fits.id} calm={calm} />
        ))}
      </div>

      <p aria-live="polite" className="mt-6 text-sm text-muted-foreground">
        For this month the plan <span className="font-medium text-foreground">{fits.name}</span> is enough.
      </p>
    </section>
  )
}
