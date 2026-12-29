"use client"

import * as React from "react"

import { NumberTicker } from "@/components/ui/number-ticker"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { samplePhoto } from "@/lib/sample-photos"

import { marks } from "./data"
import { Post } from "./post"

export function StoryDoorPost() {
  // The mark pressed last, and the one before it.
  const [pair, setPair] = React.useState<[number, number]>([3, 6])
  const calm = useReducedMotion()
  const [from, to] = [Math.min(...pair), Math.max(...pair)]
  const mark = marks[pair[1]]
  const grown = marks[to].people - marks[from].people
  const years = marks[to].year - marks[from].year

  return (
    <section aria-labelledby="story-door-post-title" className="w-full overflow-hidden bg-background px-4 pt-16 text-foreground sm:px-6 sm:pt-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-x-12 gap-y-12 border-b-2 border-foreground/40 lg:grid-cols-[minmax(0,1fr)_28rem_minmax(0,1fr)]">
        <div className="flex flex-col lg:pb-12">
          <h2 id="story-door-post-title" className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            Halyard Loft, measured every winter
          </h2>
          <p className="mt-4 max-w-sm text-pretty text-muted-foreground">A sail maker who has planned every order with us since the first one. The door frame in the workshop shows how that went.</p>
          <div className="mt-10 lg:mt-auto">
            <p className="font-heading text-8xl leading-none font-semibold tracking-[-0.06em]">
              <NumberTicker value={grown} format={{ signDisplay: "exceptZero" }} />
            </p>
            <p aria-live="polite" className="mt-2">
              people from {marks[from].year} to {marks[to].year}
              <span className="block text-sm text-muted-foreground">{years === 1 ? "One year" : `${years} years`} apart. Press another mark to measure again.</span>
            </p>
          </div>
        </div>

        <div className="max-lg:order-last">
          <Post from={from} to={to} calm={calm} onMark={(index) => index !== pair[1] && setPair([pair[1], index])} />
        </div>

        <div className="flex flex-col max-lg:pb-4 lg:pb-12">
          {/* Sample photo. Put your own in its place. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={samplePhoto("sail-1")} alt="Sailing boat with two tall white sails at dusk" className="aspect-4/3 w-full rounded-lg border object-cover lg:aspect-square" />
          <div aria-live="polite" className="mt-5 min-h-36 lg:mt-auto">
            <p className="text-sm text-muted-foreground tabular-nums">
              {mark.year}, {mark.people} people
            </p>
            <h3 className="mt-0.5 font-heading text-2xl font-semibold tracking-tight">{mark.note}</h3>
            <p className="mt-2 text-pretty text-muted-foreground">{mark.text}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
