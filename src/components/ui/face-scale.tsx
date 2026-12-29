"use client"

import * as React from "react"
import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"
import { AnimatePresence, motion } from "motion/react"
import { cn } from "@/lib/utils"

import { useReducedMotion } from "@/hooks/use-reduced-motion"

type FaceStep = {
  value: string
  /** The word for this step, such as "Good". */
  label: string
}

const mix = (from: number, to: number, share: number) => from + (to - from) * share

/** The lines of a face for a mood from 0 (unhappy) to 1 (delighted). Every mood has the same points, so one turns into the next. */
function faceLines(mood: number) {
  const smile = (mood - 0.5) * 2
  const open = Math.max(0, (mood - 0.7) / 0.3)
  const corner = mix(63, 58, (smile + 1) / 2)
  const upper = corner + smile * 13 * (1 - open * 0.75)
  const lower = corner + smile * 13 + open * 14
  const squint = Math.max(0, (mood - 0.75) * 4)
  const lid = (x: number) => `M${x - 5} ${41 + squint * 2} Q${x} ${41 - squint * 7} ${x + 5} ${41 + squint * 2}`
  const frown = Math.max(0, -smile)
  return {
    mouth: `M32 ${corner} Q50 ${upper} 68 ${corner} Q50 ${lower} 32 ${corner} Z`,
    left: lid(36),
    right: lid(64),
    leftBrow: `M29 ${mix(30, 31, frown)} L42 ${mix(28, 26 - frown, frown)}`,
    rightBrow: `M71 ${mix(30, 31, frown)} L58 ${mix(28, 26 - frown, frown)}`,
    frown,
    eyeHeight: mix(4.4, 0.1, Math.min(1, squint)),
    squint: Math.min(1, squint),
  }
}

/** One drawn face. `mood` goes from 0 to 1. Without a mood it waits, with a straight mouth. */
function MoodFace({ mood, className, ...props }: Omit<React.ComponentProps<"svg">, "children"> & { mood?: number }) {
  const calm = useReducedMotion()
  const lines = faceLines(mood ?? 0.5)
  const move = calm ? { duration: 0 } : { type: "spring" as const, stiffness: 260, damping: 20 }
  const tint =
    mood === undefined
      ? "var(--muted-foreground)"
      : mood < 0.5
        ? `color-mix(in oklab, var(--warning) ${mood * 200}%, var(--destructive))`
        : `color-mix(in oklab, var(--success) ${(mood - 0.5) * 200}%, var(--warning))`

  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden data-slot="mood-face" className={cn("size-24 transition-[color] duration-200", className)} style={{ color: tint }} {...props}>
      <circle cx="50" cy="50" r="46" fill="currentColor" fillOpacity="0.13" stroke="currentColor" strokeWidth="2.5" />
      <g className="text-foreground" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        {[36, 64].map((x) => (
          <motion.ellipse key={x} cx={x} cy="41" rx="3.4" fill="currentColor" stroke="none" initial={false} animate={{ ry: lines.eyeHeight, opacity: 1 - lines.squint }} transition={calm ? move : { duration: 0.15 }} />
        ))}
        <motion.path initial={false} animate={{ d: lines.left, opacity: lines.squint }} transition={move} />
        <motion.path initial={false} animate={{ d: lines.right, opacity: lines.squint }} transition={move} />
        <motion.path strokeWidth="3" initial={false} animate={{ d: lines.leftBrow, opacity: lines.frown }} transition={move} />
        <motion.path strokeWidth="3" initial={false} animate={{ d: lines.rightBrow, opacity: lines.frown }} transition={move} />
        <motion.path fill="currentColor" initial={false} animate={{ d: lines.mouth }} transition={move} />
      </g>
    </svg>
  )
}

function FaceScale({
  steps,
  value,
  defaultValue,
  onValueChange,
  variant = "single",
  invert = false,
  waiting = "Not answered yet",
  disabled = false,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
  /** From the lowest to the highest. Three to eleven steps work well. */
  steps: FaceStep[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** `single` draws one large face that changes. `row` draws a face for every step. */
  variant?: "single" | "row"
  /** The first step is the happy one, as on a pain scale. */
  invert?: boolean
  /** The words under the face before there is an answer. */
  waiting?: string
  disabled?: boolean
}) {
  const id = React.useId()
  const calm = useReducedMotion()
  const [inner, setInner] = React.useState(defaultValue)
  const [preview, setPreview] = React.useState<string | null>(null)
  const chosen = value ?? inner
  const index = steps.findIndex((step) => step.value === (preview ?? chosen))
  const moodOf = (at: number) => (invert ? 1 - at / (steps.length - 1) : at / (steps.length - 1))
  const word = steps[index]?.label ?? waiting

  const group = {
    value: chosen ?? "",
    disabled,
    onValueChange: (next: unknown) => {
      setInner(String(next))
      onValueChange?.(String(next))
    },
    "aria-label": props["aria-label"],
    "aria-labelledby": props["aria-labelledby"],
  }

  if (variant === "row") {
    return (
      <div data-slot="face-scale" className={cn("w-full", disabled && "opacity-50", className)} {...props} role={undefined} aria-label={undefined} aria-labelledby={undefined}>
        <RadioGroup {...group} className="flex">
          {steps.map((step, at) => (
            <Radio.Root
              key={step.value}
              value={step.value}
              className="group/face relative flex min-w-0 flex-1 flex-col items-center gap-1.5 rounded-lg px-1 py-2 text-center text-xs text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-checked:font-medium data-checked:text-foreground"
            >
              <MoodFace
                mood={moodOf(at)}
                className={cn(
                  "size-9 transition-[scale,opacity,filter] duration-200 ease-out group-hover/face:scale-110 group-hover/face:opacity-100 group-data-checked/face:scale-115 motion-reduce:transition-none",
                  chosen !== undefined && chosen !== step.value && "opacity-45"
                )}
              />
              <span className="w-full truncate">{step.label}</span>
              {chosen === step.value ? (
                <motion.span layoutId={`${id}-mark`} transition={calm ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 36 }} className="absolute inset-x-3 -bottom-px h-0.5 bg-foreground" />
              ) : null}
            </Radio.Root>
          ))}
        </RadioGroup>
      </div>
    )
  }

  return (
    <div data-slot="face-scale" className={cn("grid w-full justify-items-center gap-3", disabled && "opacity-50", className)} {...props} role={undefined} aria-label={undefined} aria-labelledby={undefined}>
      <MoodFace mood={index < 0 ? undefined : moodOf(index)} className="size-28" />
      <div aria-hidden className="relative h-7 w-full overflow-hidden text-center">
        <AnimatePresence initial={false}>
          <motion.span
            key={word}
            className={cn("absolute inset-0 truncate font-heading text-lg font-semibold tracking-tight", index < 0 && "font-normal text-muted-foreground")}
            initial={{ opacity: 0, y: calm ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: calm ? 0 : -14 }}
            transition={{ duration: calm ? 0 : 0.18 }}
          >
            {word}
          </motion.span>
        </AnimatePresence>
      </div>
      <RadioGroup {...group} className="relative flex w-full" onPointerLeave={() => setPreview(null)}>
        <span aria-hidden className="absolute top-1/2 h-px -translate-y-1/2 bg-foreground/20" style={{ left: `${50 / steps.length}%`, right: `${50 / steps.length}%` }} />
        {steps.map((step) => (
          <Radio.Root
            key={step.value}
            value={step.value}
            aria-label={step.label}
            onPointerEnter={(event) => event.pointerType === "mouse" && setPreview(step.value)}
            className="group/stop relative grid h-10 flex-1 cursor-pointer place-items-center outline-none"
          >
            <span className="size-2.5 rounded-full bg-background ring-1 ring-foreground/40 transition-transform duration-150 group-hover/stop:scale-140 group-hover/stop:ring-foreground motion-reduce:transition-none" />
            {chosen === step.value ? (
              <motion.span
                layoutId={`${id}-knob`}
                transition={calm ? { duration: 0 } : { type: "spring", stiffness: 480, damping: 32 }}
                className="absolute size-5 rounded-full bg-primary shadow-raised ring-4 ring-background group-focus-visible/stop:outline-3 group-focus-visible/stop:outline-offset-4 group-focus-visible/stop:outline-ring/60"
              />
            ) : (
              <span className="absolute size-5 rounded-full group-focus-visible/stop:ring-3 group-focus-visible/stop:ring-ring/50" />
            )}
          </Radio.Root>
        ))}
      </RadioGroup>
      <div aria-hidden className="-mt-3 flex w-full justify-between text-xs text-muted-foreground">
        <span>{steps[0].label}</span>
        <span>{steps[steps.length - 1].label}</span>
      </div>
    </div>
  )
}

export { FaceScale, MoodFace, type FaceStep }
