"use client"

import * as React from "react"

import { NumberTicker } from "@/components/ui/number-ticker"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { cn } from "@/lib/utils"

import { clock, forecast, goals, kinds, plan, type GoalId, type Kind, type Run } from "./data"
import { PlanFigure } from "./plan-figure"
import { RunDetail } from "./run-detail"

export function DashboardMarathon() {
  const [runs, setRuns] = React.useState(plan)
  const [picked, setPicked] = React.useState("9-6")
  const [goal, setGoal] = React.useState<GoalId>("3:45")
  const run = runs.find((item) => item.id === picked) ?? runs[0]
  const { today, race } = forecast(runs)
  const gap = Math.round((race - goals[goal]) / 60)
  const ran = runs.reduce((sum, item) => sum + (item.done ?? 0), 0)

  function setState(state: Run["state"]) {
    setRuns(runs.map((item) => (item.id === run.id ? { ...item, state, done: state === "done" ? item.plan : null } : item)))
  }

  return (
    <section aria-labelledby="marathon-title" className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5 pb-8">
        <div>
          <h1 id="marathon-title" className="text-sm text-muted-foreground">Harbour Marathon, in 38 days</h1>
          <p className="mt-2 font-heading text-6xl leading-none font-semibold tracking-tighter sm:text-8xl">{clock(race)}</p>
          <p className="mt-3 max-w-md text-pretty" aria-live="polite">
            {gap <= 0 ? <span className="text-success">{gap === 0 ? "Right on your goal." : `${-gap} minutes faster than your goal.`}</span> : <span className="text-warning">{gap} minutes slower than your goal.</span>}{" "}
            <span className="text-muted-foreground">That is where the plan ends if you run all of it. Today it would be {clock(today)}.</span>
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:items-end">
          <div>
            <span id="marathon-goal" className="mb-1.5 block text-sm text-muted-foreground sm:text-right">My goal</span>
            <SegmentedControl aria-labelledby="marathon-goal" value={goal} onValueChange={(next) => setGoal(next as GoalId)}>
              {(Object.keys(goals) as GoalId[]).map((id) => <SegmentedControlItem key={id} value={id}>{id}</SegmentedControlItem>)}
            </SegmentedControl>
          </div>
          <p className="text-sm text-muted-foreground"><NumberTicker className="font-medium text-foreground" value={Math.round(ran)} /> km so far</p>
        </div>
      </header>

      <PlanFigure runs={runs} picked={run.id} goal={goal} onPick={setPicked} />

      <ul aria-label="Colours" className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground">
        {(Object.keys(kinds) as Kind[]).map((kind) => (
          <li key={kind} className="flex items-center gap-1.5"><i aria-hidden className={cn("size-2.5 rounded-full", kinds[kind].bg)} />{kinds[kind].name}</li>
        ))}
        <li className="flex items-center gap-1.5"><i aria-hidden className="size-2.5 rounded-full border-[1.5px] border-foreground/50" />Planned</li>
        <li className="flex items-center gap-1.5"><i aria-hidden className="size-2.5 rounded-full border-[1.5px] border-dashed border-foreground/50" />Missed</li>
        <li className="ml-auto max-sm:ml-0">A larger circle is a longer run</li>
      </ul>

      <div className="mt-8 min-h-52 border-t pt-6">
        <RunDetail run={run} goal={goal} onState={setState} />
      </div>
    </section>
  )
}
