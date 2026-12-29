"use client"

import * as React from "react"
import { useMotionValue, useScroll, useTransform } from "motion/react"

/** Height of the bar and width of the name once it is small, in pixels. */
const BAR = 64
const SMALL = 112

/** Ties the size of the name to the scroll. It is done at the moment the page reaches the bar. */
export function useShrink(space: React.RefObject<HTMLElement | null>) {
  const { scrollY } = useScroll()
  const width = useMotionValue(1000)
  const height = useMotionValue(260)

  React.useEffect(() => {
    const box = space.current
    if (!box) return
    const measure = () => {
      width.set(box.offsetWidth)
      height.set(box.offsetHeight)
    }
    const watch = new ResizeObserver(measure)
    watch.observe(box)
    return () => watch.disconnect()
  }, [space, width, height])

  // 0 while the name is full size, 1 when it is a logo.
  const part = useTransform(() => Math.min(1, Math.max(0, scrollY.get() / height.get())))
  const scale = useTransform(() => 1 + (SMALL / width.get() - 1) * part.get())
  const y = useTransform(() => {
    const rest = (BAR - (SMALL / 1000) * 262) / 2
    return BAR + (rest - BAR) * part.get()
  })
  const line = useTransform(part, [0.9, 1], [0, 1])
  const words = useTransform(part, [0, 0.35], [1, 0])

  return { scale, y, line, words }
}
