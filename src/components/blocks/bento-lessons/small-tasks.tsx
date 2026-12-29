"use client"

import * as React from "react"
import { RotateCcwIcon } from "lucide-react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"
import { Lesson } from "./lesson"

type Task = { done: boolean; onDone: () => void; className?: string }
const focus = "outline-none focus-visible:z-10 focus-visible:ring-3 focus-visible:ring-ring"

export function Fractions({ done, onDone, className }: Task) {
  const [eaten, setEaten] = React.useState([0, 1])
  return (
    <Lesson subject="Fractions" task="Colour in three quarters" done={done} className={className}>
      <div className="grid grid-cols-4 gap-1">
        {Array.from({ length: 12 }, (_, i) => {
          const on = eaten.includes(i)
          return (
            <button
              key={i}
              type="button"
              aria-pressed={on}
              aria-label={`Piece ${i + 1} of 12`}
              onClick={() => {
                const next = on ? eaten.filter((piece) => piece !== i) : [...eaten, i]
                setEaten(next)
                if (next.length === 9) onDone()
              }}
              className={cn("aspect-[1.25] border-2 border-foreground/70 transition-colors", focus, on ? "bg-chart-2" : "bg-card hover:bg-muted")}
            />
          )
        })}
      </div>
      <p aria-live="polite" className="mt-3 text-sm text-muted-foreground"><span className="font-medium text-foreground tabular-nums">{eaten.length} of 12</span> pieces</p>
    </Lesson>
  )
}

const sums = [
  { sum: "7 × 8", answer: 56, choices: [54, 56, 63] },
  { sum: "6 × 9", answer: 54, choices: [54, 45, 56] },
  { sum: "12 × 4", answer: 48, choices: [44, 52, 48] },
]

export function Times({ done, onDone, className }: Task) {
  const [round, setRound] = React.useState(0)
  const [wrong, setWrong] = React.useState<number | null>(null)
  const { sum, answer, choices } = sums[round % sums.length]
  return (
    <Lesson subject="Times tables" task="Three in a row" done={done} className={className}>
      <p aria-live="polite" className="my-auto font-heading text-5xl font-semibold tracking-tight whitespace-nowrap tabular-nums">{sum}</p>
      <div className="grid grid-cols-3 gap-1.5">
        {choices.map((choice) => (
          <Button
            key={choice}
            variant="outline"
            className={cn("h-11 bg-card text-base tabular-nums", wrong === choice && "border-destructive text-destructive line-through")}
            onClick={() => {
              if (choice !== answer) return setWrong(choice)
              setWrong(null)
              if (round === 2) onDone()
              setRound(round + 1)
            }}
          >
            {choice}
          </Button>
        ))}
      </div>
      <div className="mt-3 flex gap-1.5" role="img" aria-label={`${Math.min(3, round)} of 3 right`}>
        {[0, 1, 2].map((i) => <span key={i} className={cn("h-1.5 flex-1 transition-colors", i < round ? "bg-success" : "bg-foreground/15")} />)}
      </div>
    </Lesson>
  )
}

const WORD = "HARBOUR"
const mixed = ["O", "R", "B", "H", "A", "U", "R"]

export function Spelling({ done, onDone, className }: Task) {
  const [used, setUsed] = React.useState<number[]>([3, 4])
  const [shake, setShake] = React.useState({ at: -1, times: 0 })
  return (
    <Lesson subject="Spelling" task="Where do the boats sleep?" done={done} className={className}>
      <div className="flex flex-1 items-stretch gap-4">
        {/* Sample photo. Put your own in its place. */}
        <img src={samplePhoto("harbour")} alt="Old sailing boats along a town quay" className="hidden w-36 border-4 border-card object-cover shadow-raised sm:block" />
        <div className="flex min-w-0 flex-1 flex-col justify-end gap-4">
          <div className="grid grid-cols-7 gap-1" aria-label={`Your word so far: ${used.map((i) => mixed[i]).join("") || "nothing yet"}`} role="img">
            {[...WORD].map((_, i) => (
              <span key={i} className="grid h-11 place-items-center border-b-2 border-foreground font-heading text-2xl font-semibold">
                {used[i] !== undefined && <motion.span layoutId={`letter-${used[i]}`} transition={{ type: "spring", stiffness: 500, damping: 34 }}>{mixed[used[i]]}</motion.span>}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {mixed.map((letter, i) => {
              const gone = used.includes(i)
              return (
                <motion.button
                  key={i}
                  type="button"
                  disabled={gone}
                  aria-label={`Letter ${letter}`}
                  animate={shake.at === i ? { x: [0, -5, 5, -3, 0] } : { x: 0 }}
                  transition={{ duration: 0.28 }}
                  onClick={() => {
                    if (WORD[used.length] !== letter) return setShake({ at: i, times: shake.times + 1 })
                    setShake({ at: -1, times: 0 })
                    const next = [...used, i]
                    setUsed(next)
                    if (next.length === WORD.length) onDone()
                  }}
                  className={cn("h-11 rounded-md border bg-card font-heading text-lg font-semibold shadow-control transition-colors", focus, gone ? "border-dashed bg-transparent shadow-none" : "hover:bg-muted", shake.at === i && "border-destructive")}
                >
                  {!gone && <motion.span layoutId={`letter-${i}`} className="inline-block">{letter}</motion.span>}
                </motion.button>
              )
            })}
          </div>
        </div>
      </div>
    </Lesson>
  )
}

const coins = [100, 50, 25, 10, 5]
const PRICE = 135

export function Money({ done, onDone, className }: Task) {
  const [paid, setPaid] = React.useState<number[]>([100])
  const total = paid.reduce((sum, coin) => sum + coin, 0)
  return (
    <Lesson subject="Money" task="An apple costs $1.35. Pay exactly" done={done} className={className}>
      <div className="my-auto flex items-end justify-between gap-2">
        <p aria-live="polite" className={cn("font-heading text-5xl font-semibold tracking-tight tabular-nums", total > PRICE && "text-destructive")}>{(total / 100).toFixed(2)}</p>
        <Button size="icon" variant="ghost" aria-label="Take the coins back" onClick={() => setPaid([])}><RotateCcwIcon /></Button>
      </div>
      <div className="flex items-center justify-between gap-1">
        {coins.map((coin, i) => (
          <button
            key={coin}
            type="button"
            aria-label={coin === 100 ? "One dollar" : `${coin} cents`}
            onClick={() => {
              setPaid([...paid, coin])
              if (total + coin === PRICE) onDone()
            }}
            className={cn("grid shrink-0 place-items-center rounded-full border-2 border-foreground/70 bg-card text-xs font-semibold tabular-nums transition-[scale,background-color] hover:bg-chart-2/40 active:scale-90 motion-reduce:transition-none", focus)}
            style={{ width: 52 - i * 4.5, height: 52 - i * 4.5 }}
          >
            {coin === 100 ? "$1" : coin}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">{total > PRICE ? "Too much. Take it back." : total === PRICE ? "Exactly right." : `${PRICE - total} cents missing`}</p>
    </Lesson>
  )
}

const points = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"]
const names = ["north", "north-east", "east", "south-east", "south", "south-west", "west", "north-west"]

export function Compass({ done, onDone, className }: Task) {
  const [at, setAt] = React.useState(1)
  return (
    <Lesson subject="Maps" task="The wind comes from the west. Turn the flag" done={done} className={className}>
      <div role="group" aria-label="Compass" className="relative mx-auto my-auto aspect-square w-full max-w-44">
        <span aria-hidden className="absolute inset-[22%] rounded-full border border-foreground/40 bg-card" />
        <span aria-hidden className="absolute inset-[22%] transition-[rotate] duration-300 ease-out motion-reduce:transition-none" style={{ rotate: `${at * 45}deg` }}>
          <svg viewBox="-50 -50 100 100" className="size-full overflow-visible"><path d="M0 26V-38" strokeWidth="4" className="stroke-foreground" /><path d="M0 -44 10 -24H-10Z" className="fill-destructive" /><circle r="5" className="fill-foreground" /></svg>
        </span>
        {points.map((point, i) => {
          const angle = (i / 8) * Math.PI * 2
          return (
            <button
              key={point}
              type="button"
              aria-pressed={at === i}
              aria-label={`To the ${names[i]}`}
              onClick={() => {
                setAt(i)
                if (i === 2) onDone()
              }}
              className={cn("absolute grid size-8 -translate-1/2 place-items-center rounded-md text-xs font-semibold transition-colors", focus, at === i ? "bg-foreground text-background" : "hover:bg-muted")}
              style={{ left: `${(50 + Math.sin(angle) * 43).toFixed(2)}%`, top: `${(50 - Math.cos(angle) * 43).toFixed(2)}%` }}
            >
              {point}
            </button>
          )
        })}
      </div>
    </Lesson>
  )
}
