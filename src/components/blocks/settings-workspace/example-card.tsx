"use client"

import { motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { example, type Settings } from "./data"

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

/** The same sailing, rewritten with every choice. What just changed is lit for a moment. */
export function ExampleCard({ settings }: { settings: Settings }) {
  const calm = useReducedMotion()
  const days = settings.week === "mon" ? weekdays : [weekdays[6], ...weekdays.slice(0, 6)]

  return (
    <div className="p-4 @4xl:sticky @4xl:top-28">
      <h3 className="text-xs text-muted-foreground">This is how it will look</h3>
      <div className="mt-3 rounded-lg bg-background shadow-raised ring-1 ring-foreground/10">
        <div className="border-b px-4 py-3">
          <p className="font-heading font-semibold tracking-tight">Dunlin</p>
          <p className="text-sm text-muted-foreground">Saltvik to Tormouth</p>
        </div>
        <dl className="divide-y text-sm">
          {example.map((line) => {
            const text = line.write(settings)
            return (
              <div key={line.label} className="flex items-center justify-between gap-4 px-4 py-2">
                <dt className="text-muted-foreground">{line.label}</dt>
                <dd className="relative tabular-nums">
                  <motion.span key={text} initial={calm ? false : { opacity: 0.6 }} animate={{ opacity: 0 }} transition={{ duration: 0.9 }} aria-hidden className="absolute -inset-x-1.5 -inset-y-0.5 bg-brand" />
                  <span className="relative font-medium">{text}</span>
                </dd>
              </div>
            )
          })}
        </dl>
        <div aria-hidden className="grid grid-cols-7 border-t text-center text-xs text-muted-foreground">
          {days.map((day) => (
            <motion.span key={day} layout={calm ? false : "position"} transition={{ type: "spring", duration: 0.4, bounce: 0.1 }} className={day === "Thu" ? "bg-brand/12 py-2 font-medium text-foreground" : "py-2"}>
              {day}
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  )
}
