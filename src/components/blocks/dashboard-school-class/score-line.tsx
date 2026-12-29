"use client"

import { motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { last, learners, PASS, type SkillId } from "./data"

/** The whole class on one line: every dot is a learner at the score of the last test. Equal scores stand on top of each other. */
export function ScoreLine({ skill, mean, active, onPoint, onOpen }: { skill: SkillId; mean: number; active: string | null; onPoint: (id: string | null) => void; onOpen: (id: string) => void }) {
  const still = useReducedMotion()
  const [from, to] = [20, 100]
  const x = (score: number) => ((score - from) / (to - from)) * 100
  const placed: { id: string; name: string; score: number; level: number }[] = []
  for (const learner of [...learners].sort((a, b) => last(a.scores[skill]) - last(b.scores[skill]))) {
    const score = last(learner.scores[skill])
    let level = 0
    while (placed.some((item) => item.level === level && Math.abs(item.score - score) < 1.7)) level++
    placed.push({ id: learner.id, name: learner.name, score, level })
  }
  const chosen = placed.find((item) => item.id === active)

  return (
    <div role="img" aria-label={`Scores of the last test, from ${placed[0].score} to ${placed[placed.length - 1].score}. The mean is ${Math.round(mean)}.`} className="relative h-28 overflow-x-clip">
      <span className="absolute inset-y-0 left-0 border-r border-dashed border-foreground/50 bg-warning/6" style={{ width: `${x(PASS)}%`, bottom: 22 }}>
        <span className="absolute top-1 right-2 text-xs whitespace-nowrap text-muted-foreground">Below {PASS}</span>
      </span>
      <motion.span className="absolute inset-0" initial={false} animate={{ x: `${x(mean)}%` }} transition={{ duration: still ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}>
        <span className="absolute top-0 left-0 border-l border-foreground/60" style={{ bottom: 22 }}><span className="absolute top-1 left-1.5 text-xs font-medium whitespace-nowrap tabular-nums">Class {Math.round(mean)}</span></span>
      </motion.span>
      <span className="absolute inset-x-0 border-t border-foreground/40" style={{ bottom: 22 }} />
      {placed.map((item) => (
        <motion.span
          key={item.id}
          className="pointer-events-none absolute inset-0"
          initial={false}
          animate={{ x: `${x(item.score)}%`, y: -item.level * 13 }}
          transition={{ duration: still ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span
            onPointerEnter={() => onPoint(item.id)}
            onPointerLeave={() => onPoint(null)}
            onClick={() => onOpen(item.id)}
            className={cn("pointer-events-auto absolute bottom-[25px] left-0 size-3 -translate-x-1/2 cursor-pointer rounded-full transition-[scale]", item.score < PASS ? "bg-warning" : "bg-chart-1", active && active !== item.id && "opacity-40", active === item.id && "scale-150 ring-2 ring-foreground")}
          />
        </motion.span>
      ))}
      {chosen ? <span className="pointer-events-none absolute z-1 -translate-x-1/2 border bg-popover px-2 py-1 text-xs font-medium whitespace-nowrap shadow-floating" style={{ left: `${Math.max(8, Math.min(92, x(chosen.score)))}%`, bottom: 48 + chosen.level * 13 }}>{chosen.name}, {chosen.score}</span> : null}
      {[20, 40, 60, 80, 100].map((tick) => <span key={tick} className={cn("absolute bottom-0 text-xs text-muted-foreground tabular-nums", tick === 100 ? "right-0" : tick > 20 && "-translate-x-1/2")} style={tick === 100 ? undefined : { left: `${x(tick)}%` }}>{tick}</span>)}
    </div>
  )
}
