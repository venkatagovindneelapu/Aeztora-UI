"use client"

import * as React from "react"

/** Counts down in seconds. `restart` sets it back to the start. */
export function useCountdown(seconds: number) {
  const [left, setLeft] = React.useState(seconds)
  const running = left > 0

  React.useEffect(() => {
    if (!running) return
    const timer = setInterval(
      () => setLeft((now) => Math.max(0, now - 1)),
      1000
    )
    return () => clearInterval(timer)
  }, [running])

  return { left, restart: () => setLeft(seconds) }
}

/** 28 gives "0:28". */
export function clock(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`
}
