"use client"

import * as React from "react"
import { motion } from "motion/react"

import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { type Day, days, PRICES, speakers } from "./programme"
import { TalkCard } from "./talk-card"

export function HeroSpeakerWall() {
  const calm = useReducedMotion()
  const [day, setDay] = React.useState<Day | "all">("all")
  const [active, setActive] = React.useState(speakers[1])
  const [plan, setPlan] = React.useState<string[]>([speakers[4].name])
  const planned = speakers.filter((one) => plan.includes(one.name))
  const both = new Set(planned.map((one) => one.day)).size > 1
  const price = both || !planned.length ? PRICES.two : PRICES.one

  const pickDay = (next: Day | "all") => {
    setDay(next)
    if (next !== "all" && active.day !== next) setActive(speakers.find((one) => one.day === next)!)
  }

  return (
    <section className="w-full px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-360">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
          <h1 className="text-base sm:text-lg">
            <span className="font-semibold">Upkeep 27</span> <span className="text-muted-foreground">Two days in Ghent about keeping things running</span>
          </h1>
          <SegmentedControl aria-label="Day" value={day} onValueChange={(value) => pickDay(value as Day | "all")}>
            {days.map((one) => (
              <SegmentedControlItem key={one.id} value={one.id}>
                {one.name}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </div>

        <ul className="mt-8 flex flex-wrap items-baseline gap-x-[0.34em] font-heading text-[11.4vw] leading-[0.98] font-semibold tracking-[-0.05em] sm:mt-8 sm:text-[5.5vw] 2xl:text-[5.6rem]">
          {speakers.map((speaker, index) => {
            const on = speaker.name === active.name
            const out = day !== "all" && speaker.day !== day
            return (
              <li key={speaker.name} className="overflow-hidden pb-[0.12em]">
                <motion.button
                  type="button"
                  aria-pressed={on}
                  initial={calm ? false : { y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.6, delay: calm ? 0 : index * 0.035, ease: [0.22, 1, 0.36, 1] }}
                  onPointerEnter={(event) => event.pointerType === "mouse" && !out && setActive(speaker)}
                  onFocus={() => setActive(speaker)}
                  onClick={() => {
                    setActive(speaker)
                    if (out) setDay("all")
                  }}
                  className={cn(
                    "relative inline-block whitespace-nowrap outline-none transition-[color,opacity] duration-200 focus-visible:underline focus-visible:decoration-[0.05em] focus-visible:underline-offset-[0.1em]",
                    on ? "text-brand" : "text-foreground",
                    out && "opacity-15"
                  )}
                >
                  {speaker.name}
                  {plan.includes(speaker.name) && (
                    <motion.span
                      aria-label="in your plan"
                      initial={calm ? false : { scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 500, damping: 22 }}
                      className="ml-[0.08em] inline-block size-[0.16em] -translate-y-[0.5em] rounded-full bg-brand"
                    />
                  )}
                </motion.button>
              </li>
            )
          })}
        </ul>

        <div className="mt-8 border-t border-foreground pt-6">
          <TalkCard
            speaker={active}
            planned={plan.includes(active.name)}
            calm={calm}
            onPlan={() => setPlan((all) => (all.includes(active.name) ? all.filter((name) => name !== active.name) : [...all, active.name]))}
          />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t pt-5">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {planned.length ? `${planned.length} ${planned.length === 1 ? "talk" : "talks"} in your plan. ` : "Your plan is empty. "}
            {!planned.length || both ? "You need both days." : `You only need ${planned[0].day === "thu" ? "Thursday" : "Friday"}.`}
          </p>
          <Button size="lg" className="h-11 px-5 text-base" nativeButton={false} render={<a href="#tickets" />}>
            Get a ticket for €<NumberTicker value={price} className="-ml-1" />
          </Button>
        </div>
      </div>
    </section>
  )
}
