import * as React from "react"
import { cn } from "@/lib/utils"

type GrainTone = "foreground" | "background" | "brand" | "brand-foreground" | "primary-foreground"

/** One small tile of noise that repeats without a seam. Only its transparency varies, so the colour comes from the theme. */
const tile = (size: number, soft: boolean) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'><filter id='n' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='${soft ? 0.55 : 0.85}' numOctaves='${soft ? 3 : 2}' seed='7' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  3.4 0 0 0 -1.35'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`
  )}")`

/** Film grain that fills its parent. The parent needs `relative`. It stands still and costs nothing after the first drawing. */
function Grain({
  tone = "foreground",
  strength = 0.18,
  size = 220,
  soft = false,
  blend = "normal",
  className,
  style,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** The colour of the specks. */
  tone?: GrainTone
  /** From 0 to 1. */
  strength?: number
  /** Side of one tile in px. A larger tile repeats less often. */
  size?: number
  /** Larger, softer specks, like rough paper. */
  soft?: boolean
  /** `overlay` keeps the dark and light parts of a photo as they are. */
  blend?: "normal" | "overlay" | "soft-light" | "multiply"
}) {
  const mask = tile(size, soft)
  return (
    <div
      aria-hidden
      data-slot="grain"
      className={cn("pointer-events-none absolute inset-0 rounded-[inherit] select-none", className)}
      style={{
        background: `var(--${tone})`,
        maskImage: mask,
        maskSize: `${size}px ${size}px`,
        mixBlendMode: blend,
        opacity: strength,
        ...style,
      }}
      {...props}
    />
  )
}

export { Grain }
