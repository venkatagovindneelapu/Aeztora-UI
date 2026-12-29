"use client"

import * as React from "react"

/** The id of the part that is being read: the last one whose top has passed the upper third of the screen. */
export function useReading(ids: string[]) {
  const [reading, setReading] = React.useState(ids[0])

  React.useEffect(() => {
    let frame = 0
    const read = () => {
      frame = 0
      const line = window.innerHeight * 0.35
      const passed = ids.filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < line)
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      const last = document.getElementById(ids[ids.length - 1])
      const lastInView = last ? last.getBoundingClientRect().top < window.innerHeight : false
      setReading(atEnd && lastInView && window.scrollY > 0 ? ids[ids.length - 1] : (passed.at(-1) ?? ids[0]))
    }
    const later = () => {
      if (!frame) frame = requestAnimationFrame(read)
    }
    later()
    window.addEventListener("scroll", later, { passive: true })
    window.addEventListener("resize", later)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", later)
      window.removeEventListener("resize", later)
    }
  }, [ids])

  return reading
}
