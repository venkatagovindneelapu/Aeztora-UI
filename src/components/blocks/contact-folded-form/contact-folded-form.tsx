"use client"

import * as React from "react"
import { motion } from "motion/react"
import { ArrowRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { Button } from "@/components/ui/button"

import { BoatSketch } from "./boat-sketch"
import { empty, folds, missing, spine, type Answers } from "./data"
import { FoldFields } from "./fold-fields"

const LAST = folds.length - 1

/** A strip of paper in five folds. One lies open, the others keep their answer on the spine. */
export function ContactFoldedForm() {
  const [answers, setAnswers] = React.useState<Answers>({ ...empty, work: "It leaks" })
  const [open, setOpen] = React.useState(1)
  const [reached, setReached] = React.useState(1)
  const [problem, setProblem] = React.useState<ReturnType<typeof missing>>()
  const [sent, setSent] = React.useState(false)
  const calm = useReducedMotion()

  const next = (event: React.FormEvent) => {
    event.preventDefault()
    const found = missing(open, answers)
    setProblem(found)
    if (found) return
    if (open < LAST) {
      setOpen(open + 1)
      setReached(Math.max(reached, open + 1))
      return
    }
    // An earlier fold may have been emptied again: open that one first.
    const hole = folds.findIndex((_, step) => missing(step, answers))
    if (hole >= 0) {
      setOpen(hole)
      setProblem(missing(hole, answers))
      // This is a sample. Send the answers to your own server here.
    } else setSent(true)
  }

  return (
    <section aria-labelledby="contact-folded-title" className="w-full bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <h2 id="contact-folded-title" className="font-heading text-4xl leading-none font-semibold tracking-tight sm:text-6xl">
            {sent ? "Folded and on its way" : "Bring the boat"}
          </h2>
          <p role="status" className="max-w-sm text-sm text-pretty text-muted-foreground">
            {sent ? `Bram rings ${answers.name} before five. Kelp and Keel, Slipway 2.` : "Five folds, about two minutes. Bram reads it in the shed and rings you before five."}
          </p>
        </div>

        <form
          noValidate
          onSubmit={next}
          className="@container mt-10 shadow-raised"
        >
          <div className="flex border bg-card text-card-foreground max-lg:flex-col lg:h-128">
          {folds.map((fold, step) => {
            const on = step === open && !sent
            const done = step <= reached && (sent || step !== open) && !missing(step, answers)
            return (
              <div
                key={fold.id}
                className={cn(
                  "relative min-w-0 overflow-hidden transition-[flex-grow,background-color] duration-500 ease-in-out not-first:border-t motion-reduce:transition-none lg:basis-20 lg:not-first:border-t-0 lg:not-first:border-l",
                  on ? "lg:grow" : sent ? "lg:grow" : "lg:grow-0",
                  !on && (step % 2 ? "bg-muted/70" : "bg-muted/30")
                )}
              >
                {on ? (
                  <motion.div
                    initial={calm ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25, delay: 0.22 }}
                    className="flex h-full flex-col p-5 sm:p-8 lg:absolute lg:inset-y-0 lg:left-0 lg:w-[calc(100cqw-21rem)]"
                  >
                    <p className="text-sm text-muted-foreground tabular-nums">
                      {step + 1} of {folds.length}
                    </p>
                    <h3 className="mt-1 mb-7 font-heading text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">{fold.title}</h3>
                    <div className="grid flex-1 gap-x-12 lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)]">
                      <FoldFields
                        step={step}
                        answers={answers}
                        problem={problem}
                        onChange={(key, value) => {
                          setAnswers((now) => ({ ...now, [key]: value }))
                          setProblem(undefined)
                        }}
                      />
                      <BoatSketch answers={answers} className="max-lg:hidden lg:-mt-20 lg:-mb-16" />
                    </div>
                    <Button type="submit" size="lg" className="mt-8 h-11 w-fit px-5 text-base max-sm:w-full">
                      {step === LAST ? "Send it to the yard" : "Fold and go on"}
                      {step === LAST ? null : <ArrowRightIcon data-icon="inline-end" />}
                    </Button>
                  </motion.div>
                ) : (
                  <button
                    type="button"
                    disabled={sent || step > reached}
                    aria-label={`${fold.title} ${done ? spine(step, answers) : "Not answered yet"}`}
                    onClick={() => {
                      setOpen(step)
                      setProblem(undefined)
                    }}
                    className="flex size-full items-center gap-4 px-5 py-4 text-left outline-none enabled:hover:bg-foreground/5 focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset lg:items-end lg:px-0 lg:py-6 lg:[writing-mode:vertical-rl]"
                  >
                    <span className="text-sm text-muted-foreground tabular-nums lg:[writing-mode:horizontal-tb] lg:self-center">{step + 1}</span>
                    <span className={cn("min-w-0 truncate lg:my-0 lg:self-center", done ? "font-heading text-2xl font-semibold tracking-tight lg:text-3xl" : "text-base text-muted-foreground")}>
                      {done ? spine(step, answers) : fold.title}
                    </span>
                  </button>
                )}
              </div>
            )
          })}
          </div>
        </form>
        {sent ? (
          <Button
            variant="outline"
            size="lg"
            className="mt-5 px-4"
            onClick={() => {
              setAnswers(empty)
              setSent(false)
              setOpen(0)
              setReached(0)
            }}
          >
            Start a new one
          </Button>
        ) : null}
      </div>
    </section>
  )
}
