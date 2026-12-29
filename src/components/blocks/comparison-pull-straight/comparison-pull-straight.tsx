"use client"

import * as React from "react"
import { animate } from "motion/react"
import { MoveRightIcon, Undo2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"
import { Slider } from "@/components/ui/slider"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { slipsAt, stops, tall, wide } from "./data"
import { Thread } from "./thread"

export function ComparisonPullStraight() {
  const [pulled, setPulled] = React.useState(0)
  const calm = useReducedMotion()
  const run = React.useRef<{ stop: () => void } | null>(null)
  const left = stops.filter((_, at) => pulled < slipsAt(at))
  const days = left.reduce((sum, stop) => sum + stop.days, 0)
  const straight = pulled > 0.86

  React.useEffect(() => () => run.current?.stop(), [])

  function glide(to: number) {
    run.current?.stop()
    if (calm) return setPulled(to)
    run.current = animate(pulled, to, { duration: 1.6, ease: [0.4, 0, 0.15, 1], onUpdate: setPulled })
  }

  function pull(value: number) {
    run.current?.stop()
    setPulled(value)
  }

  return (
    <section
      aria-labelledby="comparison-pull-straight-title"
      className="w-full overflow-hidden bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-end gap-x-12 gap-y-8 md:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <h2
              id="comparison-pull-straight-title"
              className="max-w-3xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl"
            >
              How a laptop gets to your desk
            </h2>
            <p className="mt-5 max-w-lg text-pretty text-muted-foreground">
              This is how it went at a company of 140 people. Pull the end of the thread to see what is left with Stockroom.
            </p>
          </div>
          <dl role="status" className="flex gap-8 sm:gap-12">
            <div className="flex flex-col-reverse">
              <dt className="text-sm text-muted-foreground">stops</dt>
              <dd>
                <NumberTicker value={left.length} className="text-5xl font-semibold tracking-tight sm:text-7xl" />
              </dd>
            </div>
            <div className="flex flex-col-reverse">
              <dt className="text-sm text-muted-foreground">working days</dt>
              <dd>
                <NumberTicker value={days} className="text-5xl font-semibold tracking-tight sm:text-7xl" />
              </dd>
            </div>
          </dl>
        </div>

        <Thread shape={wide} pulled={pulled} onPull={pull} className="mt-6 max-md:hidden" />
        <Thread shape={tall} pulled={pulled} onPull={pull} className="mt-12 md:hidden" />
        <ol className="sr-only">
          {left.map((stop) => (
            <li key={stop.name}>{straight && stop.kept ? stop.kept : stop.name}</li>
          ))}
        </ol>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5 border-t pt-6">
          <Button size="lg" className="min-w-36" onClick={() => glide(straight ? 0 : 1)}>
            {straight ? <Undo2Icon data-icon="inline-start" /> : null}
            {straight ? "Tangle it again" : "Pull it straight"}
            {straight ? null : <MoveRightIcon data-icon="inline-end" />}
          </Button>
          <Slider
            aria-label="Pull the thread"
            min={0}
            max={100}
            value={Math.round(pulled * 100)}
            onValueChange={(value) => pull(Number(value) / 100)}
            formatValue={() => `${left.length} stops left`}
            className="max-w-xs flex-1 basis-40"
          />
          <p className="text-sm text-pretty text-muted-foreground sm:ml-auto">
            {straight ? "The other eight still exist. Nobody has to walk them." : "Counted from 31 orders between March and June."}
          </p>
        </div>
      </div>
    </section>
  )
}
