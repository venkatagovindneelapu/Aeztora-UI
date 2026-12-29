"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

type SpotlightTone = "brand" | "foreground" | `chart-${1 | 2 | 3 | 4 | 5}`

const AREA = "spotlight-area"

/** Put this around several boxes with a Spotlight each. They then share one light, and it crosses the gaps. */
function SpotlightArea({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot={AREA} className={cn("relative", className)} {...props} />
}

const SOFT = "radial-gradient(closest-side, var(--spotlight) 0%, color-mix(in oklab, var(--spotlight) 62%, transparent) 28%, color-mix(in oklab, var(--spotlight) 24%, transparent) 56%, color-mix(in oklab, var(--spotlight) 6%, transparent) 80%, transparent 100%)"

/**
 * Light that follows the pointer over its parent. The parent needs `relative`, and what stands on it needs `relative` too.
 * It also moves to the thing that has keyboard focus.
 */
function Spotlight({
  tone = "brand",
  strength = 0.16,
  size = 420,
  edge = true,
  rest,
  className,
  style,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  tone?: SpotlightTone
  /** How bright the surface gets, from 0 to 1. The edge is always clearer. */
  strength?: number
  /** Width of the light in px. */
  size?: number
  /** Lights the edge of the box as well. */
  edge?: boolean
  /** Where the light waits, as parts of the box: { x: 0.5, y: 0 } is the middle of the top. Left out, it is dark until the pointer comes. */
  rest?: { x: number; y: number }
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const restX = rest?.x
  const restY = rest?.y

  React.useEffect(() => {
    const layer = ref.current
    const parent = layer?.parentElement
    if (!layer || !parent) return
    const area = parent.closest<HTMLElement>(`[data-slot=${AREA}]`) ?? parent
    let frame = 0
    let at = { x: 0, y: 0 }

    const write = () => {
      frame = 0
      const box = layer.getBoundingClientRect()
      const lit = layer.dataset.lit
      const first = lit === undefined && restX === undefined
      // Coming in from outside, the light starts where the pointer is instead of flying across.
      if (first) layer.style.setProperty("--spotlight-ease", "0ms")
      layer.style.setProperty("--spotlight-x", `${at.x - box.left}px`)
      layer.style.setProperty("--spotlight-y", `${at.y - box.top}px`)
      if (first) {
        void layer.offsetWidth
        layer.style.removeProperty("--spotlight-ease")
      }
      layer.dataset.lit = ""
    }
    const aim = (x: number, y: number) => {
      at = { x, y }
      frame ||= requestAnimationFrame(write)
    }
    const move = (event: PointerEvent) => aim(event.clientX, event.clientY)
    const focus = (event: FocusEvent) => {
      const target = event.target as HTMLElement
      if (!target.matches(":focus-visible")) return
      const box = target.getBoundingClientRect()
      aim(box.left + box.width / 2, box.top + box.height / 2)
    }
    const leave = () => {
      cancelAnimationFrame(frame)
      frame = 0
      delete layer.dataset.lit
      if (restX === undefined) return
      layer.style.removeProperty("--spotlight-x")
      layer.style.removeProperty("--spotlight-y")
    }
    area.addEventListener("pointermove", move, { passive: true })
    area.addEventListener("pointerleave", leave)
    area.addEventListener("pointercancel", leave)
    area.addEventListener("focusin", focus)
    area.addEventListener("focusout", leave)
    return () => {
      cancelAnimationFrame(frame)
      area.removeEventListener("pointermove", move)
      area.removeEventListener("pointerleave", leave)
      area.removeEventListener("pointercancel", leave)
      area.removeEventListener("focusin", focus)
      area.removeEventListener("focusout", leave)
    }
  }, [restX, restY])

  const beam = (width: number) => (
    <span className="absolute top-0 left-0 size-0 transition-transform duration-(--spotlight-ease,180ms) ease-out [transform:translate(var(--spotlight-x),var(--spotlight-y))] motion-reduce:duration-0">
      <span className="absolute rounded-full" style={{ width, height: width, left: -width / 2, top: -width / 2, background: SOFT }} />
    </span>
  )

  return (
    <div
      ref={ref}
      aria-hidden
      data-slot="spotlight"
      data-rest={rest ? "" : undefined}
      className={cn(
        "pointer-events-none absolute inset-0 @container-size rounded-[inherit] opacity-0 transition-opacity duration-300 data-lit:opacity-100 data-rest:opacity-100",
        className
      )}
      style={
        {
          "--spotlight": `var(--${tone})`,
          ...(rest && { "--spotlight-x": `${rest.x * 100}cqw`, "--spotlight-y": `${rest.y * 100}cqh` }),
          ...style,
        } as React.CSSProperties
      }
      {...props}
    >
      <span className="absolute inset-0 overflow-hidden rounded-[inherit]" style={{ opacity: strength }}>
        {beam(size)}
      </span>
      {edge && (
        <span
          className="absolute -inset-px overflow-hidden rounded-[inherit] p-px"
          style={{ mask: "linear-gradient(black 0 0) content-box exclude, linear-gradient(black 0 0)", opacity: Math.min(1, strength * 4 + 0.2) }}
        >
          {beam(size * 0.8)}
        </span>
      )}
    </div>
  )
}

export { Spotlight, SpotlightArea }
