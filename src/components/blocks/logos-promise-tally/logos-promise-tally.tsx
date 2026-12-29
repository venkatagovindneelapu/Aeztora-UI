"use client"

import * as React from "react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { outcomes, vows, type Outcome } from "./data"

const lean: Record<Outcome, number> = { kept: 0, late: 13, broken: 84 }

export function LogosPromiseTally() {
  const [picked, setPicked] = React.useState(13)
  const [only, setOnly] = React.useState<Outcome | null>(null)
  const strokes = React.useRef<(HTMLButtonElement | null)[]>([])
  const calm = useReducedMotion()
  const vow = vows[picked]

  const onKeyDown = (event: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    let next = picked
    do next = (next + step + vows.length) % vows.length
    while (only && vows[next].outcome !== only)
    setPicked(next)
    strokes.current[next]?.focus()
  }
  const filter = (outcome: Outcome) => {
    const next = only === outcome ? null : outcome
    setOnly(next)
    if (next && vow.outcome !== next) setPicked(vows.findIndex((item) => item.outcome === next))
  }

  return (
    <section aria-labelledby="tally-title" className="w-full overflow-hidden bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <h2 id="tally-title" className="max-w-xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            What we promised out loud
          </h2>
          <div role="group" aria-label="Show only" className="flex gap-6 sm:gap-8">
            {outcomes.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={only === item.id}
                onClick={() => filter(item.id)}
                className={cn(
                  "border-b-2 pb-1 text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  only === item.id ? "border-foreground" : "border-transparent hover:border-foreground/40"
                )}
              >
                <span className="block text-3xl font-semibold tabular-nums sm:text-4xl">{vows.filter((one) => one.outcome === item.id).length}</span>
                <span className="text-sm text-muted-foreground">{item.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div role="group" aria-label="Promises, oldest first" onKeyDown={onKeyDown} className="mt-10 flex flex-wrap gap-y-5 border-b-2 border-foreground pb-0 sm:mt-14 lg:flex-nowrap">
          {vows.map((item, at) => {
            const on = at === picked
            const out = only !== null && item.outcome !== only
            return (
              <button
                key={item.words}
                ref={(node) => {
                  strokes.current[at] = node
                }}
                type="button"
                aria-pressed={on}
                aria-label={`${item.words}, ${item.outcome === "late" ? "kept late" : item.outcome}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setPicked(at)}
                className={cn(
                  "group relative h-32 outline-none focus-visible:ring-3 focus-visible:ring-ring/60 sm:h-48 lg:h-96",
                  item.outcome === "broken" ? "w-36 sm:w-52 lg:w-100 lg:shrink-0" : "w-9 sm:w-12 lg:w-auto lg:min-w-0 lg:flex-1"
                )}
              >
                <motion.span
                  aria-hidden
                  className={cn(
                    "absolute bottom-0 h-full w-2 origin-bottom transition-colors duration-200 sm:w-2.5 lg:w-3.5",
                    item.outcome === "broken" ? "left-2" : "left-1/2 -ml-1.5",
                    on ? (item.outcome === "broken" ? "bg-destructive" : "bg-brand") : "bg-muted-foreground group-hover:bg-foreground"
                  )}
                  initial={false}
                  animate={{ rotate: lean[item.outcome], scaleY: out ? 0.12 : 1, opacity: out ? 0.4 : 1 }}
                  transition={calm ? { duration: 0 } : { type: "spring", stiffness: 150, damping: 15, delay: only === null ? 0 : (at % 8) * 0.015 }}
                />
              </button>
            )
          })}
        </div>

        <div aria-live="polite" className="mt-8 grid min-h-44 gap-x-12 gap-y-3 sm:min-h-32 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div>
            <p className="text-sm text-muted-foreground">Promised in {vow.said}</p>
            <p className={cn("mt-1 font-heading text-2xl font-medium tracking-tight text-balance sm:text-4xl", vow.outcome === "broken" && "line-through decoration-destructive decoration-2")}>{vow.words}</p>
          </div>
          <p className="text-lg text-pretty text-muted-foreground md:pt-6">{vow.after}</p>
        </div>
      </div>
    </section>
  )
}
