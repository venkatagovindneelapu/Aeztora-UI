"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { motion, useMotionValue, useSpring, useTransform } from "motion/react"
import { cn } from "@/lib/utils"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

const guaranteeSealVariants = cva("relative inline-grid shrink-0 place-items-center select-none", {
  variants: {
    variant: {
      line: "text-foreground",
      ink: "text-primary-foreground [--seal-fill:var(--primary)]",
    },
  },
  defaultVariants: { variant: "line" },
})

/** A closed wave around a circle, like the engraving on a banknote. */
function wave(radius: number, height: number, count: number, shift: number) {
  const steps = count * 10
  let path = ""
  for (let i = 0; i < steps; i++) {
    const angle = (i / steps) * Math.PI * 2
    const r = radius + height * Math.sin(angle * count + shift)
    path += `${i ? "L" : "M"}${(100 + r * Math.cos(angle)).toFixed(1)} ${(100 + r * Math.sin(angle)).toFixed(1)}`
  }
  return `${path}Z`
}

// Four waves, each a quarter behind the last one, weave into the edge.
const EDGE = [0, 1, 2, 3].map((part) => wave(91, 5, 36, (part * Math.PI) / 2))
const INNER = [0, 1, 2, 3].map((part) => wave(57, 2.6, 30, (part * Math.PI) / 2))
const BODY = wave(91, 5, 36, 0)

/** A round seal for a promise. The words run along the edge, your number stands in the middle. */
function GuaranteeSeal({
  text,
  repeat = 2,
  label,
  size = 176,
  variant = "line",
  style,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof guaranteeSealVariants> & {
    /** The words along the edge. */
    text: string
    /** How often the words stand on the circle. Short texts need more. */
    repeat?: number
    /** What screen readers hear in place of the drawing. */
    label: string
    /** Width and height in px. */
    size?: number
  }) {
  const id = React.useId()
  const reduceMotion = useReducedMotion()
  const last = React.useRef<number | null>(null)
  const target = useMotionValue(0)
  const turn = useSpring(target, { stiffness: 40, damping: 14 })
  const back = useTransform(turn, (angle) => angle * -0.6)

  const follow = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion) return
    const box = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - box.x - box.width / 2
    const y = event.clientY - box.y - box.height / 2
    const angle = (Math.atan2(y, x) * 180) / Math.PI
    if (last.current !== null) {
      // The short way round, so passing the left side does not spin it back.
      const step = ((angle - last.current + 540) % 360) - 180
      target.set(target.get() + step)
    }
    last.current = angle
  }

  return (
    <div
      role="img"
      aria-label={label}
      data-slot="guarantee-seal"
      data-variant={variant}
      style={{ width: size, height: size, ...style }}
      onPointerMove={follow}
      onPointerLeave={() => {
        last.current = null
      }}
      className={cn(guaranteeSealVariants({ variant }), className)}
      {...props}
    >
      <motion.svg
        aria-hidden
        viewBox="0 0 200 200"
        className="absolute inset-0 size-full overflow-visible"
        style={{ rotate: turn }}
      >
        <path d={BODY} className="fill-(--seal-fill,var(--card))" />
        <g fill="none" stroke="currentColor" strokeWidth="0.7" className="opacity-65">
          {EDGE.map((path) => (
            <path key={path} d={path} />
          ))}
        </g>
        <circle cx="100" cy="100" r="84" fill="none" stroke="currentColor" strokeWidth="0.8" className="opacity-50" />
        <path id={id} d="M100 100m-71.5 0a71.5 71.5 0 1 1 143 0a71.5 71.5 0 1 1 -143 0" fill="none" />
        <text className="fill-current font-mono text-[10.5px] font-medium uppercase">
          <textPath href={`#${id}`} textLength={445} lengthAdjust="spacing">
            {Array.from({ length: repeat }, () => `${text} \u2022 `).join("")}
          </textPath>
        </text>
      </motion.svg>
      <motion.svg
        aria-hidden
        viewBox="0 0 200 200"
        className="absolute inset-0 size-full overflow-visible"
        style={{ rotate: back }}
      >
        <g fill="none" stroke="currentColor" strokeWidth="0.6" className="opacity-65">
          {INNER.map((path) => (
            <path key={path} d={path} />
          ))}
        </g>
      </motion.svg>
      <div aria-hidden data-slot="guarantee-seal-center" className="relative grid place-items-center text-center leading-none">
        {children}
      </div>
    </div>
  )
}

/** The number in the middle. Its size follows the seal. */
function GuaranteeSealValue({
  unit,
  className,
  children,
  ...props
}: React.ComponentProps<"span"> & {
  /** The word under the number, such as "days". */
  unit?: React.ReactNode
}) {
  return (
    <span data-slot="guarantee-seal-value" className={cn("grid justify-items-center", className)} {...props}>
      <span className="font-heading text-[2.75em] leading-[0.95] font-semibold tracking-tighter tabular-nums">{children}</span>
      {unit ? <span className="font-mono text-[0.6875em] tracking-widest uppercase">{unit}</span> : null}
    </span>
  )
}

export { GuaranteeSeal, GuaranteeSealValue, guaranteeSealVariants }
