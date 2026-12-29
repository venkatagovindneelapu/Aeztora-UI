"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowRightIcon, CheckIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { questions } from "./data"

/** The scale is the banner. After an answer the same seven cells show what everyone else said. */
export function BannerOneQuestion() {
  const calm = useReducedMotion()
  const title = React.useId()
  const cells = React.useRef<HTMLDivElement>(null)
  const [open, setOpen] = React.useState(true)
  const [step, setStep] = React.useState(0)
  const [given, setGiven] = React.useState<(number | null)[]>(questions.map(() => null))
  const question = questions[step]
  const mine = given[step]
  const counts = question.answers.map((count, index) => count + (index === mine ? 1 : 0))
  const all = counts.reduce((sum, count) => sum + count, 0)
  const most = Math.max(...counts)
  const last = step === questions.length - 1

  if (!open) return null

  const answer = (value: number | null) => setGiven(given.map((old, index) => (index === step ? value : old)))

  return (
    <section aria-label="One question" className="w-full border-b bg-background text-foreground">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-4 sm:px-6 lg:px-8">
        <AnimatePresence initial={false} mode="wait">
          <motion.h2
            key={question.id}
            id={title}
            initial={{ opacity: 0, x: calm ? 0 : 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: calm ? 0 : -24 }}
            transition={{ duration: calm ? 0 : 0.18 }}
            className="min-w-0 flex-1 basis-60 font-heading text-xl font-semibold tracking-tight text-balance sm:text-2xl"
          >
            {question.title}
          </motion.h2>
        </AnimatePresence>
        <div className="flex min-h-8 items-center gap-2 text-sm max-sm:w-full">
          {mine === null ? (
            <span className="text-muted-foreground tabular-nums">
              Question {step + 1} of {questions.length}
            </span>
          ) : (
            <>
              <Button variant="ghost" onClick={() => answer(null)}>
                Change
              </Button>
              {last ? (
                <span className="flex items-center gap-1.5 font-medium">
                  <CheckIcon className="size-4 text-success" />
                  That was all, thank you
                </span>
              ) : (
                <Button
                  onClick={() => {
                    setStep(step + 1)
                    requestAnimationFrame(() => cells.current?.querySelector("button")?.focus())
                  }}
                >
                  Next question
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
              )}
            </>
          )}
          <Button variant="ghost" size="icon" aria-label="Close" className="max-sm:ml-auto" onClick={() => setOpen(false)}>
            <XIcon />
          </Button>
        </div>
      </div>

      <div ref={cells} role="group" aria-labelledby={title} className="grid h-52 grid-cols-7 gap-px border-t bg-border sm:h-64">
        {counts.map((count, index) => {
          const chosen = mine === index
          const share = Math.round((count / all) * 100)
          return (
            <button
              key={index}
              type="button"
              aria-pressed={chosen}
              aria-label={mine === null ? `${index + 1} of 7` : `${index + 1} of 7, chosen by ${share} percent`}
              onClick={() => answer(index)}
              className="group relative overflow-hidden bg-background text-left outline-none focus-visible:z-10 focus-visible:ring-3 focus-visible:ring-ring"
            >
              {/* The number rides on its bar. Before an answer the bars are a staircase from bad to good. */}
              <motion.span
                aria-hidden
                initial={false}
                animate={{ y: `${(1 - (mine === null ? 0.23 + index * 0.06 : Math.max(0.03, (count / most) * 0.6))) * 100}%` }}
                transition={calm ? { duration: 0 } : { type: "spring", duration: 0.7, bounce: 0.18, delay: mine === null ? 0 : Math.abs(index - mine) * 0.045 }}
                className="absolute inset-0"
              >
                <span className={cn("absolute inset-0 transition-colors duration-200", chosen ? "bg-brand" : mine === null ? "bg-foreground/10 group-hover:bg-brand" : "bg-foreground/14")} />
                <span className="absolute bottom-full left-2 pb-1.5 font-heading text-3xl leading-none font-semibold tracking-tight tabular-nums sm:left-4 sm:pb-3 sm:text-6xl">{index + 1}</span>
              </motion.span>
              {/* The words stand on the low bars. The shares hang from the top, where no bar reaches. */}
              <span
                className={cn(
                  "absolute right-1 left-2 text-xs leading-4 tabular-nums sm:left-4 sm:text-sm",
                  mine === null ? "bottom-2 transition-colors group-hover:text-brand-foreground sm:bottom-3" : "top-2 text-muted-foreground sm:top-3",
                  chosen && "font-semibold text-foreground"
                )}
              >
                {mine !== null ? `${share}%` : index === 0 ? question.low : index === 6 ? question.high : null}
              </span>
            </button>
          )
        })}
      </div>
      <p role="status" className="sr-only">
        {mine === null ? "" : `You chose ${mine + 1}. ${all.toLocaleString("en-US")} people answered.`}
      </p>
    </section>
  )
}
