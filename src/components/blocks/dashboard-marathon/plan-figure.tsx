"use client"

import { motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { clock, forecast, goals, kinds, NOW, weekdays, WEEKS, type GoalId, type Run } from "./data"

const columns = "grid grid-cols-[1.75rem_repeat(16,minmax(0,1fr))] sm:grid-cols-[5.5rem_repeat(16,minmax(0,1fr))]"
const LINE = 120

/** One figure on sixteen columns: distance per week on top, every run in the middle, the finish time below. */
export function PlanFigure({ runs, picked, goal, onPick }: { runs: Run[]; picked: string; goal: GoalId; onPick: (id: string) => void }) {
  const still = useReducedMotion()
  const weeks = Array.from({ length: WEEKS }, (_, week) => {
    const own = runs.filter((run) => run.week === week)
    return { plan: own.reduce((sum, run) => sum + run.plan, 0), done: own.reduce((sum, run) => sum + (run.done ?? 0), 0) }
  })
  const most = Math.max(...weeks.map((week) => week.plan))
  const { known, race } = forecast(runs)
  const [slow, quick] = [15_600, 12_300]
  const y = (time: number) => ((slow - time) / (slow - quick)) * LINE
  const x = (week: number) => ((week + 0.5) / WEEKS) * 1000
  const chosen = runs.find((run) => run.id === picked)

  return (
    <div className="relative">
      <div aria-hidden className={cn(columns, "absolute inset-0")}>
        <span />
        {weeks.map((_, week) => <span key={week} className={cn(week === chosen?.week && "bg-muted/70")} />)}
      </div>

      <div className={cn(columns, "relative items-end")}>
        <span className="pb-1 text-xs text-muted-foreground max-sm:sr-only">Km a week</span>
        <span className="sm:hidden" />
        {weeks.map((week, i) => (
          <div key={i} className="flex flex-col items-center gap-1 pt-2">
            <span className={cn("text-xs tabular-nums max-sm:hidden", i === NOW.week ? "font-medium" : "text-muted-foreground")}>{Math.round(i > NOW.week ? week.plan : week.done)}</span>
            <span className="relative h-16 w-2.5 sm:w-5">
              <span className="absolute inset-x-0 bottom-0 border border-foreground/30" style={{ height: `${(week.plan / most) * 100}%` }} />
              <motion.span
                className="absolute inset-0 origin-bottom bg-foreground"
                initial={still ? false : { scaleY: 0 }}
                animate={{ scaleY: week.done / most }}
                transition={{ duration: 0.5, delay: still ? 0 : i * 0.03, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>
          </div>
        ))}
      </div>

      <div className="relative border-t">
        {weekdays.map((name, day) => (
          <div key={name} className={cn(columns, "h-7 items-center sm:h-10")}>
            <span className={cn("text-xs", day === NOW.day ? "font-medium" : "text-muted-foreground")}>
              <span className="sm:hidden">{name[0]}</span>
              <span className="max-sm:hidden">{name}</span>
            </span>
            {weeks.map((_, week) => {
              const run = runs.find((item) => item.week === week && item.day === day)
              if (!run) return <span key={week} aria-hidden className="mx-auto size-1 rounded-full bg-foreground/15" />
              const size = 100 * Math.sqrt(Math.max(2.4, Math.min(run.done ?? run.plan, 34)) / 34)
              const active = run.id === picked
              return (
                <button
                  key={week}
                  type="button"
                  aria-pressed={active}
                  aria-label={`Week ${week + 1}, ${name}: ${run.name}, ${run.done ?? run.plan} km, ${run.state}`}
                  onClick={() => onPick(run.id)}
                  className="group grid size-full place-items-center outline-none"
                >
                  <motion.span
                    initial={still ? false : { scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.35, delay: still ? 0 : week * 0.03 + day * 0.02, ease: [0.22, 1, 0.36, 1] }}
                    className={cn(
                      "relative block aspect-square rounded-full transition-shadow group-hover:ring-2 group-hover:ring-foreground/40 group-focus-visible:ring-3 group-focus-visible:ring-ring",
                      run.state === "done" && kinds[run.kind].bg,
                      run.state !== "done" && "border-[1.5px] border-foreground/40",
                      run.state === "missed" && "border-dashed",
                      run.state === "today" && "border-2 border-foreground",
                      active && "ring-2 ring-foreground ring-offset-2 ring-offset-background group-hover:ring-foreground"
                    )}
                    style={{ width: `min(${size}%, ${(size / 100) * 2.3}rem)` }}
                  />
                </button>
              )
            })}
          </div>
        ))}
      </div>

      <div className={cn(columns, "relative border-t")}>
        <span className="pt-2 text-xs text-muted-foreground max-sm:sr-only">Finish time</span>
        <span className="sm:hidden" />
        <div className="relative col-span-16 mt-3 mb-1" style={{ height: LINE }}>
          <svg aria-hidden viewBox={`0 0 1000 ${LINE}`} preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
            <motion.line x2={1000} initial={false} animate={{ y1: y(goals[goal]), y2: y(goals[goal]) }} transition={{ duration: still ? 0 : 0.4 }} strokeWidth={1.5} strokeDasharray="6 4" vectorEffect="non-scaling-stroke" className="stroke-foreground/60" />
            <path d={`M${known.map((time, i) => `${x(i)},${y(time)}`).join("L")}`} fill="none" strokeWidth={2} strokeLinejoin="round" vectorEffect="non-scaling-stroke" className="stroke-foreground" />
            <motion.path initial={false} animate={{ d: `M${x(NOW.week)},${y(known[NOW.week])}L${x(WEEKS - 1)},${y(race)}` }} transition={{ duration: still ? 0 : 0.4 }} fill="none" strokeWidth={2} strokeDasharray="3 4" vectorEffect="non-scaling-stroke" className="stroke-foreground/60" />
          </svg>
          <Mark left={x(NOW.week) / 10} top={y(known[NOW.week])} label={`Now ${clock(known[NOW.week]).slice(0, 4)}`} />
          <Mark left={x(WEEKS - 1) / 10} top={y(race)} label={clock(race).slice(0, 4)} end />
          <span className="absolute left-0 text-xs text-muted-foreground transition-[top] duration-300 motion-reduce:transition-none" style={{ top: y(goals[goal]) + 4 }}>Goal {goal}</span>
        </div>
      </div>
      <div aria-hidden className={cn(columns, "relative text-center text-xs text-muted-foreground tabular-nums")}>
        <span className="text-left max-sm:invisible">Week</span>
        {weeks.map((_, week) => <span key={week} className={cn(week % 2 && "max-sm:invisible", week === NOW.week && "font-medium text-foreground")}>{week + 1}</span>)}
      </div>
    </div>
  )
}

function Mark({ left, top, label, end = false }: { left: number; top: number; label: string; end?: boolean }) {
  return (
    <span className="absolute transition-[top] duration-300 motion-reduce:transition-none" style={{ left: `${left}%`, top }}>
      <span aria-hidden className={cn("absolute size-2.5 -translate-1/2 rounded-full ring-2 ring-background", end ? "border-2 border-foreground bg-background" : "bg-foreground")} />
      <span className={cn("absolute -top-6 bg-background px-0.5 text-xs font-medium whitespace-nowrap tabular-nums", end ? "right-0 translate-x-1/2" : "-translate-x-1/2")}>{label}</span>
    </span>
  )
}
