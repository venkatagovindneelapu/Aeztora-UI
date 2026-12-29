"use client"

import * as React from "react"
import { useInView } from "motion/react"
import { PauseIcon, PlayIcon, RotateCcwIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { text } from "./data"
import { Keyboard } from "./keyboard"
import { PaperSheet } from "./paper-sheet"

/** A letter from a customer, typed while you watch. Or type it yourself: every key is the right one. */
export function TestimonialTyped() {
  const [count, setCount] = React.useState(287)
  const [running, setRunning] = React.useState(true)
  const machine = React.useRef<HTMLDivElement>(null)
  const inView = useInView(machine, { amount: 0.4 })
  const calm = useReducedMotion()
  const typed = calm ? text.length : count
  const finished = typed >= text.length
  const active = running && inView && !finished
  const next = text[typed]
  const last = text[typed - 1] ?? ""

  React.useEffect(() => {
    if (!active) return
    // A new line takes longer, and a full stop is a short thought.
    const wait = last === "\n" ? 420 : last === "." ? 380 : last === "," ? 200 : 62 + ((typed * 37) % 60)
    const timer = setTimeout(() => setCount((now) => Math.min(text.length, now + 1)), wait)
    return () => clearTimeout(timer)
  }, [active, typed, last])

  const strike = () => {
    setRunning(false)
    setCount((now) => Math.min(text.length, now + (text[now] === "\n" ? 2 : 1)))
  }

  return (
    <section aria-labelledby="typed-title" className="relative w-full overflow-x-clip py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-x-12 gap-y-8 px-4 sm:px-6 lg:grid-cols-[19rem_minmax(0,1fr)] lg:px-8">
        <div className="flex flex-col items-start lg:pb-2">
          <h2 id="typed-title" className="font-heading text-4xl font-semibold tracking-[-0.03em] text-balance sm:text-5xl">
            She types her reviews
          </h2>
          <p className="mt-4 max-w-sm text-muted-foreground">This one came by post in October. We kept her line breaks. Watch it, or put your hands on the keys.</p>
          <div className="mt-6">
            {finished ? (
              <Button
                variant="outline"
                onClick={() => {
                  setCount(0)
                  setRunning(true)
                }}
              >
                <RotateCcwIcon data-icon="inline-start" />
                New sheet
              </Button>
            ) : (
              <Button variant="outline" onClick={() => setRunning(!running)}>
                {running ? <PauseIcon data-icon="inline-start" /> : <PlayIcon data-icon="inline-start" />}
                {running ? "Stop typing" : "Let it type"}
              </Button>
            )}
          </div>
          <p className="mt-auto hidden w-full border-t pt-4 text-sm text-muted-foreground lg:block">
            <span className="block font-heading text-5xl font-semibold tracking-tight text-foreground tabular-nums">3,328</span>
            <span className="mt-1 block">Sundays since the first letter, give or take one</span>
          </p>
        </div>
        <blockquote className="sr-only">{text} Dorothea Winslow, Ludlow, customer since 1998.</blockquote>

        <div ref={machine} className="min-w-0">
          <div className="relative -mx-4 h-76 overflow-clip sm:mx-0 sm:h-128">
            <PaperSheet typed={typed} finished={finished} />
            {finished ? null : <span aria-hidden className="absolute bottom-0 left-1/2 z-1 h-3 w-[2px] -translate-x-1/2 bg-brand" />}
          </div>

          {/* The roller, and the machine below it. */}
          <div aria-hidden className="relative z-1 mx-auto flex h-9 items-center sm:h-11">
            <span className="h-7 w-5 rounded-l-lg border border-r-0 bg-secondary sm:w-8" />
            <span className="h-full flex-1 border bg-muted shadow-raised" />
            <span className="h-7 w-5 rounded-r-lg border border-l-0 bg-secondary sm:w-8" />
          </div>
          <div className="relative z-1 mx-auto w-[calc(100%-1.5rem)] border border-t-0 bg-muted px-2 pt-5 pb-5 shadow-raised sm:w-[calc(100%-4rem)] sm:px-6 sm:pt-7 sm:pb-7">
            <Keyboard pressed={last} onType={strike} />
            <button
              type="button"
              disabled={finished}
              onClick={strike}
              onKeyDown={(event) => {
                if (event.key.length !== 1 || event.key === " " || event.metaKey || event.ctrlKey || event.altKey) return
                event.preventDefault()
                strike()
              }}
              className="mx-auto mt-2.5 block h-10 w-3/4 cursor-pointer rounded-lg border bg-card text-sm text-muted-foreground shadow-control outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring active:translate-y-0.5 active:shadow-none disabled:cursor-default disabled:hover:bg-card sm:h-11 sm:w-3/5"
            >
              {finished ? "The letter is done" : next === "\n" ? "Press for a new line" : "Press any key to type"}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
