"use client"

import * as React from "react"

/** Seconds until something may be done again. Your server should keep the same limit. */
export function useWait(seconds: number) {
  const [left, setLeft] = React.useState(0)
  const running = left > 0

  React.useEffect(() => {
    if (!running) return
    const tick = setInterval(() => setLeft((value) => Math.max(0, value - 1)), 1000)
    return () => clearInterval(tick)
  }, [running])

  return { left, share: left / seconds, start: () => setLeft(seconds) }
}
