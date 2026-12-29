"use client"

import { CarIcon, FootprintsIcon, PhoneIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import type { Place, Trouble } from "./city"

/** The answer: where to go, how long until a doctor sees you, and a place in the line. */
export function PlaceCard({
  place,
  trouble,
  way,
  calm,
  kept,
  onWay,
  onKeep,
}: {
  place: Place
  trouble: Trouble
  way: "walk" | "drive"
  calm: boolean
  kept: boolean
  onWay: (way: "walk" | "drive") => void
  onKeep: () => void
}) {
  return (
    <div className="bg-card p-5 shadow-floating ring-1 ring-foreground/10 sm:p-6">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={trouble.id}
          initial={calm ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: { duration: calm ? 0 : 0.1 } }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          aria-live="polite"
        >
          <p className={cn("text-sm font-medium", trouble.urgent ? "text-destructive" : "text-brand")}>{trouble.urgent ? "This is an emergency" : place.kind}</p>
          <h2 className="font-heading text-3xl font-semibold tracking-tight">{trouble.urgent ? "Call 112 now" : place.name}</h2>
          <p className="mt-2 min-h-15 text-sm text-pretty text-muted-foreground">{trouble.advice}</p>
        </motion.div>
      </AnimatePresence>
      {trouble.urgent ? (
        <Button variant="destructive" size="lg" className="mt-4 h-12 w-full text-base" nativeButton={false} render={<a href="tel:112" />}>
          <PhoneIcon data-icon="inline-start" />
          Call 112
        </Button>
      ) : (
        <>
          <div className="mt-3 grid grid-cols-2 border-y text-sm">
            {(["walk", "drive"] as const).map((one) => (
              <button
                key={one}
                type="button"
                aria-pressed={way === one}
                onClick={() => onWay(one)}
                className={cn(
                  "flex h-11 items-center gap-2 outline-none first:border-r focus-visible:ring-3 focus-visible:ring-ring/50 last:pl-4",
                  way === one ? "font-medium" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {one === "walk" ? <FootprintsIcon className="size-4" /> : <CarIcon className="size-4" />}
                {place[one]} min {one === "walk" ? "on foot" : "by car"}
              </button>
            ))}
          </div>
          <div className="mt-4 flex items-end justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              <span className="font-heading text-5xl leading-none font-semibold tracking-tight text-foreground tabular-nums">{place[way] + place.wait}</span> min
              <br />
              until someone sees you
            </p>
            <p className="text-right text-sm text-muted-foreground">
              Open {place.open}
              <br />
              {place.wait} min wait now
            </p>
          </div>
          <Button size="lg" className="mt-4 h-12 w-full text-base" aria-pressed={kept} onClick={onKeep}>
            {kept ? "Your place is number 4" : "Keep my place in line"}
          </Button>
        </>
      )}
    </div>
  )
}
