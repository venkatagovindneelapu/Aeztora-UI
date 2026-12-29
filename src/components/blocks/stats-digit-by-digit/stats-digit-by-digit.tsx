"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import { parts } from "./data"

export function StatsDigitByDigit() {
  const [open, setOpen] = React.useState(0)
  const calm = useReducedMotion()
  const part = parts[open]

  return (
    <section
      aria-labelledby="stats-digit-by-digit-title"
      className="w-full overflow-hidden bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <h2 id="stats-digit-by-digit-title" className="font-heading text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
            4,827 things work again because of two people
          </h2>
          <p className="text-sm text-muted-foreground">Every digit has its own story. Press one.</p>
        </div>

        <div role="group" aria-label="4,827, digit by digit" className="mt-6 flex items-stretch sm:mt-8">
          {parts.map((item, index) => (
            <React.Fragment key={item.digit}>
              <button
                type="button"
                aria-pressed={open === index}
                aria-label={`${item.worth} ${item.name}`}
                onClick={() => setOpen(index)}
                className="group flex min-w-0 flex-1 flex-col text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <motion.span
                  aria-hidden
                  initial={false}
                  animate={{ y: open === index ? 0 : "4%" }}
                  transition={calm ? { duration: 0 } : { type: "spring", duration: 0.5, bounce: 0.3 }}
                  className={cn(
                    "block text-center text-[clamp(7.25rem,33vw,26rem)] leading-[0.86] font-semibold tracking-[-0.04em] transition-colors duration-200",
                    open === index ? "text-foreground" : "text-foreground/20 group-hover:text-foreground/45"
                  )}
                >
                  {item.digit}
                </motion.span>
                <span className="relative mt-4 block border-t pt-3 sm:mt-6">
                  {open === index ? (
                    <motion.span
                      layoutId="stats-digit-by-digit-mark"
                      transition={calm ? { duration: 0 } : { type: "spring", duration: 0.5, bounce: 0.15 }}
                      className="absolute inset-x-0 -top-px h-1 bg-brand"
                    />
                  ) : null}
                  <span className={cn("block text-xs sm:text-sm", open === index ? "font-medium" : "text-muted-foreground")}>{item.place}</span>
                </span>
              </button>
              {index === 0 ? (
                <span aria-hidden className="flex w-[7%] flex-col text-foreground/20">
                  <span className="block text-center text-[clamp(7.25rem,33vw,26rem)] leading-[0.86] font-semibold tracking-[-0.04em]">
                    <span className="-ml-[0.09em]">,</span>
                  </span>
                  <span className="mt-4 block flex-1 border-t sm:mt-6" />
                </span>
              ) : null}
            </React.Fragment>
          ))}
        </div>

        <div aria-live="polite" className="mt-10 grid sm:mt-12">
          <AnimatePresence initial={false}>
            <motion.div
              key={part.digit}
              initial={calm ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={calm ? undefined : { opacity: 0, transition: { duration: 0.1 } }}
              transition={{ duration: 0.3 }}
              className="col-start-1 row-start-1 grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_20rem]"
            >
              <p className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                <span className="block tabular-nums">{part.worth}</span>
                <span className="block">{part.name}</span>
              </p>
              <div>
                <p className="min-h-21 max-w-lg text-lg text-pretty text-muted-foreground">{part.text}</p>
                <dl className="mt-6 grid grid-cols-3 gap-4 border-t pt-4">
                  {part.facts.map((fact) => (
                    <div key={fact.label} className="flex flex-col-reverse justify-end">
                      <dt className="text-sm text-pretty text-muted-foreground">{fact.label}</dt>
                      <dd className="text-xl font-semibold tabular-nums">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={samplePhoto(part.photo)} alt={part.alt} className="aspect-3/2 w-full rounded-xl border object-cover" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
