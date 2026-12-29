"use client"

import * as React from "react"
import { useInView } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { satellites } from "./data"

export const steps = 120

/** One pass across the sky. It loops slowly, waits while someone looks closer, and can be scrubbed. */
export function usePass() {
  const ref = React.useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.2 })
  const still = useReducedMotion()
  const [id, setId] = React.useState(satellites[0].id)
  const [step, setStep] = React.useState(74)
  const [paused, setPaused] = React.useState(false)
  const [held, setHeld] = React.useState(false)
  const [seconds, setSeconds] = React.useState(0)
  const [minutes, setMinutes] = React.useState(6)
  const [booked, setBooked] = React.useState<string[]>([])

  const satellite = satellites.find((item) => item.id === id) ?? satellites[0]
  const running = inView && !still && !paused && !held

  React.useEffect(() => {
    if (!running) return
    const timer = setInterval(() => setStep((now) => (now + 1) % (steps + 1)), 400)
    return () => clearInterval(timer)
  }, [running])

  React.useEffect(() => {
    if (!inView) return
    const timer = setInterval(() => setSeconds((now) => now + 1), 1000)
    return () => clearInterval(timer)
  }, [inView])

  const pass = {
    satellite,
    step,
    part: step / steps,
    paused: paused || Boolean(still),
    minutes: Math.min(minutes, satellite.minutes),
    /** Seconds until the satellite comes up. Starts again after the pass. */
    left: satellite.next - (seconds % satellite.next),
    booked: booked.includes(id),
    choose: (next: string) => {
      setId(next)
      setStep(still ? 74 : 12)
    },
    scrub: (next: number) => {
      setPaused(true)
      setStep(next)
    },
    setPaused,
    setHeld,
    setMinutes,
    book: () =>
      setBooked((now) => (now.includes(id) ? now.filter((item) => item !== id) : [...now, id])),
  }

  return [ref, pass] as const
}

export type Pass = ReturnType<typeof usePass>[1]
