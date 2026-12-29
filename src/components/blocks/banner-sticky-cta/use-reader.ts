"use client"

import * as React from "react"

/** True between two marks: the first has left over the top, the second has not come into view yet. */
export function useBetween(first: React.RefObject<HTMLElement | null>, last: React.RefObject<HTMLElement | null>) {
  const [between, setBetween] = React.useState(false)

  React.useEffect(() => {
    let passed = false
    let ended = false
    const watch = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const above = entry.boundingClientRect.top < 0
        if (entry.target === first.current) passed = !entry.isIntersecting && above
        else ended = entry.isIntersecting || above
      }
      setBetween(passed && !ended)
    })
    if (first.current) watch.observe(first.current)
    if (last.current) watch.observe(last.current)
    return () => watch.disconnect()
  }, [first, last])

  return between
}

/** Which child of a list sits on the middle line of the window. */
export function useCurrent(list: React.RefObject<HTMLElement | null>) {
  const [current, setCurrent] = React.useState(0)

  React.useEffect(() => {
    const items = [...(list.current?.children ?? [])]
    const watch = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((item) => item.isIntersecting)
        if (entry) setCurrent(items.indexOf(entry.target))
      },
      { rootMargin: "-50% 0px -50% 0px" }
    )
    items.forEach((item) => watch.observe(item))
    return () => watch.disconnect()
  }, [list])

  return current
}
