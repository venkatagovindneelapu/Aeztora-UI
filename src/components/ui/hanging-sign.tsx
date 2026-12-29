"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

/**
 * A sign on two strings that swings from its nail: when it appears, when the pointer brushes past, and when it is pulled.
 * Give it a `back` and it turns over. With reduced motion it hangs still.
 */
function HangingSign({
  back,
  turned = false,
  drop = 48,
  swing = 7,
  signClassName,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** What stands on the other side. */
  back?: React.ReactNode
  /** Shows the other side. */
  turned?: boolean
  /** Length of the strings, in px. */
  drop?: number
  /** How far it swings when it appears, in degrees. 0 lets it hang still until someone touches it. */
  swing?: number
  /** Classes for both sides of the sign. */
  signClassName?: string
}) {
  const root = React.useRef<HTMLDivElement>(null)
  const arm = React.useRef<HTMLDivElement>(null)
  const hit = React.useRef<(push: number) => void>(() => {})

  React.useEffect(() => {
    const box = root.current
    const swinging = arm.current
    if (!box || !swinging || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let angle = 0
    let speed = 0
    let frame = 0
    let last = 0
    let held: { from: number } | null = null
    let before: { x: number; time: number } | null = null

    const step = (now: number) => {
      const time = Math.min(0.032, (now - last) / 1000)
      last = now
      if (!held) {
        // A pendulum: pulled back to the middle, and a little slower with every swing.
        speed += (-angle * 38 - speed * 1.5) * time
        angle += speed * time
      }
      swinging.style.rotate = `${angle.toFixed(3)}deg`
      const rests = !held && Math.abs(angle) < 0.03 && Math.abs(speed) < 0.1
      if (rests) swinging.style.rotate = ""
      frame = rests ? 0 : requestAnimationFrame(step)
    }
    const wake = () => {
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(step)
    }
    hit.current = (push) => {
      speed = Math.max(-150, Math.min(150, speed + push))
      wake()
    }

    const angleTo = (event: PointerEvent) => {
      const place = box.getBoundingClientRect()
      return (Math.atan2(place.left + place.width / 2 - event.clientX, Math.max(20, event.clientY - place.top)) * 180) / Math.PI
    }
    const down = (event: PointerEvent) => {
      if (event.button || event.pointerType === "touch") return
      held = { from: angleTo(event) - angle }
      speed = 0
    }
    const move = (event: PointerEvent) => {
      if (held) {
        const next = Math.max(-40, Math.min(40, angleTo(event) - held.from))
        speed = (next - angle) * 20
        angle = next
        wake()
      } else if (before && event.pointerType !== "touch") {
        // Brushing past below the nail pushes it along.
        const pace = (event.clientX - before.x) / Math.max(8, event.timeStamp - before.time)
        hit.current(-Math.max(-5, Math.min(5, pace * 5)))
      }
      before = { x: event.clientX, time: event.timeStamp }
    }
    const leave = () => {
      before = null
    }
    const drop = () => {
      held = null
    }
    const sight = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        sight.disconnect()
        if (swing) hit.current(swing * 6.2)
      },
      { threshold: 0.5 }
    )
    sight.observe(box)
    swinging.addEventListener("pointerdown", down)
    window.addEventListener("pointermove", move)
    window.addEventListener("pointerup", drop)
    swinging.addEventListener("pointerleave", leave)
    // Only the sign itself feels a pointer that passes.
    const outside = (event: PointerEvent) => {
      if (!held && !swinging.contains(event.target as Node)) before = null
    }
    window.addEventListener("pointermove", outside, true)
    return () => {
      cancelAnimationFrame(frame)
      sight.disconnect()
      swinging.style.rotate = ""
      swinging.removeEventListener("pointerdown", down)
      swinging.removeEventListener("pointerleave", leave)
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointermove", outside, true)
      window.removeEventListener("pointerup", drop)
    }
  }, [swing])

  const first = React.useRef(turned)
  React.useEffect(() => {
    if (first.current === turned) return
    first.current = turned
    hit.current(turned ? 46 : -46)
  }, [turned])

  const side = cn("border bg-card shadow-floating backface-hidden", signClassName)
  return (
    <div ref={root} data-slot="hanging-sign" data-turned={turned ? "" : undefined} className={cn("relative w-fit select-none", className)} {...props}>
      <div ref={arm} data-slot="hanging-sign-arm" className="origin-top will-change-[rotate]">
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="block w-full overflow-visible stroke-foreground/45" style={{ height: drop }} fill="none">
          <path d="M8 100L50 0L92 100" strokeWidth={1.25} vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="perspective-midrange">
          <div className={cn("grid transition-transform duration-700 ease-[cubic-bezier(0.3,1.3,0.5,1)] transform-3d motion-reduce:transition-none", turned && "rotate-y-180")}>
            <div data-slot="hanging-sign-front" aria-hidden={turned} inert={turned} className={cn(side, "col-start-1 row-start-1")}>{children}</div>
            {back ? <div data-slot="hanging-sign-back" aria-hidden={!turned} inert={!turned} className={cn(side, "col-start-1 row-start-1 rotate-y-180")}>{back}</div> : null}
          </div>
        </div>
      </div>
      <span aria-hidden data-slot="hanging-sign-nail" className="absolute top-0 left-1/2 size-2 -translate-1/2 rounded-full bg-foreground ring-2 ring-background" />
    </div>
  )
}

export { HangingSign }
