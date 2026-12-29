"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Lesson } from "./lesson"

const questions = [
  { words: "Set the clock to a quarter to four", minutes: 225 },
  { words: "Now set it to twenty past nine", minutes: 560 },
  { words: "And to five to one", minutes: 55 + 12 * 60 },
]
const FULL = 12 * 60
const words = (minutes: number) => `${Math.floor(minutes / 60) || 12}:${String(minutes % 60).padStart(2, "0")}`

/** Turn the long hand. The short one follows it, as on a real clock. */
export function ClockTask({ done, onDone, className }: { done: boolean; onDone: () => void; className?: string }) {
  const [round, setRound] = React.useState(0)
  const [time, setTime] = React.useState(130)
  const face = React.useRef<SVGSVGElement>(null)
  const question = questions[round]
  const right = time === question.minutes % FULL

  const set = (next: number) => {
    const clean = ((next % FULL) + FULL) % FULL
    setTime(clean)
    if (clean === question.minutes % FULL) onDone()
  }
  const follow = (event: React.PointerEvent) => {
    const box = face.current?.getBoundingClientRect()
    if (!box) return
    const angle = Math.atan2(event.clientX - box.x - box.width / 2, box.y + box.height / 2 - event.clientY)
    const minute = (Math.round((angle / (Math.PI * 2)) * 12) * 5 + 60) % 60
    // Past the twelve the hour goes on, or back.
    let way = minute - (time % 60)
    if (way > 30) way -= 60
    if (way < -30) way += 60
    if (way) set(time + way)
  }

  return (
    <Lesson subject="Time" task={question.words} done={done} className={className}>
      <svg
        ref={face}
        viewBox="-100 -100 200 200"
        role="slider"
        tabIndex={0}
        aria-label="Clock"
        aria-valuemin={0}
        aria-valuemax={FULL - 5}
        aria-valuenow={time}
        aria-valuetext={words(time)}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId)
          follow(event)
        }}
        onPointerMove={(event) => event.currentTarget.hasPointerCapture(event.pointerId) && follow(event)}
        onKeyDown={(event) => {
          const step = { ArrowUp: 5, ArrowRight: 5, ArrowDown: -5, ArrowLeft: -5, PageUp: 60, PageDown: -60 }[event.key]
          if (!step) return
          event.preventDefault()
          set(time + step)
        }}
        className="mx-auto my-auto w-full max-w-[21rem] cursor-grab touch-none rounded-full outline-none select-none focus-visible:ring-3 focus-visible:ring-ring active:cursor-grabbing"
      >
        <circle r="97" className="fill-card stroke-foreground" strokeWidth="2.5" />
        {Array.from({ length: 60 }, (_, i) => <line key={i} y1={-92} y2={i % 5 ? -88 : -83} transform={`rotate(${i * 6})`} strokeWidth={i % 5 ? 0.8 : 2.4} className="stroke-foreground" />)}
        {Array.from({ length: 12 }, (_, i) => {
          const angle = ((i + 1) / 12) * Math.PI * 2
          return <text key={i} x={(Math.sin(angle) * 71).toFixed(2)} y={(-Math.cos(angle) * 71 + 6).toFixed(2)} textAnchor="middle" className="fill-foreground font-heading text-[17px] font-semibold">{i + 1}</text>
        })}
        <g style={{ rotate: `${time / 2}deg` }} className="transition-[rotate] duration-150 motion-reduce:transition-none"><line y1="10" y2="-42" strokeWidth="7" className="stroke-foreground" /></g>
        <g style={{ rotate: `${(time % 60) * 6}deg` }}><line y1="14" y2="-74" strokeWidth="4" className="stroke-brand" /><circle cy="-74" r="6" className="fill-brand" /></g>
        <circle r="5" className="fill-foreground" />
      </svg>
      <div className="mt-4 flex h-8 items-center justify-between gap-3">
        <p className="font-mono text-sm tabular-nums">{words(time)}</p>
        {right && round < questions.length - 1 && <Button size="sm" variant="outline" onClick={() => setRound(round + 1)}>One more</Button>}
      </div>
    </Lesson>
  )
}
