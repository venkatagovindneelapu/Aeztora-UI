"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { compare, seats, write, type Seat } from "./data"
import { SeatPicker } from "./seat-picker"

export function ComparisonInWords() {
  const [left, setLeft] = React.useState(seats[0])
  const [right, setRight] = React.useState(seats[2])
  const calm = useReducedMotion()
  const { differ, same } = compare(left, right)

  /** Choosing the seat that already stands on the other side makes them change places. */
  function pick(side: "left" | "right", seat: Seat) {
    if (side === "left") {
      if (seat.id === right.id) setRight(left)
      setLeft(seat)
    } else {
      if (seat.id === left.id) setLeft(right)
      setRight(seat)
    }
  }

  return (
    <section
      aria-labelledby="comparison-in-words-title"
      className="w-full overflow-hidden bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          id="comparison-in-words-title"
          className="mx-auto max-w-2xl text-center font-heading text-3xl font-semibold tracking-tight text-balance sm:text-5xl"
        >
          Only what is different, in words you can picture
        </h2>

        <div className="mt-10 grid grid-cols-2 items-start gap-x-4 gap-y-12 sm:mt-14 sm:gap-x-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-x-10">
          <SeatPicker side="left" seat={left} onPick={(seat) => pick("left", seat)} />
          <div aria-live="polite" className="max-lg:order-last max-lg:col-span-2">
            <ul>
              <AnimatePresence mode="popLayout" initial={false}>
                {differ.map(({ rule, side, words, gap }) => {
                  const winner = side === "left" ? left : right
                  const loser = side === "left" ? right : left
                  return (
                    <motion.li
                      key={rule.id}
                      layout={calm ? false : "position"}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: calm ? 0 : 0.3 }}
                      className="border-b py-4 first:pt-0 lg:py-5 lg:first:pt-1 last:border-b-0"
                    >
                      <motion.div
                        key={side}
                        initial={calm ? false : { opacity: 0, x: side === "left" ? 40 : -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
                        className={cn("flex items-end gap-x-5", side === "right" && "flex-row-reverse text-right")}
                      >
                        <p className="shrink-0 text-3xl leading-none font-semibold tracking-tight sm:text-5xl lg:text-[3.4rem]">{rule.good.word}</p>
                        <p className="text-sm leading-snug text-pretty text-muted-foreground">
                          <span className="block font-medium text-foreground">
                            {winner.name} by {write(gap, rule.unit)}
                          </span>
                          {words}
                          <span className="sr-only">
                            , {write(winner[rule.id], rule.unit)} against {write(loser[rule.id], rule.unit)}
                          </span>
                        </p>
                      </motion.div>
                    </motion.li>
                  )
                })}
              </AnimatePresence>
            </ul>
            <p className="mt-2 border-t-2 border-foreground pt-4 text-center text-sm text-muted-foreground">
              {same.length ? (
                <>
                  <span className="font-medium text-foreground">No difference:</span>{" "}
                  {same.map(({ rule }) => `${rule.same.toLowerCase()}, ${write(left[rule.id], rule.unit)}`).join("; ")}
                </>
              ) : (
                "These two differ in everything we measured."
              )}
            </p>
          </div>
          <SeatPicker side="right" seat={right} onPick={(seat) => pick("right", seat)} />
        </div>
      </div>
    </section>
  )
}
