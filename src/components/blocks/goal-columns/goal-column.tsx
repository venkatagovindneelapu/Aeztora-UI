"use client"

import { motion } from "motion/react"
import { CheckIcon, PlusIcon } from "lucide-react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { Button } from "@/components/ui/button"
import { Pattern } from "@/components/ui/pattern"
import { cn } from "@/lib/utils"

import { amount, due, perWeek, today, type Goal } from "./data"

/** One goal. The fill is what is done, the line is what should be done on the chosen day. */
export function GoalColumn({ goal, now, day, onAdd }: { goal: Goal; now: number; day: number; onAdd: () => void }) {
  const calm = useReducedMotion()
  const done = Math.min(1, now / goal.target)
  const wanted = due(goal, day)
  const gap = now - wanted * goal.target
  const finished = done >= 1
  const behind = !finished && gap < -goal.target * 0.015
  const spring = calm ? { duration: 0 } : ({ type: "spring", duration: 0.7, bounce: 0.1 } as const)
  const week = perWeek(goal, now, Math.max(day, today))

  return (
    <li className="flex min-w-0 flex-col border-r border-b">
      <div className="px-3 pt-3 pb-2 sm:px-4">
        <h3 className="text-sm font-medium text-balance">{goal.name}</h3>
        <p className="text-xs text-muted-foreground">{goal.note}</p>
      </div>
      <div className="relative h-64 overflow-hidden border-t sm:h-88 lg:h-104">
        <p className="absolute top-2 left-3 text-xs text-muted-foreground tabular-nums sm:left-4">{amount(goal, goal.target)}</p>
        {/* What is missing up to the line. */}
        {behind ? (
          <motion.div initial={false} animate={{ y: `${(1 - wanted) * 100}%` }} transition={spring} className="absolute inset-0">
            <Pattern variant="diagonal" className="text-warning/55 dark:text-warning/55" />
          </motion.div>
        ) : null}
        <motion.div initial={false} animate={{ y: `${(1 - done) * 100}%` }} transition={spring} className="absolute inset-0 bg-background">
          <div className={cn("absolute inset-0 border-t-2", finished ? "border-success bg-success/15" : behind ? "border-foreground/50 bg-foreground/10" : "border-brand bg-brand/25")} />
        </motion.div>
        <motion.div initial={false} animate={{ y: `${(1 - wanted) * 100}%` }} transition={spring} aria-hidden className="pointer-events-none absolute inset-0">
          <div className="border-t-2 border-foreground" />
        </motion.div>
        <p className="absolute bottom-2.5 left-3 text-2xl font-semibold tracking-tight tabular-nums sm:left-4 lg:text-3xl">{amount(goal, now)}</p>
      </div>
      <div className="flex flex-1 flex-col gap-3 border-t p-3 sm:p-4">
        <p className="flex-1 text-sm">
          <span className={cn("block font-medium", finished ? "text-success" : behind ? "text-warning" : "text-foreground")}>
            {finished ? "Done" : behind ? `${amount(goal, -gap)} behind` : gap < goal.target * 0.015 ? "On the line" : `${amount(goal, gap)} ahead`}
          </span>
          <span className="block text-xs text-muted-foreground">
            {finished ? "Nothing left to do" : day >= goal.to ? `${amount(goal, goal.target - now)} still to do` : `${week < 10 ? week.toFixed(1) : amount(goal, week)} a week from here`}
          </span>
        </p>
        <Button variant="outline" className="w-full" disabled={finished} aria-label={`Add ${amount(goal, goal.step)} to ${goal.name}`} onClick={onAdd}>
          {finished ? <CheckIcon data-icon="inline-start" /> : <PlusIcon data-icon="inline-start" />}
          {finished ? "Done" : amount(goal, goal.step)}
        </Button>
      </div>
    </li>
  )
}
