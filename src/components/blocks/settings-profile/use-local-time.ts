import * as React from "react"

const everyMinute = (notify: () => void) => {
  const timer = setInterval(notify, 5000)
  return () => clearInterval(timer)
}

/** The time in another city, such as "14:05". Empty on the server, so the page hydrates cleanly. */
export function useLocalTime(zone: string) {
  const minute = React.useSyncExternalStore(
    everyMinute,
    () => Math.floor(Date.now() / 60_000),
    () => 0
  )
  if (!minute) return ""
  return new Date(minute * 60_000).toLocaleTimeString("en-GB", {
    timeZone: zone,
    hour: "2-digit",
    minute: "2-digit",
  })
}
