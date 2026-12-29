"use client"

import * as React from "react"
import { HandIcon } from "lucide-react"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"
import { clock, dishes, type Task } from "./data"

const BEFORE = 150

/** Three dishes that have to end together. Drag the clock to see what your hands do at that minute. */
export function CookingPlan({ tasks, dinner }: { tasks: Task[]; dinner: number }) {
  const [now, setNow] = React.useState(62)
  const left = (minutes: number) => `${((BEFORE - minutes) / BEFORE) * 100}%`
  const running = tasks.filter((task) => now <= task.start && now > task.start - task.length)
  const hands = running.filter((task) => task.hands)

  return (
    <article className="rounded-xl border bg-card p-5 shadow-raised sm:p-7">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <p className="font-heading text-5xl leading-none font-semibold tracking-tight tabular-nums sm:text-6xl">{clock(dinner - now)}</p>
        <p aria-live="polite" className="flex max-w-md items-start gap-2 text-sm text-pretty sm:text-right">
          {hands.length > 0 && <HandIcon aria-hidden className="mt-0.5 size-4 shrink-0" />}
          <span>{hands.length ? <><span className="font-medium">{hands.map((task) => task.name).join(", ")}.</span>{" "}</> : <span className="font-medium">Hands free. </span>}<span className="text-muted-foreground">{running.filter((task) => !task.hands).map((task) => task.name).join(", ") || "Nothing on the stove"}{running.some((task) => !task.hands) && " by itself"}.</span></span>
        </p>
      </div>
      <div className="relative mt-6">
        <div className="grid gap-1.5">
          {dishes.map((dish, row) => (
            <div key={dish} className="relative h-12 bg-foreground/5">
              <span className="absolute top-1/2 left-2 -translate-y-1/2 text-xs text-muted-foreground max-sm:left-1">{dish}</span>
              {tasks.filter((task) => task.row === row).map((task) => {
                const live = running.includes(task)
                return (
                  <span key={task.name} title={task.name} className={cn("absolute inset-y-0 flex items-center overflow-hidden px-2 text-xs font-medium whitespace-nowrap transition-[left,width] duration-500 ease-out motion-reduce:transition-none", task.hands ? task.tone : "border-y-2 border-foreground/15 bg-foreground/10 text-foreground", live && "outline-2 -outline-offset-2 outline-foreground")} style={{ left: left(task.start), width: `calc(${(task.length / BEFORE) * 100}% - 2px)` }}>
                    <span className={cn("truncate", task.length < 18 ? "max-lg:hidden" : task.length < 30 && "max-sm:hidden")}>{task.length < 12 ? "Slice" : task.length < 18 && task.hands ? task.name.split(" ")[0] : task.name}</span>
                  </span>
                )
              })}
            </div>
          ))}
        </div>
        <span aria-hidden className="pointer-events-none absolute -inset-y-2 w-0.5 bg-foreground" style={{ left: left(now) }} />
      </div>
      <Slider className="mt-5" aria-label="Time of the evening" min={0} max={BEFORE} value={BEFORE - now} formatValue={(value) => clock(dinner - BEFORE + value)} onValueChange={(next) => setNow(BEFORE - (Array.isArray(next) ? next[0] : next))} />
      <p className="mt-2 flex justify-between font-mono text-xs text-muted-foreground tabular-nums"><span>{clock(dinner - BEFORE)}</span><span>{clock(dinner)} dinner</span></p>
    </article>
  )
}
