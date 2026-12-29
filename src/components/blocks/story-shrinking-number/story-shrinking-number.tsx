"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import { counts, most } from "./data"

export function StoryShrinkingNumber() {
  const [open, setOpen] = React.useState(2)
  const calm = useReducedMotion()
  const item = counts[open]

  return (
    <section aria-labelledby="story-shrinking-number-title" className="w-full overflow-hidden bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8">
      <div className="@container mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <h2 id="story-shrinking-number-title" className="max-w-xl font-heading text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            How a dripping kettle went quiet
          </h2>
          <p className="max-w-xs text-sm text-pretty text-muted-foreground">
            Calls a month to Marram Kettles. Every number is printed as large as it is, so the last one is hard to see.
          </p>
        </div>

        <div role="group" aria-label="Calls a month" className="mt-10 flex flex-col @4xl:mt-6 @4xl:flex-row @4xl:items-end">
          {counts.map((count, index) => {
            const on = index === open
            return (
              <button
                key={count.month}
                type="button"
                aria-pressed={on}
                aria-label={`${count.month}, ${count.calls} calls`}
                onClick={() => setOpen(index)}
                style={{ "--share": count.calls / most } as React.CSSProperties}
                className={cn(
                  "group relative flex min-h-11 items-end gap-4 border-b outline-none focus-visible:z-1 focus-visible:ring-3 focus-visible:ring-ring/50",
                  "@4xl:min-w-32 @4xl:flex-col @4xl:items-start @4xl:gap-0 @4xl:border-b-0",
                  index < 3 && "@4xl:min-w-0 @4xl:pr-6"
                )}
              >
                <motion.span
                  initial={calm ? false : { scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ type: "spring", duration: 0.9, bounce: 0.18, delay: index * 0.09 }}
                  className={cn(
                    "block origin-bottom font-heading font-semibold tracking-[-0.06em] tabular-nums transition-colors duration-200",
                    "text-[calc(40cqw*var(--share))] max-@4xl:pb-[0.03em] @4xl:text-[calc(21.5cqw*var(--share))]",
                    "leading-[0.74]",
                    on ? "text-brand" : "text-foreground/85 group-hover:text-foreground"
                  )}
                >
                  {count.calls}
                </motion.span>
                <span className={cn("flex gap-x-2 text-left text-sm max-@4xl:ml-auto max-@4xl:w-32 max-@4xl:pb-2 @4xl:mt-3 @4xl:w-full @4xl:border-t-2 @4xl:pt-2.5", on ? "@4xl:border-brand" : "@4xl:border-foreground/25")}>
                  <span className={cn("font-medium", !on && "text-muted-foreground group-hover:text-foreground")}>{count.month}</span>
                  <span className="text-muted-foreground tabular-nums">{count.calls}</span>
                </span>
              </button>
            )
          })}
        </div>

        <div aria-live="polite" className="mt-10 grid gap-x-12 gap-y-6 @4xl:mt-14 @4xl:grid-cols-[1fr_1fr_18rem] @4xl:items-start">
          <h3 className="font-heading text-2xl font-semibold tracking-tight text-balance @4xl:text-4xl">{item.title}</h3>
          <div className="min-h-36">
            <p className="text-pretty text-muted-foreground @4xl:text-lg">{item.did}</p>
            <p className="mt-4 text-sm">
              <span className="text-muted-foreground">It cost </span>
              <span className="font-medium">{item.cost}</span>
            </p>
          </div>
          <div className="relative aspect-4/3 overflow-hidden rounded-lg border bg-muted max-@4xl:order-first">
            <AnimatePresence initial={false}>
              {/* Sample photos. Put your own in their place. */}
              <motion.img
                key={item.photo}
                src={samplePhoto(item.photo)}
                alt={item.alt}
                initial={calm ? false : { opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0 size-full object-cover"
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
