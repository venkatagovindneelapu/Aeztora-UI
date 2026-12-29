"use client"

import * as React from "react"
import { CheckIcon, RotateCcwIcon } from "lucide-react"
import { AnimatePresence, motion, useInView } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { answers, question, tasks, type Answer } from "./data"
import { Month } from "./month"

export function FeaturesSelfCheck() {
  const [done, setDone] = React.useState(0)
  const [answer, setAnswer] = React.useState<Answer | null>(null)
  const calm = useReducedMotion()
  const list = React.useRef<HTMLOListElement>(null)
  const seen = useInView(list, { amount: 0.25 })

  const waiting = done === question && !answer
  const finished = done === tasks.length

  React.useEffect(() => {
    if (finished || waiting || (!seen && !calm)) return
    const timer = setTimeout(() => setDone(done + 1), calm ? 0 : 350 + tasks[done].seconds * 22)
    return () => clearTimeout(timer)
  }, [done, waiting, finished, seen, calm])

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-3xl">
          <h2 className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl">The end of the month asks you one question</h2>
          <p className="mt-4 max-w-lg text-pretty text-muted-foreground">Tallow keeps the books of small cafés. This is how it closes a February, played faster.</p>
        </div>
        <Button
          variant="outline"
          disabled={done === 0}
          onClick={() => {
            setAnswer(null)
            setDone(0)
          }}
        >
          <RotateCcwIcon data-icon="inline-start" />
          Play it again
        </Button>
      </div>

      <div className="mt-10 grid items-start gap-x-14 gap-y-10 sm:mt-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <ol ref={list} className="border-t">
          {tasks.map((task, index) => {
            const ticked = index < done
            const running = index === done
            const asks = running && waiting
            return (
              <li key={task.id} aria-current={running ? "step" : undefined} className="border-b">
                <div className={cn("grid grid-cols-[1.75rem_minmax(0,1fr)] items-center gap-x-3 py-3.5 transition-colors duration-300 sm:grid-cols-[2rem_minmax(0,1fr)_auto] sm:gap-x-4", !ticked && !running && "text-muted-foreground")}>
                  <span className={cn("grid size-6 place-items-center rounded-md border transition-colors sm:size-7", ticked && "border-primary bg-primary text-primary-foreground", asks && "border-warning bg-warning/15 text-warning")}>
                    {ticked ? (
                      <motion.span initial={calm ? false : { scale: 0.3 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 22 }}>
                        <CheckIcon aria-hidden className="size-4" />
                      </motion.span>
                    ) : asks ? (
                      <span aria-hidden className="font-semibold">?</span>
                    ) : running ? (
                      <Spinner className="size-3.5" />
                    ) : null}
                    <span className="sr-only">{ticked ? "Done: " : asks ? "Needs you: " : running ? "Running: " : "Waiting: "}</span>
                  </span>
                  <span className="font-heading text-lg font-medium tracking-tight sm:text-2xl">{task.text}</span>
                  <span className="text-sm text-muted-foreground tabular-nums max-sm:col-start-2 sm:text-right">
                    {ticked && (
                      <motion.span initial={calm ? false : { opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="inline-block">
                        {task.found || answer?.put}
                      </motion.span>
                    )}
                  </span>
                </div>

                <AnimatePresence initial={false}>
                  {asks && (
                    <motion.div initial={calm ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={calm ? undefined : { height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeOut" }} className="overflow-hidden">
                      <div role="status" className="pb-6 sm:pl-12">
                        <p className="max-w-lg text-pretty text-muted-foreground">€184.20 went to Kolberg Service on 14 February. There is no bill, and you never paid them before. What was it for?</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {answers.map((item) => (
                            <Button key={item.id} variant="outline" size="lg" onClick={() => setAnswer(item)}>
                              {item.label}
                            </Button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ol>
        <Month done={done} answer={answer} finished={finished} calm={calm} />
      </div>
    </section>
  )
}
