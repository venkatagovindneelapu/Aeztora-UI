"use client"

import * as React from "react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { places, troubles } from "./city"
import { CityMap } from "./city-map"
import { PlaceCard } from "./place-card"

export function HeroClinicMap() {
  const calm = useReducedMotion()
  const [trouble, setTrouble] = React.useState(troubles[0])
  const [way, setWay] = React.useState<"walk" | "drive">("drive")
  const [kept, setKept] = React.useState(false)
  // The best place is the one where a doctor sees you first, travel included.
  const best = places
    .filter((place) => trouble.go.includes(place.id))
    .sort((one, other) => one[way] + one.wait - (other[way] + other.wait))[0]

  return (
    <section className="relative w-full overflow-hidden">
      <div className="absolute inset-0 max-lg:hidden mask-l-from-50% mask-l-to-90%">
        <CityMap best={best} open={trouble.go} way={way} calm={calm} urgent={trouble.urgent} />
      </div>
      <div className="relative grid gap-x-10 gap-y-8 py-10 lg:min-h-[46rem] lg:grid-cols-[minmax(0,1fr)_22rem] lg:px-8 lg:py-14">
        <div className="flex max-w-xl flex-col justify-between gap-8 px-4 sm:px-6 lg:px-0">
          <div>
            <p className="text-sm font-medium">Eastmoor Health, six doors open tonight</p>
            <h1 className="mt-4 font-heading text-5xl leading-[0.95] font-semibold tracking-[-0.035em] text-balance sm:text-7xl">What is wrong?</h1>
            <p className="mt-4 max-w-md text-pretty text-muted-foreground">Pick what fits. We show the door where someone sees you first, with the way there counted in.</p>
          </div>
          <div role="radiogroup" aria-label="What is wrong" className="flex flex-col items-start">
            {troubles.map((one) => (
              <button
                key={one.id}
                type="button"
                role="radio"
                aria-checked={trouble.id === one.id}
                onClick={() => {
                  setTrouble(one)
                  setKept(false)
                }}
                className={cn(
                  "group/trouble flex min-h-11 items-center gap-3 text-left font-heading text-xl font-medium tracking-tight outline-none transition-[color,translate] duration-200 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none sm:text-2xl",
                  trouble.id === one.id ? "translate-x-0 text-foreground" : "-translate-x-6 text-muted-foreground hover:text-foreground"
                )}
              >
                <span aria-hidden className={cn("h-6 w-3 transition-opacity", one.urgent ? "bg-destructive" : "bg-brand", trouble.id === one.id ? "opacity-100" : "opacity-0")} />
                {one.words}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-end max-lg:contents">
          <div className="relative h-96 max-lg:order-1 sm:h-[36rem] lg:hidden">
            <CityMap best={best} open={trouble.go} way={way} calm={calm} urgent={trouble.urgent} close />
          </div>
          <div className="relative max-lg:order-2 max-lg:-mt-18 max-lg:px-4 sm:max-lg:px-6">
            <PlaceCard place={best} trouble={trouble} way={way} calm={calm} kept={kept} onWay={setWay} onKeep={() => setKept(!kept)} />
          </div>
        </div>
      </div>
    </section>
  )
}
