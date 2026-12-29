"use client"

import * as React from "react"
import { ChevronsLeftRightIcon } from "lucide-react"
import { animate, motion, useInView, useMotionTemplate, useMotionValue, useTransform } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"
import { lines, skills, sound } from "./data"
import { LetterLine, TwoSided } from "./letter-line"

export function FeaturesNoteWipe() {
  const sheet = React.useRef<HTMLDivElement>(null)
  const [marked, setMarked] = React.useState<string | null>(null)
  const [at, setAt] = React.useState(50)
  const calm = useReducedMotion()
  const seen = useInView(sheet, { once: true, amount: 0.4 })

  // The cut is a place on the sheet. Lines have a margin, so they get it measured from their own left edge.
  const cut = useMotionValue(50)
  const left = useMotionTemplate`${cut}%`
  const inner = useTransform(cut, (value) => `calc((${value} / 100) * (100% + 2 * var(--edge)) - var(--edge))`)

  React.useEffect(() => {
    if (!seen || calm) return
    // Shows once what the line does, then stops in the middle.
    const run = animate(cut, [50, 82, 34, 50], { duration: 2.6, ease: "easeInOut" })
    return () => run.stop()
  }, [seen, calm, cut])

  const move = (value: number) => {
    const next = Math.min(100, Math.max(0, value))
    cut.stop()
    cut.set(next)
    setAt(Math.round(next))
  }
  const follow = (event: React.PointerEvent) => {
    const box = sheet.current!.getBoundingClientRect()
    move(((event.clientX - box.left) / box.width) * 100)
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <h2 className="mx-auto max-w-3xl text-center font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Say it on the way to the car. Sign it at your desk.</h2>
      <p className="mx-auto mt-4 max-w-lg text-center text-pretty text-muted-foreground">Quillon turns what a vet mutters between two patients into a letter. Drag the line to compare them.</p>

      <div className="mt-12">
        <motion.div
          ref={sheet}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            follow(event)
          }}
          onPointerMove={(event) => event.currentTarget.hasPointerCapture(event.pointerId) && follow(event)}
          style={{ "--cut": inner } as unknown as React.CSSProperties}
          className="relative cursor-ew-resize touch-pan-y overflow-hidden rounded-xl bg-muted py-8 shadow-overlay ring-1 ring-foreground/10 select-none [--edge:--spacing(5)] [--paper-ink:var(--foreground)] sm:py-14 sm:[--edge:--spacing(14)] dark:[--paper-ink:var(--background)]"
        >
          {/* The letter is on white paper in both themes. */}
          <motion.div aria-hidden style={{ left }} className="absolute inset-y-0 right-0 bg-card dark:bg-foreground" />
          <TwoSided
            className="mb-6 sm:mb-10"
            spoken={
              <div>
                <p className="text-sm font-medium">Spoken</p>
                <p className="text-sm text-muted-foreground">Tuesday 17:42, 1 min 24 s</p>
                <div aria-hidden className="mt-4 flex h-10 items-center justify-between">
                  {sound.map((level, index) => (
                    <span key={index} style={{ height: `${level * 100}%` }} className="w-0.5 bg-muted-foreground/60 max-sm:even:hidden" />
                  ))}
                </div>
              </div>
            }
            written={
              <div className="flex h-full flex-col items-end text-right">
                <p className="font-heading text-lg font-semibold tracking-tight sm:text-2xl">Harrow Road Vets</p>
                <p className="text-sm opacity-65">22 Harrow Road, Bristol</p>
                <p className="mt-auto text-sm opacity-65">2 March 2027</p>
              </div>
            }
          />
          {lines.map((line) => (
            <LetterLine key={line.id} {...line} marked={marked} />
          ))}
          <TwoSided
            className="mt-6 sm:mt-10"
            spoken={<p className="font-mono text-xs text-muted-foreground">End of recording.</p>}
            written={
              <div className="flex flex-col items-end text-right">
                <svg aria-hidden viewBox="0 0 150 44" className="h-11 w-37.5 text-brand">
                  <path d="M6 32C16 4 27 2 25 16 23 30 12 40 10 34 8 27 28 21 35 23 44 25 34 36 42 33 50 30 50 20 55 22 59 24 51 34 58 33 67 31 70 6 77 8 82 10 68 33 76 34 85 34 88 20 93 22 97 24 90 33 97 33 107 33 116 26 144 20" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
                </svg>
                <p className="mt-1 text-sm font-medium">Carys Penhale, surgeon</p>
              </div>
            }
          />
          <motion.div style={{ left }} className="absolute inset-y-0 z-1 w-px bg-brand">
            <span className="absolute top-1/2 left-1/2 grid h-11 w-6 -translate-1/2 place-items-center rounded-md bg-brand text-brand-foreground shadow-floating has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
              <ChevronsLeftRightIcon aria-hidden className="size-4" />
              <input
                type="range"
                aria-label="Dividing line between the spoken notes and the letter"
                aria-valuetext={`${at} percent spoken notes, ${100 - at} percent letter`}
                value={at}
                onChange={(event) => move(Number(event.target.value))}
                className="pointer-events-none absolute inset-0 opacity-0"
              />
            </span>
          </motion.div>
        </motion.div>
      </div>

      <div className="mt-10 grid gap-x-8 sm:grid-cols-3">
        {skills.map((skill) => (
          <button
            key={skill.id}
            type="button"
            aria-pressed={marked === skill.id}
            onClick={() => setMarked(marked === skill.id ? null : skill.id)}
            className="group border-t py-5 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:border-brand"
          >
            <span className="flex items-center gap-2 font-medium">
              <span aria-hidden className={cn("h-4 w-1.5 bg-foreground/20 transition-colors group-hover:bg-brand/60", marked === skill.id && "bg-brand")} />
              {skill.title}
            </span>
            <span className="mt-2 block text-sm leading-6 text-pretty text-muted-foreground">{skill.text}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
