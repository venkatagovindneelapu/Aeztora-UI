"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

import { BenchPiece } from "./bench-piece"
import { DayMark, Step } from "./step"
import { LabelPiece } from "./label-piece"
import { PricePiece } from "./price-piece"
import { ReturnPiece } from "./return-piece"
import {
  dayName,
  inWords,
  scheduleFor,
  weekdays,
  type RepairId,
} from "./schedule"

export function FeaturesSteps() {
  const [post, setPost] = React.useState(1)
  const [picked, setPicked] = React.useState<RepairId[]>(["sole", "heel"])
  const plan = scheduleFor(post, picked)

  return (
    <section
      aria-labelledby="features-steps-title"
      className="w-full bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="features-steps-title"
          aria-live="polite"
          className="max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-4xl"
        >
          Post your worn boots on {dayName(post)}. Wear them again{" "}
          {inWords(plan.back - post)} days later.
        </h2>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-5 text-sm">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span id="features-steps-day">I can post them on</span>
            <ToggleGroup
              variant="tray"
              required
              value={[`${post}`]}
              onValueChange={([value]) => setPost(Number(value))}
              aria-labelledby="features-steps-day"
            >
              {weekdays.slice(0, 5).map((day, i) => (
                <ToggleGroupItem key={day} value={`${i}`} aria-label={day}>
                  {day.slice(0, 3)}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
          <ul className="flex gap-x-4 text-xs text-muted-foreground">
            <li className="flex items-center gap-1.5">
              <DayMark kind="post" className="h-3 w-2.5 border" />
              In the post
            </li>
            <li className="flex items-center gap-1.5">
              <DayMark kind="workshop" className="h-3 w-2.5 border" />
              With us
            </li>
            <li className="flex items-center gap-1.5">
              <DayMark kind="closed" className="h-3 w-2.5 border" />
              Closed
            </li>
          </ul>
        </div>

        <ol className="mt-10 sm:mt-14">
          <Step
            title="Post them"
            text="We email you a label that is already paid. Stuff the boots with newspaper and hand them in at any post counter."
            start={plan.post}
            end={plan.price}
            action={<Button size="lg" className="px-4">Get a paid label</Button>}
          >
            <LabelPiece />
          </Step>
          <Step
            title="Say yes to a price"
            text="Mirela looks them over the morning they arrive and sends you a list. Take out what you don't want. Fewer jobs come back sooner."
            start={plan.price}
            end={plan.bench}
            atWorkshop
          >
            <PricePiece picked={picked} onPickedChange={setPicked} />
          </Step>
          <Step
            title="We mend them"
            text="One person does the whole pair, one job a day, so the glue has a night to set."
            start={plan.bench}
            end={plan.back}
            atWorkshop
          >
            <BenchPiece jobs={plan.jobs} picked={picked} />
          </Step>
          <Step
            title="Put them on"
            text="They come back with a spare pair of laces. If a stitch gives within a year, we do it again for nothing."
            start={plan.back}
            end={plan.back + 1}
            last
          >
            <ReturnPiece day={dayName(plan.back)} />
          </Step>
        </ol>
      </div>
    </section>
  )
}
