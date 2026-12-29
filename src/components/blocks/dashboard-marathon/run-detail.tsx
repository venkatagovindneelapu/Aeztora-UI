"use client"

import { motion } from "motion/react"

import { Button } from "@/components/ui/button"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { kinds, pace, splits, target, weekdays, type GoalId, type Run } from "./data"

export function RunDetail({ run, goal, onState }: { run: Run; goal: GoalId; onState: (state: Run["state"]) => void }) {
  const still = useReducedMotion()
  const km = splits(run)
  const aim = target(run.kind, goal)
  const mean = km.reduce((sum, value) => sum + value, 0) / km.length
  const [fast, slow] = [Math.min(...km, aim) - 12, Math.max(...km, aim) + 8]
  const tall = (value: number) => ((slow - value) / (slow - fast)) * 100
  const ran = run.state === "done"

  return (
    <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[17rem_minmax(0,1fr)]">
      <div aria-live="polite">
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <i aria-hidden className={cn("size-2.5 rounded-full", ran ? kinds[run.kind].bg : "border-[1.5px] border-foreground/50")} />
          Week {run.week + 1}, {weekdays[run.day]}
        </p>
        <h2 className="mt-1 font-heading text-2xl font-semibold tracking-tight">{run.name}</h2>
        <p className="mt-2 text-sm text-muted-foreground tabular-nums">
          {ran ? `${run.done} km, ${pace(mean)} a km` : `${run.plan} km planned, ${pace(aim)} a km`}
        </p>
        {run.state === "today" ? (
          <div className="mt-4 flex gap-2">
            <Button size="lg" onClick={() => onState("done")}>I did it</Button>
            <Button size="lg" variant="outline" onClick={() => onState("missed")}>Skip it</Button>
          </div>
        ) : null}
        {run.state === "missed" ? <p className="mt-3 text-sm">You missed this one. That is fine once in a while.</p> : null}
      </div>

      {ran ? (
        <figure>
          <figcaption className="flex justify-between gap-4 text-xs text-muted-foreground">
            <span>Every kilometre. Taller is faster.</span>
            <span className="tabular-nums">Best {pace(Math.min(...km))}</span>
          </figcaption>
          <div className="relative mt-3 flex h-32 gap-0.5 border-b" role="img" aria-label={`Pace per kilometre: ${km.map(pace).join(", ")}`}>
            {km.map((value, i) => (
              <span key={`${run.id}-${i}`} title={`Km ${i + 1}: ${pace(value)}`} className="group flex h-full max-w-8 flex-1 items-end hover:bg-muted">
                <motion.span
                  className={cn("block w-full origin-bottom", value <= aim ? kinds[run.kind].bg : "bg-foreground/25")}
                  style={{ height: `${tall(value)}%` }}
                  initial={still ? false : { scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.35, delay: still ? 0 : i * 0.012, ease: [0.22, 1, 0.36, 1] }}
                />
              </span>
            ))}
            <span aria-hidden className="absolute inset-x-0 border-t border-dashed border-foreground/60 transition-[bottom] duration-300 motion-reduce:transition-none" style={{ bottom: `${tall(aim)}%` }}>
              <span className="absolute right-0 bottom-0.5 bg-background px-1 text-xs tabular-nums">{pace(aim)} for {goal}</span>
            </span>
          </div>
          <p className="mt-1.5 flex justify-between text-xs text-muted-foreground tabular-nums"><span>1 km</span>{km.length <= 14 ? null : <span>{km.length} km</span>}</p>
        </figure>
      ) : (
        <p className="max-w-md self-center text-sm text-pretty text-muted-foreground">
          {run.kind === "long" ? "Go slow enough to talk. Take water and something to eat every seven kilometres." : run.kind === "fast" ? "Warm up for two kilometres first, and leave a day between two fast runs." : "This one is for your legs, not for the clock."}
        </p>
      )}
    </div>
  )
}
