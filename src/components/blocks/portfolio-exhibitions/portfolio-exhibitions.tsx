"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

import { entries, kinds } from "./data"
import { NextShow } from "./next-show"

const MOVE = { type: "spring", duration: 0.45, bounce: 0.05 } as const

export function PortfolioExhibitions() {
  const [kind, setKind] = React.useState<(typeof kinds)[number]>("Everything")
  const shown = entries.filter((entry) => kind === "Everything" || entry.kind === kind)

  return (
    <section aria-labelledby="exhibitions-title" className="w-full bg-background py-16 text-foreground sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[20rem_1fr] lg:gap-16 lg:px-8">
        <div className="max-w-sm lg:sticky lg:top-8 lg:self-start">
          <NextShow />
        </div>

        <div className="min-w-0">
          <h2 id="exhibitions-title" className="font-heading text-5xl leading-[0.92] font-normal tracking-tight text-balance sm:text-6xl lg:text-7xl">
            On walls, on paper, in other people&apos;s words
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            <SegmentedControl aria-label="Show" value={kind} onValueChange={(value) => setKind(value as typeof kind)} className="max-sm:h-9">
              {kinds.map((name) => (
                <SegmentedControlItem key={name} value={name} className="max-sm:px-2">
                  {name}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
            <p aria-live="polite" className="text-xs text-muted-foreground tabular-nums">
              {shown.length} of {entries.length}
            </p>
          </div>

          <ul className="relative mt-4 border-b">
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map((entry, index) => {
                const first = index === 0 || shown[index - 1].year !== entry.year
                return (
                  <motion.li key={`${entry.year}-${entry.kind}-${entry.title}`} layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.12 } }} transition={MOVE} className="grid w-full grid-cols-[3.25rem_1fr] sm:grid-cols-[5rem_1fr]">
                    <span className={first ? "border-t pt-3.5 text-xs tabular-nums" : "pt-3.5 text-xs"}>{first ? entry.year : <span className="sr-only">{entry.year}</span>}</span>
                    <span className="grid items-baseline gap-x-6 border-t py-2.5 sm:grid-cols-[1.35fr_1fr_8.5rem]">
                      <span className="font-heading text-2xl leading-tight font-normal tracking-tight">{entry.title}</span>
                      <span className="text-sm">{entry.where}</span>
                      <span className="text-xs text-muted-foreground tabular-nums sm:text-right">{entry.detail}</span>
                    </span>
                  </motion.li>
                )
              })}
            </AnimatePresence>
          </ul>

          <figure className="mt-12 grid gap-4 sm:grid-cols-[5rem_1fr]">
            <figcaption className="text-xs text-muted-foreground max-sm:order-last">Grain, issue 48</figcaption>
            <blockquote className="max-w-2xl font-heading text-3xl leading-[1.08] font-normal tracking-tight text-pretty sm:text-4xl">
              You look at a staircase and slowly understand that somebody has just stopped climbing it.
            </blockquote>
          </figure>
        </div>
      </div>
    </section>
  )
}
