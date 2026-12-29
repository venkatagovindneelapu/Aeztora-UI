"use client"

import * as React from "react"
import { EffectCanvas, type EffectFrame, type EffectTone } from "@/components/ui/effect-canvas"

type DotOptions = { gap: number; size: number; reach: number; react: "push" | "pull" | "light"; wave: number; speed: number; base: number; strength: number }

/** Dots of the same brightness are drawn in one go, so a large field stays cheap. */
const SHADES = 10

function createDots({ gap, size, reach, react, wave, speed, base, strength }: DotOptions) {
  const shades: number[][] = Array.from({ length: SHADES + 1 }, () => [])
  return ({ ctx, width, height, time, colour, pointer }: EffectFrame) => {
    shades.forEach((shade) => (shade.length = 0))
    const columns = Math.ceil(width / gap) + 1
    const rows = Math.ceil(height / gap) + 1
    const left = (width - (columns - 1) * gap) / 2
    const top = (height - (rows - 1) * gap) / 2
    const t = time * speed
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        let x = left + column * gap
        let y = top + row * gap
        const swell = Math.sin(x * 0.009 + t * 0.7) + Math.sin(y * 0.013 - t * 0.5 + x * 0.004) + Math.sin((x + y) * 0.006 + t * 0.4)
        let light = wave * Math.max(0, swell / 3) ** 1.5
        if (pointer.power > 0.01) {
          const across = x - pointer.x
          const down = y - pointer.y
          const far = Math.hypot(across, down)
          if (far < reach) {
            const near = (1 - far / reach) ** 2 * pointer.power
            light += near
            if (react !== "light" && far > 0.5) {
              // Pulled dots stop short of the pointer, so they never land on each other.
              const move = react === "push" ? near * gap * 1.5 : -Math.min(near * gap * 1.6, far * 0.55)
              x += (across / far) * move
              y += (down / far) * move
            }
          }
        }
        const lit = Math.min(1, light)
        shades[Math.round(lit * SHADES)].push(x, y, size * (1 + lit * 1.1))
      }
    }
    ctx.fillStyle = colour
    shades.forEach((shade, index) => {
      if (!shade.length) return
      ctx.globalAlpha = (base + (1 - base) * (index / SHADES)) * strength
      ctx.beginPath()
      for (let i = 0; i < shade.length; i += 3) {
        ctx.moveTo(shade[i] + shade[i + 2], shade[i + 1])
        ctx.arc(shade[i], shade[i + 1], shade[i + 2], 0, Math.PI * 2)
      }
      ctx.fill()
    })
  }
}

/** Dots that answer the pointer. Put it first inside a parent with `relative`. */
function DotField({
  gap = 20,
  size = 1.2,
  reach = 150,
  react = "push",
  wave = 0.9,
  speed = 1,
  base = 0.3,
  strength = 1,
  tone = "brand",
  ...props
}: Omit<React.ComponentProps<typeof EffectCanvas>, "draw" | "scale" | "pixels" | "fps"> & {
  tone?: EffectTone
  /** Distance between two dots in px. */
  gap?: number
  /** Radius of a dot at rest in px. */
  size?: number
  /** How far around the pointer dots answer, in px. */
  reach?: number
  /** What the dots do when the pointer is near. */
  react?: "push" | "pull" | "light"
  /** Brightness of the slow wave that runs through the field. 0 keeps it quiet. */
  wave?: number
  speed?: number
  /** Brightness of a dot at rest, from 0 to 1. */
  base?: number
  /** Brightness of everything, from 0 to 1. */
  strength?: number
}) {
  const draw = React.useMemo(
    () => createDots({ gap, size, reach, react, wave, speed, base, strength }),
    [gap, size, reach, react, wave, speed, base, strength]
  )
  return <EffectCanvas data-slot="dot-field" draw={draw} tone={tone} {...props} />
}

export { DotField }
