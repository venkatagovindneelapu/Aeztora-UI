"use client"

import * as React from "react"
import { LayoutGroup, motion } from "motion/react"

import { NumberTicker } from "@/components/ui/number-ticker"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { facePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import { answers, people } from "./data"

function Face({ index, front }: { index: number; front: boolean }) {
  const calm = useReducedMotion()
  return (
    <motion.img
      layoutId={`stats-twenty-faces-${index}`}
      src={facePhoto(people[index])}
      alt=""
      transition={calm ? { duration: 0 } : { type: "spring", duration: 0.7, bounce: 0.18, delay: (index % 7) * 0.025 }}
      style={{ borderRadius: "50%" }}
      className={cn("relative z-1 aspect-square w-full bg-muted object-cover transition-[filter,opacity] duration-300", !front && "opacity-55 grayscale")}
    />
  )
}

export function StatsTwentyFaces() {
  const [chosen, setChosen] = React.useState("pain")
  const answer = answers.find((item) => item.id === chosen) ?? answers[0]

  return (
    <section
      aria-labelledby="stats-twenty-faces-title"
      className="w-full overflow-hidden bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <h2 id="stats-twenty-faces-title" className="max-w-3xl font-heading text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
          If our 4,312 patients were twenty people
        </h2>

        <div role="group" aria-label="Pick what you want to know" className="mt-8 flex flex-wrap gap-2">
          {answers.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === chosen}
              onClick={() => setChosen(item.id)}
              className="h-9 rounded-lg border px-3 text-sm font-medium outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:border-transparent aria-pressed:bg-primary aria-pressed:text-primary-foreground"
            >
              {item.short}
            </button>
          ))}
        </div>

        <LayoutGroup>
          <div className="mt-10 grid gap-x-12 gap-y-8 lg:grid-cols-[22rem_minmax(0,1fr)]">
            <div role="status" className="flex flex-col">
              <NumberTicker value={answer.who.length} className="-ml-[0.05em] text-[9rem] leading-[0.9] font-semibold tracking-[-0.06em] sm:text-[13rem]" />
              <p className="mt-3 min-h-14 text-xl font-medium text-balance">
                <span>of twenty</span> <span>{answer.text}</span>
              </p>
              <p className="mt-2 min-h-10 max-w-xs text-sm text-pretty text-muted-foreground">{answer.note}</p>
            </div>
            <ul aria-label="The people it is true for" className={cn(
                "grid content-start gap-3 max-sm:min-h-[calc((100vw-3rem)*0.6)] sm:min-h-64 sm:gap-5 lg:min-h-72 lg:content-center",
                // One or two people get the whole stage.
                answer.who.length > 2 ? "grid-cols-5 sm:grid-cols-7" : "grid-cols-2 sm:grid-cols-[repeat(2,16rem)]"
              )}>
              {answer.who.map((index) => (
                <li key={index} aria-label={people[index]}>
                  <Face index={index} front />
                </li>
              ))}
            </ul>
          </div>

          {/* Everybody has a place in this line. Whoever steps forward leaves an empty ring. */}
          <ul aria-hidden className="mt-10 grid grid-cols-10 gap-2 border-t pt-6 sm:mt-12 sm:gap-3 lg:grid-cols-20">
            {people.map((name, index) => (
              <li key={name} className="relative aspect-square rounded-full border border-dashed border-foreground/25">
                {answer.who.includes(index) ? null : <Face index={index} front={false} />}
              </li>
            ))}
          </ul>
        </LayoutGroup>

        <p className="mt-6 text-sm text-pretty text-muted-foreground">
          One face stands for 216 people. From the files of Halde Physiotherapy, 2023 to 2025, rounded to whole faces.
        </p>
      </div>
    </section>
  )
}
