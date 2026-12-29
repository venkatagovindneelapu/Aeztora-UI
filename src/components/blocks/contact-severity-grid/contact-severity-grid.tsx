"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowRightIcon } from "lucide-react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { facePhoto } from "@/lib/sample-photos"
import { Button } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

import { levels, matrix, plans, type PlanId } from "./data"
import { FieldGrid } from "./field-grid"

/** Support levels people can work out for themselves: how many are stopped, and how long can it wait? */
export function ContactSeverityGrid() {
  const [spot, setSpot] = React.useState({ row: 2, column: 1 })
  const [plan, setPlan] = React.useState<PlanId>("care")
  const calm = useReducedMotion()
  const number = matrix[spot.row][spot.column]
  const level = levels[number]
  const chosen = plans.find((entry) => entry.id === plan) ?? plans[0]

  return (
    <section aria-labelledby="contact-severity-title" className="w-full bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <h2 id="contact-severity-title" className="max-w-3xl font-heading text-4xl leading-none font-semibold tracking-tight text-balance sm:text-6xl">
            How bad is it?
          </h2>
          <div>
            <SegmentedControl size="lg" aria-label="Your support plan" value={plan} onValueChange={(value) => setPlan(value as PlanId)}>
              {plans.map((entry) => (
                <SegmentedControlItem key={entry.id} value={entry.id}>
                  {entry.name}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
            <p className="mt-2 text-sm text-muted-foreground">{chosen.hours}</p>
          </div>
        </div>

        <div className="mt-12 grid gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <FieldGrid row={spot.row} column={spot.column} plan={plan} calm={calm} onPick={(row, column) => setSpot({ row, column })} />

          <div aria-live="polite" className="min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={number}
                initial={{ opacity: 0, x: calm ? 0 : 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.08 } }}
                transition={{ duration: calm ? 0 : 0.25, ease: "easeOut" }}
              >
                <p className="text-sm text-muted-foreground">Level {number}</p>
                <h3 className="mt-1 font-heading text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">{level.name}</h3>
                <p className="mt-3 text-pretty text-muted-foreground">{level.example}</p>
                <dl className="mt-6 divide-y border-y text-sm">
                  <div className="flex justify-between gap-6 py-3">
                    <dt className="text-muted-foreground">First answer</dt>
                    <dd className="font-medium tabular-nums">in {level.answer[plan]}</dd>
                  </div>
                  <div className="flex justify-between gap-6 py-3">
                    <dt className="text-muted-foreground">News after that</dt>
                    <dd className="text-right font-medium">{level.updates}</dd>
                  </div>
                </dl>
                <ul className="mt-5 grid gap-3">
                  {level.who.map((person) => (
                    <li key={person.name} className="flex items-center gap-3">
                      {/* Sample photos. Put your own in their place. */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={facePhoto(person.name)} alt="" className="size-10 rounded-full object-cover" />
                      <p className="text-sm">
                        <span className="block font-medium">{person.name}</span>
                        <span className="text-muted-foreground">{person.job}</span>
                      </p>
                    </li>
                  ))}
                </ul>
                <Button size="lg" className="mt-6 h-12 w-full justify-between px-4 text-base" nativeButton={false} render={<a href={level.href} />}>
                  {level.road}
                  <span className="flex items-center gap-2 tabular-nums">
                    <span>{level.address}</span>
                    <ArrowRightIcon />
                  </span>
                </Button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
