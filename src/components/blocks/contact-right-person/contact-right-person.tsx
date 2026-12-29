"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { cn } from "@/lib/utils"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { topics } from "./data"
import { PersonCard } from "./person-card"

export function ContactRightPerson() {
  const [picked, setPicked] = React.useState("play")
  const calm = useReducedMotion()
  const at = Math.max(0, topics.findIndex((topic) => topic.id === picked))
  const topic = topics[at]
  const arrive = {
    initial: { opacity: 0, x: calm ? 0 : -20 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: calm ? 0 : 0.3, ease: "easeOut" as const },
  }

  return (
    <section
      aria-labelledby="contact-right-person-title"
      className="w-full bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2 border-b pb-5">
          <h2 id="contact-right-person-title" className="font-heading text-lg font-medium sm:text-xl">
            Who at Tessel Street Theatre can help me?
          </h2>
          <p className="text-sm text-muted-foreground">Six people. No form, no ticket number.</p>
        </div>

        <div className="grid items-start gap-x-0 pt-6 lg:grid-cols-[minmax(0,1fr)_26rem] lg:pt-10">
            <ul className="min-w-0">
              {topics.map((item) => {
                const on = item.id === picked
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setPicked(item.id)}
                      className={cn(
                        "flex w-full items-center gap-6 py-1.5 text-left text-[1.7rem] leading-tight font-semibold tracking-[-0.04em] transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:py-2 sm:text-5xl xl:text-6xl",
                        on ? "text-foreground" : "text-muted-foreground/75 hover:text-foreground"
                      )}
                    >
                      {item.say}
                      {/* A line from the sentence to the person */}
                      <span
                        aria-hidden
                        className={cn(
                          "h-0.5 flex-1 origin-left bg-brand transition-transform duration-300 max-lg:hidden motion-reduce:transition-none",
                          !on && "scale-x-0 duration-0"
                        )}
                      />
                    </button>
                    {on ? (
                      <motion.div {...arrive} className="mt-3 mb-6 lg:hidden">
                        <PersonCard topic={item} />
                      </motion.div>
                    ) : null}
                  </li>
                )
              })}
            </ul>
          <div aria-live="polite" className="max-lg:hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={topic.id} {...arrive} exit={{ opacity: 0, transition: { duration: 0.1 } }}>
                <PersonCard topic={topic} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
