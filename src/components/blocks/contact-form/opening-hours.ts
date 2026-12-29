"use client"

import * as React from "react"

const OPENS = 9
const CLOSES = 17

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 30_000)
  return () => clearInterval(timer)
}

/** Reads the clock where the workshop is, not where the visitor is. */
function read() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    hour: "2-digit",
    hour12: false,
    timeZone: "Europe/London",
  }).formatToParts(new Date())
  const get = (type: string) => parts.find((part) => part.type === type)?.value
  const weekend = ["Sat", "Sun"].includes(get("weekday") ?? "")
  const hour = Number(get("hour"))
  return !weekend && hour >= OPENS && hour < CLOSES ? "open" : "closed"
}

/** Whether someone picks up the phone right now. `null` until the page is in a browser. */
export function useOpenNow() {
  return React.useSyncExternalStore(subscribe, read, () => null)
}
