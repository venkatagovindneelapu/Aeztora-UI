"use client"

import * as React from "react"

import { limits, type PlanId } from "./data"
import { NextStep } from "./next-step"
import { Tracks } from "./tracks"

export function SettingsLimits() {
  const [plan, setPlan] = React.useState<PlanId>("small")
  const [done, setDone] = React.useState<string[]>(["people"])
  const [moving, setMoving] = React.useState<PlanId | null>(null)

  // The ticked work only counts while you look at a smaller plan.
  const used = Object.fromEntries(
    limits.map((limit) => [
      limit.id,
      plan === "small" && done.includes(limit.id) ? limit.used - (limit.cut?.by ?? 0) : limit.used,
    ])
  )

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="mb-10 max-w-2xl">
        <h1 className="font-heading text-3xl font-semibold tracking-tight">Plan and limits</h1>
        <p className="mt-2 text-muted-foreground">
          How much of Fieldbook you use, and where each plan ends.
        </p>
      </header>
      <Tracks plan={plan} onPlan={setPlan} used={used} />
      <div className="mt-14">
        <NextStep
          plan={plan}
          used={used}
          done={done}
          onDone={(id, checked) => {
            setDone(checked ? [...done, id] : done.filter((item) => item !== id))
            setMoving(null)
          }}
          moving={moving}
          onMove={setMoving}
        />
      </div>
    </div>
  )
}
