"use client"

import * as React from "react"
import { ArrowRightIcon, PauseIcon, PlayIcon } from "lucide-react"
import { animate, motion, useInView, useMotionValue } from "motion/react"

import { Button } from "@/components/ui/button"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { END, moments, nextEvent, START } from "./data"

/** Seconds each headline stays. */
const HOLD = 5
const place = (at: number) => (at - START) / (END - START)
const last = moments.length - 1

/** One story as a line of times. A marker walks along it and brings the headline of each moment with it. */
export function NewsTicker() {
  const root = React.useRef<HTMLElement>(null)
  const inView = useInView(root)
  const calm = useReducedMotion()
  const [index, setIndex] = React.useState(last)
  const [paused, setPaused] = React.useState(false)
  const [held, setHeld] = React.useState(false)
  const position = useMotionValue(place(moments[last].at))
  const playing = !paused && !held && !calm && inView

  React.useEffect(() => {
    if (!playing) return
    if (index === last) {
      const timer = setTimeout(() => {
        position.jump(place(moments[0].at))
        setIndex(0)
      }, HOLD * 1000)
      return () => clearTimeout(timer)
    }
    const walk = animate(position, place(moments[index + 1].at), {
      duration: HOLD,
      ease: "linear",
      onComplete: () => setIndex(index + 1),
    })
    return () => walk.stop()
  }, [playing, index, position])

  const choose = (next: number) => {
    setPaused(true)
    setIndex(next)
    animate(position, place(moments[next].at), {
      type: "spring",
      duration: calm ? 0 : 0.5,
      bounce: 0,
    })
  }

  return (
    <section
      ref={root}
      aria-label="Developing story"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      className="w-full bg-background text-foreground"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-x-8 gap-y-3 border-b py-4 lg:grid-cols-[9.5rem_minmax(0,1fr)_auto] lg:items-center">
          <div className="flex items-center justify-between gap-4 lg:block">
            <p className="flex items-center gap-2 text-sm font-semibold text-brand">
              <span aria-hidden className="size-2 rounded-full bg-brand motion-safe:animate-pulse" />
              Developing
            </p>
            <p className="text-sm text-muted-foreground lg:mt-0.5">Storm Isolde</p>
          </div>

          <div className="min-w-0">
            <a
              href="#live"
              className="group grid outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {/* All headlines share one cell, so the strip never changes its height. */}
              {moments.map((moment, i) => (
                <span
                  key={moment.time}
                  aria-hidden={i !== index}
                  className={cn(
                    "col-start-1 row-start-1 flex items-baseline gap-3 font-heading text-xl leading-7 font-medium transition duration-300 motion-reduce:transition-none sm:text-2xl",
                    i === index
                      ? "opacity-100"
                      : i < index
                        ? "invisible -translate-y-2 opacity-0"
                        : "invisible translate-y-2 opacity-0"
                  )}
                >
                  <span className="text-brand tabular-nums">{moment.time}</span>
                  <span className="text-pretty underline-offset-4 group-hover:underline">
                    {moment.headline}
                  </span>
                </span>
              ))}
            </a>

            <div className="relative mt-2 h-9">
              <div aria-hidden className="absolute inset-x-0 top-2 h-px bg-border">
                <motion.div
                  className="h-0.5 origin-left bg-brand"
                  style={{ scaleX: position }}
                />
              </div>
              {moments.map((moment, i) => (
                <button
                  key={moment.time}
                  type="button"
                  aria-pressed={i === index}
                  aria-label={`${moment.time}, ${moment.headline}`}
                  onClick={() => choose(i)}
                  style={{ left: `${place(moment.at) * 100}%` }}
                  className="group absolute -top-1 flex h-10 w-12 -translate-x-1/2 flex-col items-center pt-1.5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span
                    aria-hidden
                    className={cn(
                      "size-3 rounded-full border-2 border-background transition-[scale,background-color] duration-200 motion-reduce:transition-none",
                      i <= index ? "bg-brand" : "bg-muted-foreground/60",
                      i === index ? "scale-125" : "group-hover:scale-125"
                    )}
                  />
                  <span
                    className={cn(
                      "mt-1 text-xs tabular-nums",
                      i === index ? "font-medium text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {moment.time}
                  </span>
                </button>
              ))}
              <div className="absolute top-0 right-0 flex flex-col items-end text-xs text-muted-foreground">
                <span aria-hidden className="mt-0.5 h-3 w-px bg-foreground" />
                <span className="mt-1 whitespace-nowrap tabular-nums">
                  <span className="max-sm:hidden">{nextEvent.label} </span>
                  {nextEvent.time}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="icon"
              aria-label={paused || calm ? "Play the headlines" : "Pause the headlines"}
              onClick={() => setPaused((now) => !now)}
              disabled={calm}
            >
              {paused || calm ? <PlayIcon /> : <PauseIcon />}
            </Button>
            <Button nativeButton={false} render={<a href="#live" />} variant="outline">
              Follow it live
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
