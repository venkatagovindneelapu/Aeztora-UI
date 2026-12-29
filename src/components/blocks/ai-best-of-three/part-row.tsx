"use client"

import { motion } from "motion/react"
import { CheckIcon } from "lucide-react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { models, type ModelId, type Part } from "./data"

/** One part of the answer, written by three models. The frame glides to the one you take. */
export function PartRow({ part, picked, onPick }: { part: Part; picked?: ModelId; onPick: (id: ModelId) => void }) {
  const calm = useReducedMotion()
  return (
    <div role="group" aria-label={part.name} className="border-t py-4">
      <h3 className="text-sm font-medium">{part.name}</h3>
      <div className="relative -mx-4 mt-2 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0">
        {models.map((model) => {
          const on = picked === model.id
          return (
            <button
              key={model.id}
              type="button"
              aria-pressed={on}
              onClick={() => onPick(model.id)}
              className={cn(
                "group relative flex w-[78%] shrink-0 snap-start flex-col justify-between gap-4 bg-card p-3.5 text-left text-sm/relaxed ring-1 ring-foreground/10 transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 sm:w-auto",
                picked && !on ? "text-muted-foreground" : "text-foreground"
              )}
            >
              <span>{part.texts[model.id]}</span>
              <span className="flex items-center justify-between text-xs">
                <span className="font-mono text-muted-foreground">
                  <span className="sr-only">Answer </span>
                  {model.id}
                </span>
                <span
                  className={cn(
                    "flex items-center gap-1 font-medium text-foreground",
                    !on && "sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
                  )}
                >
                  {on ? <CheckIcon className="size-3.5" /> : null}
                  {on ? "Taken" : "Take this"}
                </span>
              </span>
              {on ? (
                <motion.span
                  aria-hidden
                  layoutId={calm ? undefined : `frame-${part.id}`}
                  transition={{ type: "spring", duration: 0.4, bounce: 0.15 }}
                  className="pointer-events-none absolute inset-0 border-2 border-foreground"
                />
              ) : null}
            </button>
          )
        })}
      </div>
    </div>
  )
}
