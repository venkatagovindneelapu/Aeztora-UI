"use client"

import * as React from "react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

/**
 * An endless row that is pushed by scrolling: faster when people scroll fast, backwards when they scroll up.
 * It can be thrown by hand too. With reduced motion it is a plain row to swipe.
 */
function ScrollBelt({
  drift = 24,
  push = 0.6,
  reverse = false,
  lean = 0,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Pixels per second when nobody scrolls. 0 lets it stand still. It rests under the pointer. */
  drift?: number
  /** How strongly scrolling moves it. 1 is as many pixels as the page moves. */
  push?: number
  /** Travels the other way. Use it for every second row. */
  reverse?: boolean
  /** Leans the row into the movement, up to this many degrees. */
  lean?: number
}) {
  const root = React.useRef<HTMLDivElement>(null)
  const row = React.useRef<HTMLDivElement>(null)
  const [copies, setCopies] = React.useState(2)
  const calm = useReducedMotion()

  React.useEffect(() => {
    const view = root.current
    const belt = row.current
    const first = belt?.firstElementChild
    if (!view || !belt || !first || calm) return

    let length = 0
    let at = 0
    let speed = 0
    let way = -1
    let last = 0
    let frame = 0
    let rests = false
    let seen = false
    let held: { x: number; time: number } | null = null
    const spots = new WeakMap<EventTarget, number>()
    const direction = reverse ? -1 : 1

    const draw = (now: number) => {
      const step = Math.min(0.05, (now - last) / 1000)
      last = now
      speed *= Math.exp(-step * 3.2)
      if (!held) at += (speed + (rests ? 0 : way * drift * direction)) * step
      if (length) at = ((at % length) - length) % length
      const tilt = lean ? Math.max(-lean, Math.min(lean, -speed / 60)) : 0
      belt.style.transform = `translate3d(${at.toFixed(2)}px, 0, 0) skewX(${tilt.toFixed(2)}deg)`
      frame = seen && (drift || held || Math.abs(speed) > 1) ? requestAnimationFrame(draw) : 0
    }
    const wake = () => {
      if (frame || !seen) return
      last = performance.now()
      frame = requestAnimationFrame(draw)
    }

    const sizes = new ResizeObserver(() => {
      length = first.getBoundingClientRect().width
      if (length) setCopies(Math.ceil(view.clientWidth / length) + 1)
    })
    sizes.observe(view)
    sizes.observe(first)
    const sight = new IntersectionObserver(([entry]) => {
      seen = Boolean(entry?.isIntersecting)
      wake()
    })
    sight.observe(view)

    const onScroll = (event: Event) => {
      const box = event.target
      if (!box || (box instanceof Element && !box.contains(view))) return
      const top = box instanceof Element ? box.scrollTop : window.scrollY
      const moved = top - (spots.get(box) ?? top)
      spots.set(box, top)
      if (!moved) return
      way = moved > 0 ? -1 : 1
      speed = Math.max(-2400, Math.min(2400, speed - moved * push * 3.2 * direction))
      wake()
    }
    // Remember where every box stands before it moves for the first time.
    for (let up: Element | null = view; up; up = up.parentElement) spots.set(up, up.scrollTop)
    spots.set(document, window.scrollY)

    const grab = (event: PointerEvent) => {
      if (event.pointerType === "touch" || event.button) return
      held = { x: event.clientX, time: event.timeStamp }
      speed = 0
      wake()
    }
    const pull = (event: PointerEvent) => {
      if (!held) return
      const moved = event.clientX - held.x
      const time = Math.max(1, event.timeStamp - held.time)
      if (!view.hasPointerCapture(event.pointerId) && Math.abs(moved) > 3) view.setPointerCapture(event.pointerId)
      at += moved
      speed = speed * 0.6 + (moved / time) * 1000 * 0.4
      held = { x: event.clientX, time: event.timeStamp }
    }
    const drop = () => {
      if (held && speed) way = speed * direction > 0 ? 1 : -1
      held = null
      wake()
    }
    const rest = (event: Event) => {
      rests = event.type === "pointerenter" || event.type === "focusin"
    }

    window.addEventListener("scroll", onScroll, { capture: true, passive: true })
    view.addEventListener("pointerdown", grab)
    view.addEventListener("pointermove", pull)
    for (const name of ["pointerup", "pointercancel"] as const) view.addEventListener(name, drop)
    for (const name of ["pointerenter", "pointerleave", "focusin", "focusout"]) view.addEventListener(name, rest)
    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      sight.disconnect()
      belt.style.transform = ""
      window.removeEventListener("scroll", onScroll, { capture: true })
      view.removeEventListener("pointerdown", grab)
      view.removeEventListener("pointermove", pull)
      for (const name of ["pointerup", "pointercancel"] as const) view.removeEventListener(name, drop)
      for (const name of ["pointerenter", "pointerleave", "focusin", "focusout"]) view.removeEventListener(name, rest)
    }
  }, [calm, drift, push, reverse, lean])

  return (
    <div
      ref={root}
      data-slot="scroll-belt"
      tabIndex={calm ? 0 : undefined}
      className={cn("relative w-full min-w-0 select-none", calm ? "overflow-x-auto [scrollbar-width:thin]" : "cursor-grab overflow-hidden active:cursor-grabbing", className)}
      {...props}
    >
      <div ref={row} data-slot="scroll-belt-row" className="flex w-max will-change-transform">
        {Array.from({ length: calm ? 1 : copies }, (_, copy) => (
          <div key={copy} aria-hidden={copy > 0} inert={copy > 0} className="flex shrink-0 items-center">
            {children}
          </div>
        ))}
      </div>
    </div>
  )
}

export { ScrollBelt }
