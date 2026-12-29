"use client"

import * as React from "react"

import { buttonVariants } from "@/components/ui/button"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { topics } from "./data"
import { ClosedTile, OpenTile } from "./topic-tile"

/** Topics as a mosaic. The one you press grows and the rest close up around it. */
export function FaqTopicTiles() {
  const [open, setOpen] = React.useState(topics[0].id)
  const calm = useReducedMotion()
  const at = topics.findIndex((topic) => topic.id === open)
  // The first closed tile is two wide, so five small ones and a large one always make a full square.
  const wide = topics.find((topic) => topic.id !== open)?.id

  return (
    <section aria-labelledby="topic-tiles-title" className="w-full bg-background py-16 text-foreground sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <h2 id="topic-tiles-title" className="max-w-2xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Stuck next to a Spoke bike?
          </h2>
          <div className="flex items-center gap-4">
            <p className="text-sm text-muted-foreground">Day and night, about two minutes</p>
            <a href="tel:+441632960119" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Call 01632 960119
            </a>
          </div>
        </div>
        <ul className="mt-10 grid grid-flow-dense gap-1.5 sm:mt-12 sm:grid-cols-2 sm:gap-2 lg:grid-cols-4 lg:grid-rows-3">
          {topics.map((topic) =>
            topic.id === open ? (
              <OpenTile key={topic.id} topic={topic} side={at % 2 ? "right" : "left"} calm={calm} />
            ) : (
              <ClosedTile key={topic.id} topic={topic} wide={topic.id === wide} calm={calm} onOpen={() => setOpen(topic.id)} />
            )
          )}
        </ul>
      </div>
    </section>
  )
}
