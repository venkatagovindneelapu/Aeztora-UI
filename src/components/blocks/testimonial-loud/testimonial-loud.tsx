"use client"

import * as React from "react"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { facePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import { quotes } from "./data"

/** Each quote has its own ground. The change is a cut: no fade, no slide. */
const grounds = [
  { field: "bg-brand text-brand-foreground", bar: "bg-brand-foreground text-brand" },
  { field: "bg-foreground text-background", bar: "bg-background text-foreground" },
  { field: "bg-background text-foreground", bar: "bg-brand text-brand-foreground" },
  { field: "bg-muted text-foreground", bar: "bg-foreground text-background" },
]

const arrow =
  "grid size-14 cursor-pointer place-items-center border-2 border-current outline-none focus-visible:ring-3 focus-visible:ring-current focus-visible:ring-offset-2 focus-visible:ring-offset-transparent active:translate-y-0.5 sm:size-16"

export function TestimonialLoud() {
  const [at, setAt] = React.useState(0)
  const quote = quotes[at]
  const ground = grounds[at % grounds.length]
  const go = (step: number) => setAt((now) => (now + step + quotes.length) % quotes.length)

  return (
    <section
      aria-label="What clients say"
      aria-roledescription="carousel"
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") go(1)
        if (event.key === "ArrowLeft") go(-1)
      }}
      className={cn("w-full border-y", ground.field)}
    >
      <figure aria-live="polite" className="flex min-h-[44rem] flex-col justify-between gap-12 px-4 py-10 sm:px-6 sm:py-14 lg:min-h-[46rem]">
        <blockquote className="font-heading text-[clamp(2.4rem,7.1vw,7.5rem)] leading-[1.24] font-semibold tracking-[-0.035em] text-pretty">
          {quote.before}{" "}
          <span className={cn("box-decoration-clone px-[0.14em]", ground.bar)}>{quote.loud}</span> {quote.after}
        </blockquote>

        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <figcaption className="flex items-end gap-4">
            <img src={facePhoto(quote.name)} alt="" className="size-24 object-cover contrast-125 grayscale sm:size-32" />
            <span className="text-lg leading-snug">
              <span className="block font-semibold">{quote.name}</span>
              <span className="block">{quote.role}</span>
              <span className="block">{quote.jobs}</span>
            </span>
          </figcaption>
          <div className="flex items-center gap-3">
            <span className="mr-3 font-heading text-3xl font-semibold tabular-nums">
              {at + 1}/{quotes.length}
            </span>
            <button type="button" aria-label="Previous quote" onClick={() => go(-1)} className={arrow}>
              <ArrowLeftIcon className="size-7" />
            </button>
            <button type="button" aria-label="Next quote" onClick={() => go(1)} className={arrow}>
              <ArrowRightIcon className="size-7" />
            </button>
          </div>
        </div>
      </figure>
    </section>
  )
}
