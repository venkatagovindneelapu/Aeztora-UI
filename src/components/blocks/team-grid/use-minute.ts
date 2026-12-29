"use client"

import * as React from "react"

const MINUTE = 60_000

function subscribe(onChange: () => void) {
  // Look every few seconds, so the clock turns close to the real minute.
  const timer = setInterval(onChange, 5_000)
  return () => clearInterval(timer)
}

/** The current minute. `null` on the server, which can't know when the page will be read. */
export function useMinute() {
  return React.useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / MINUTE) * MINUTE,
    () => null
  )
}
