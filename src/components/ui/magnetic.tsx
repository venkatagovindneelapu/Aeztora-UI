"use client"

import * as React from "react"
import { motion, useSpring, useTransform, type MotionValue } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

const SPRING = { stiffness: 260, damping: 18, mass: 0.5 }
const PullContext = React.createContext<{ x: MotionValue<number>; y: MotionValue<number> } | null>(null)

/** Draws what is inside toward the pointer. It only answers a mouse or a pen, and stands still for people who ask for less movement. */
function Magnetic({
  strength = 0.3,
  reach = 24,
  className,
  children,
  ...props
}: React.ComponentProps<"span"> & {
  /** How much of the way it follows, from 0 to 1. */
  strength?: number
  /** How far outside its edge it already answers, in px. */
  reach?: number
}) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const reduceMotion = useReducedMotion()
  const x = useSpring(0, SPRING)
  const y = useSpring(0, SPRING)

  React.useEffect(() => {
    const box = ref.current
    if (!box || reduceMotion) return
    let held = false
    // One listener on the page, because the area is larger than the thing and must not cover its neighbours.
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return
      const area = box.getBoundingClientRect()
      const across = event.clientX - (area.left + area.width / 2)
      const down = event.clientY - (area.top + area.height / 2)
      const inside = Math.abs(across) < area.width / 2 + reach && Math.abs(down) < area.height / 2 + reach
      if (!inside && !held) return
      held = inside
      x.set(inside ? across * strength : 0)
      y.set(inside ? down * strength : 0)
    }
    const rest = () => {
      held = false
      x.set(0)
      y.set(0)
    }
    window.addEventListener("pointermove", move, { passive: true })
    document.documentElement.addEventListener("pointerleave", rest)
    return () => {
      window.removeEventListener("pointermove", move)
      document.documentElement.removeEventListener("pointerleave", rest)
      rest()
    }
  }, [reduceMotion, reach, strength, x, y])

  const pull = React.useMemo(() => ({ x, y }), [x, y])
  return (
    <span ref={ref} data-slot="magnetic" className={cn("inline-block", className)} {...props}>
      <PullContext value={pull}>
        <motion.span className="block" style={{ x, y }}>
          {children}
        </motion.span>
      </PullContext>
    </span>
  )
}

/** A part inside that moves a little further, such as the label of a button. */
function MagneticPart({ depth = 0.5, className, children }: { /** How much further, compared with the whole. */ depth?: number; className?: string; children: React.ReactNode }) {
  const pull = React.useContext(PullContext)
  if (!pull) return <span className={className}>{children}</span>
  return <MovingPart pull={pull} depth={depth} className={className}>{children}</MovingPart>
}

function MovingPart({ pull, depth, className, children }: { pull: { x: MotionValue<number>; y: MotionValue<number> }; depth: number; className?: string; children: React.ReactNode }) {
  const x = useTransform(pull.x, (at) => at * depth)
  const y = useTransform(pull.y, (at) => at * depth)
  return (
    <motion.span data-slot="magnetic-part" className={cn("inline-flex items-center gap-1.5", className)} style={{ x, y }}>
      {children}
    </motion.span>
  )
}

export { Magnetic, MagneticPart }
