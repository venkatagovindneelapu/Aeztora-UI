"use client"

import * as React from "react"

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange)
  return () => window.removeEventListener("hashchange", onChange)
}

/** The part of the address after `#`. Empty on the server, so the page hydrates cleanly. */
export function useHash() {
  return React.useSyncExternalStore(
    subscribe,
    () => window.location.hash.slice(1),
    () => ""
  )
}
