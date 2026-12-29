"use client"

import { motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { daysInMonth, habits, today, weekday, type Marks } from "./data"

const SWEEP = 300
const STEP = SWEEP / daysInMonth
const RING = 40
const OUTER = 262

const point = (r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180
  return `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`
}
/** One slice of a ring, with a small gap around it. */
function slice(ring: number, day: number) {
  const r1 = OUTER - ring * (RING + 4)
  const r0 = r1 - RING
  const from = (day - 1) * STEP + 0.6
  const to = day * STEP - 0.6
  return `M${point(r0, from)}L${point(r1, from)}A${r1} ${r1} 0 0 1 ${point(r1, to)}L${point(r0, to)}A${r0} ${r0} 0 0 0 ${point(r0, from)}Z`
}
const wedge = (day: number) => `M0 0L${point(OUTER + 34, (day - 1) * STEP)}A${OUTER + 34} ${OUTER + 34} 0 0 1 ${point(OUTER + 34, day * STEP)}Z`

/** The month as a wheel. The same marks can be set with the list beside it, so the drawing is hidden from screen readers. */
export function Wheel({
  marks,
  day,
  only,
  onDay,
  onMark,
}: {
  marks: Marks
  day: number
  only: string | null
  onDay: (day: number) => void
  onMark: (habit: string, day: number) => void
}) {
  const calm = useReducedMotion()
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[38rem]">
      <svg aria-hidden viewBox="-300 -300 600 600" className="size-full overflow-visible select-none">
        <path d={wedge(day)} className="fill-foreground/6" />
        {habits.map((habit, ring) => (
          <g key={habit.id} className={cn("transition-opacity duration-200", only && only !== habit.id && "opacity-20")}>
            <text x={-12} y={-(OUTER - ring * (RING + 4) - RING / 2)} textAnchor="end" dominantBaseline="central" className="fill-foreground text-[15px] font-medium">
              {habit.short}
            </text>
            {marks[habit.id].map((done, i) => {
              const n = i + 1
              const open = n <= today
              return (
                <g key={n} className={cn(open && "cursor-pointer")} onClick={open ? () => onMark(habit.id, n) : undefined}>
                  <path d={slice(ring, n)} className={cn("transition-colors", open ? "fill-foreground/10 hover:fill-foreground/25" : "fill-foreground/4")} />
                  <motion.path
                    d={slice(ring, n)}
                    className={cn("pointer-events-none", habit.fill)}
                    initial={false}
                    animate={{ scale: done ? 1 : 0.8, opacity: done ? 1 : 0 }}
                    transition={calm ? { duration: 0 } : { type: "spring", duration: 0.45, bounce: 0.3 }}
                    style={{ transformBox: "view-box", transformOrigin: "50% 50%" }}
                  />
                </g>
              )
            })}
          </g>
        ))}
        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((n) => {
          const [x, y] = point(OUTER + 18, (n - 0.5) * STEP).split(" ")
          const open = n <= today
          return (
            <g key={n} className={cn(open && "cursor-pointer")} onClick={open ? () => onDay(n) : undefined}>
              <circle cx={x} cy={y} r={15} className={n === day ? "fill-brand" : "fill-transparent"} />
              <text
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                className={cn(
                  "text-[13px] tabular-nums",
                  n === day ? "fill-brand-foreground font-semibold" : ["Saturday", "Sunday"].includes(weekday(n)) ? "fill-foreground font-semibold" : "fill-muted-foreground"
                )}
              >
                {n}
              </text>
            </g>
          )
        })}
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-heading text-5xl leading-none font-semibold tracking-tight tabular-nums sm:text-6xl">{day}</span>
        <span className="mt-1 text-xs text-muted-foreground sm:text-sm">{day === today ? "Today" : weekday(day)}</span>
      </div>
    </div>
  )
}
