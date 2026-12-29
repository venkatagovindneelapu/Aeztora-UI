"use client"

import * as React from "react"

import { length } from "./transcript"

/** A clock that behaves like an audio element. Swap it for a real one: `time`, `seek` and `toggle` stay the same. */
export function useTape(startAt = 0) {
  const [time, setTime] = React.useState(startAt)
  const [playing, setPlaying] = React.useState(false)
  const [speed, setSpeed] = React.useState(1)

  React.useEffect(() => {
    if (!playing) return
    let frame = 0
    let last = performance.now()
    const tick = (now: number) => {
      const step = ((now - last) / 1000) * speed
      last = now
      setTime((value) => {
        if (value + step < length) return value + step
        setPlaying(false)
        return length
      })
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [playing, speed])

  return {
    time,
    playing,
    speed,
    setSpeed,
    seek: (to: number) => setTime(Math.min(Math.max(to, 0), length)),
    toggle: () => {
      if (!playing && time >= length) setTime(0)
      setPlaying(!playing)
    },
  }
}
