"use client"

import * as React from "react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

type EffectTone =
  | "brand"
  | "foreground"
  | "chart-1"
  | "chart-2"
  | "chart-3"
  | "chart-4"
  | "chart-5"

type EffectFrame = {
  ctx: CanvasRenderingContext2D
  /** Size in CSS px. The canvas is already scaled, so draw in these units. */
  width: number
  height: number
  /** Seconds it has been moving. It stands still while the canvas is off screen. */
  time: number
  /** Seconds since the last frame. */
  delta: number
  /** The tone as the browser knows it, for fillStyle and strokeStyle. */
  colour: string
  /** The same colour as red, green and blue from 0 to 255, for image data. */
  rgb: [number, number, number]
  /** Follows the pointer softly. `power` is 0 while it is away and 1 while it is here. */
  pointer: { x: number; y: number; power: number }
  /** True for the one drawing people get who ask for less movement. */
  still: boolean
}

// Every canvas on the page shares one loop. It ends when none of them is on screen.
const running = new Set<(now: number) => void>()
let request = 0
function tick(now: number) {
  running.forEach((run) => run(now))
  request = running.size ? requestAnimationFrame(tick) : 0
}
function join(run: (now: number) => void) {
  running.add(run)
  request ||= requestAnimationFrame(tick)
  return () => void running.delete(run)
}

/** Lets the browser turn any colour, such as oklch, into three plain numbers. */
function toRgb(colour: string): [number, number, number] {
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = 1
  const ctx = canvas.getContext("2d", { willReadFrequently: true })
  if (!ctx) return [128, 128, 128]
  ctx.fillStyle = colour
  ctx.fillRect(0, 0, 1, 1)
  const [red, green, blue] = ctx.getImageData(0, 0, 1, 1).data
  return [red, green, blue]
}

/**
 * A canvas that fills its parent and calls `draw` for each frame. The parent needs `relative`.
 * It is drawn once when it is still, and stops by itself off screen and in a hidden tab.
 */
function EffectCanvas({
  draw,
  tone = "brand",
  paused = false,
  start = 6,
  fps = 60,
  scale,
  pixels,
  ref: outerRef,
  className,
  style,
  ...props
}: Omit<React.ComponentProps<"canvas">, "children" | "width" | "height"> & {
  /** Draws one frame. Keep it in useCallback, or outside the component. */
  draw: (frame: EffectFrame) => void
  /** The theme colour handed to `draw`. It follows a change of theme. */
  tone?: EffectTone
  /** Holds the picture as it is. */
  paused?: boolean
  /** The moment in seconds that the first and the still picture show. */
  start?: number
  /** The most frames per second. Slow effects look the same at 30. */
  fps?: number
  /** Canvas pixels per CSS px. Left out, it is as sharp as the screen, up to 2. */
  scale?: number
  /** For soft light: about how many pixels to draw in all, however large the canvas is. 20000 is cheap. */
  pixels?: number
}) {
  const ref = React.useRef<HTMLCanvasElement>(null)
  const latest = React.useRef(draw)
  const time = React.useRef(start)
  const redraw = React.useRef<(() => void) | null>(null)
  const reduceMotion = useReducedMotion()
  const still = paused || reduceMotion

  React.useEffect(() => {
    latest.current = draw
    redraw.current?.()
  }, [draw])

  React.useEffect(() => {
    const canvas = ref.current
    const parent = canvas?.parentElement
    const ctx = canvas?.getContext("2d")
    if (!canvas || !parent || !ctx) return

    let width = 0
    let height = 0
    let ratio = 1
    let colour = ""
    let rgb: EffectFrame["rgb"] = [128, 128, 128]
    let last = 0
    let checked = 0
    let onScreen = false
    let leave: (() => void) | null = null
    let here = false
    const target = { x: 0, y: 0 }
    const pointer = { x: 0, y: 0, power: 0 }

    const readColour = () => {
      const next = getComputedStyle(canvas).color
      if (next === colour) return false
      colour = next
      rgb = toRgb(next)
      return true
    }
    const paint = (delta: number) => {
      if (!width || !height) return
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      ctx.globalAlpha = 1
      ctx.clearRect(0, 0, width, height)
      latest.current({ ctx, width, height, time: time.current, delta, colour, rgb, pointer, still })
    }
    const run = (now: number) => {
      const passed = now - last
      if (last && passed < 1000 / fps - 4) return
      const delta = last ? Math.min(passed / 1000, 0.1) : 0
      last = now
      if (now - checked > 600) {
        checked = now
        readColour()
      }
      time.current += delta
      const pull = 1 - Math.exp(-delta * 9)
      pointer.x += (target.x - pointer.x) * pull
      pointer.y += (target.y - pointer.y) * pull
      pointer.power += ((here ? 1 : 0) - pointer.power) * (1 - Math.exp(-delta * 5))
      paint(delta)
    }
    const update = () => {
      if (onScreen && !still) {
        if (leave) return
        last = 0
        leave = join(run)
      } else {
        leave?.()
        leave = null
      }
    }

    readColour()
    redraw.current = () => void (leave || paint(0))
    const size = new ResizeObserver(() => {
      width = canvas.clientWidth
      height = canvas.clientHeight
      const sharp = Math.min(window.devicePixelRatio || 1, 2)
      ratio = scale ?? (pixels ? Math.min(1, Math.sqrt(pixels / Math.max(1, width * height))) : sharp)
      canvas.width = Math.max(1, Math.round(width * ratio))
      canvas.height = Math.max(1, Math.round(height * ratio))
      paint(0)
    })
    size.observe(canvas)
    const sight = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      update()
    })
    sight.observe(canvas)
    const theme = new MutationObserver(() => {
      if (readColour()) redraw.current?.()
    })
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style", "data-theme"] })

    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect()
      target.x = ((event.clientX - box.left) / box.width) * width
      target.y = ((event.clientY - box.top) / box.height) * height
      if (!here && pointer.power < 0.05) Object.assign(pointer, target)
      here = true
    }
    const away = () => {
      here = false
    }
    parent.addEventListener("pointermove", move, { passive: true })
    parent.addEventListener("pointerleave", away)
    parent.addEventListener("pointercancel", away)

    return () => {
      leave?.()
      redraw.current = null
      size.disconnect()
      sight.disconnect()
      theme.disconnect()
      parent.removeEventListener("pointermove", move)
      parent.removeEventListener("pointerleave", away)
      parent.removeEventListener("pointercancel", away)
    }
  }, [still, fps, scale, pixels, tone])

  const setRef = React.useCallback(
    (canvas: HTMLCanvasElement | null) => {
      ref.current = canvas
      if (typeof outerRef === "function") return outerRef(canvas)
      if (outerRef) outerRef.current = canvas
    },
    [outerRef]
  )

  return (
    <canvas
      ref={setRef}
      aria-hidden
      data-slot="effect-canvas"
      data-tone={tone}
      className={cn("pointer-events-none absolute inset-0 size-full rounded-[inherit] select-none", className)}
      style={{ color: `var(--${tone})`, ...style }}
      {...props}
    />
  )
}

export { EffectCanvas }
export type { EffectFrame, EffectTone }
