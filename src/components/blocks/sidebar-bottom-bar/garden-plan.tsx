"use client"

import { CheckIcon, DropletsIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import type { Bed } from "./data"

/** The garden from above. Each bed is drawn with its rows, and the rows fade the longer it stays dry. */
export function GardenPlan({ beds, onWater }: { beds: Bed[]; onWater: (ids: string[]) => void }) {
  const thirsty = beds.filter((bed) => bed.dry >= 2)
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            {thirsty.length ? `${thirsty.length} beds are thirsty` : "Everything has water"}
          </h1>
          <p aria-live="polite" className="mt-2 text-sm text-muted-foreground">
            {thirsty.length ? "Press a bed when you have watered it." : "Sit down for a minute. The bench is free."}
          </p>
        </div>
        {thirsty.length > 1 ? (
          <Button size="lg" variant="outline" onClick={() => onWater(thirsty.map((bed) => bed.id))}>
            <DropletsIcon data-icon="inline-start" />
            I watered them all
          </Button>
        ) : null}
      </div>
      <ul className="mt-6 grid grid-flow-dense grid-cols-2 gap-3 sm:mt-8 sm:gap-4 lg:grid-cols-4">
        {beds.map((bed) => {
          const dry = bed.dry >= 2
          return (
            <li key={bed.id} className={cn(bed.wide && "col-span-2")}>
              <button
                type="button"
                onClick={() => onWater([bed.id])}
                aria-label={`${bed.name}, ${bed.grows}, ${bed.dry ? `${bed.dry} days without water` : "watered today"}`}
                className="group/bed relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl bg-card p-3.5 text-left text-sm shadow-raised ring-1 ring-foreground/10 outline-none hover:ring-foreground/30 focus-visible:ring-3 focus-visible:ring-ring/50 sm:h-52 sm:p-4"
              >
                <span aria-hidden className={cn("absolute inset-x-3.5 top-17 bottom-12 grid grid-rows-3 transition-opacity duration-250 sm:inset-x-4", ["opacity-100", "opacity-80", "opacity-50", "opacity-35", "opacity-25"][Math.min(4, bed.dry)])}>
                  {[0, 1, 2].map((row) => (
                    <span key={row} className="flex items-center justify-between border-b border-dashed border-foreground/20">
                      {Array.from({ length: bed.wide ? 13 : 6 }, (_, plant) => (
                        <span key={plant} className={cn("size-2.5 rounded-full bg-success", (plant + row) % 4 === 0 && "size-3.5", bed.ripe && (plant * 3 + row) % 5 === 0 && "bg-chart-4")} />
                      ))}
                    </span>
                  ))}
                </span>
                <span className="relative leading-tight">
                  <span className="block text-base font-semibold tracking-tight">{bed.grows}</span>
                  <span className="text-muted-foreground">{bed.name}, {bed.owner}</span>
                </span>
                <span className={cn("relative flex items-center gap-1.5 font-medium", dry ? "text-warning" : "text-muted-foreground")}>
                  {bed.dry ? <DropletsIcon aria-hidden className="size-4" /> : <CheckIcon aria-hidden className="size-4 text-success" />}
                  {bed.dry ? `${bed.dry} ${bed.dry === 1 ? "day" : "days"} dry` : "Watered today"}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </>
  )
}
