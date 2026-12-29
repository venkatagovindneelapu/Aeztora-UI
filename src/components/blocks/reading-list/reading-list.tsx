"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { BookCheckIcon, Undo2Icon } from "lucide-react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"

import { pack, pieces } from "./data"

/** The longer a piece takes, the larger its title. */
function sizeOf(minutes: number) {
  if (minutes < 7) return "text-xl sm:text-2xl"
  if (minutes < 13) return "text-2xl sm:text-3xl"
  if (minutes < 20) return "text-3xl sm:text-4xl"
  if (minutes < 30) return "text-4xl sm:text-5xl"
  return "text-4xl sm:text-6xl"
}

export function ReadingList() {
  const calm = useReducedMotion()
  const [minutes, setMinutes] = React.useState(35)
  const [read, setRead] = React.useState<string[]>([])
  const open = pieces.filter((piece) => !read.includes(piece.id))
  const picked = pack(open, minutes)
  const chosen = open.filter((piece) => picked.includes(piece.id))
  const list = [...chosen, ...open.filter((piece) => !picked.includes(piece.id))]
  const sum = chosen.reduce((total, piece) => total + piece.minutes, 0)
  const left = open.reduce((total, piece) => total + piece.minutes, 0)

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[22rem_minmax(0,1fr)]">
        <div className="lg:sticky lg:top-10 lg:self-start">
          <h2 className="font-heading text-3xl font-semibold tracking-tight">
            I have
            <span className="my-1 block text-8xl leading-none text-brand tabular-nums sm:text-9xl">{minutes}</span>
            minutes to read
          </h2>
          <Slider aria-label="Minutes to read" min={5} max={90} step={5} value={minutes} onValueChange={(value) => setMinutes(Number(value))} formatValue={(value) => `${value} minutes`} className="mt-8" />
          <div className="mt-5 flex gap-2">
            {[
              { name: "On the tram", value: 15 },
              { name: "Lunch", value: 35 },
              { name: "In bed", value: 60 },
            ].map((moment) => (
              <Button key={moment.name} variant="outline" aria-pressed={minutes === moment.value} onClick={() => setMinutes(moment.value)} className={cn(minutes === moment.value && "border-foreground dark:border-foreground")}>
                {moment.name}
              </Button>
            ))}
          </div>
          <p className="mt-8 border-t pt-4 text-sm text-muted-foreground" aria-live="polite">
            {chosen.length === 0 ? "Nothing on the list is that short." : chosen.length === 1 ? "One piece fits, and takes" : `${chosen.length} pieces fit, and take`}{" "}
            {chosen.length ? <span className="font-medium text-foreground">{sum} minutes.</span> : null} The whole list is{" "}
            <NumberTicker value={left} className="text-foreground" /> minutes long.
          </p>
          {read.length ? (
            <Button variant="ghost" className="mt-3 -ml-2.5" onClick={() => setRead(read.slice(0, -1))}>
              <Undo2Icon data-icon="inline-start" />
              Bring back {pieces.find((piece) => piece.id === read[read.length - 1])?.title}
            </Button>
          ) : null}
        </div>

        <ol className="min-w-0">
          <AnimatePresence initial={false} mode="popLayout">
            {list.map((piece, i) => {
              const fits = picked.includes(piece.id)
              const start = list.slice(0, i).reduce((total, other) => total + other.minutes, 0)
              return (
                <motion.li
                  key={piece.id}
                  layout={calm ? false : "position"}
                  exit={calm ? { opacity: 0 } : { opacity: 0, x: 60 }}
                  transition={{ type: "spring", duration: 0.55, bounce: 0.1 }}
                  className={cn("grid grid-cols-[3.25rem_minmax(0,1fr)_auto] items-start gap-x-3 border-t py-5 sm:grid-cols-[5rem_minmax(0,1fr)_auto] sm:gap-x-5", i === chosen.length && chosen.length > 0 && "border-foreground")}
                >
                  <p className={cn("pt-1 text-sm tabular-nums", fits ? "font-medium text-brand" : "text-muted-foreground")}>
                    {fits ? `${start} to ${start + piece.minutes}` : "Later"}
                  </p>
                  <div className="min-w-0">
                    <h3 className={cn("font-heading leading-[1.08] font-semibold tracking-tight text-balance", sizeOf(piece.minutes), !fits && "text-muted-foreground")}>
                      <a href="#read" className="underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50">
                        {piece.title}
                      </a>
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {piece.from}, {piece.minutes} minutes. {piece.why}.
                    </p>
                  </div>
                  <Button variant="ghost" size="icon-lg" aria-label={`${piece.title}: I have read it`} onClick={() => setRead([...read, piece.id])}>
                    <BookCheckIcon />
                  </Button>
                </motion.li>
              )
            })}
          </AnimatePresence>
        </ol>
      </div>
      {open.length === 0 ? <p className="mt-6 text-xl font-semibold">Everything is read. Go and look out of the window.</p> : null}
    </section>
  )
}
