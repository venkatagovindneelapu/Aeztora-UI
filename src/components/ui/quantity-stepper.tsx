"use client"

import * as React from "react"
import { AnimatePresence, motion, useAnimationControls } from "motion/react"
import { MinusIcon, PlusIcon, Trash2Icon } from "lucide-react"
import { cva, type VariantProps } from "class-variance-authority"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

const quantityStepperVariants = cva(
  "group/stepper relative inline-flex w-fit items-stretch rounded-lg border border-input bg-background shadow-control select-none has-[[role=spinbutton]:focus-visible]:border-ring has-[[role=spinbutton]:focus-visible]:ring-3 has-[[role=spinbutton]:focus-visible]:ring-ring/50 data-disabled:opacity-50 dark:bg-input/30",
  {
    variants: {
      size: {
        sm: "h-7 text-[0.8rem] [--side:--spacing(7)]",
        default: "h-8 text-sm [--side:--spacing(8)]",
        lg: "h-10 text-base [--side:--spacing(10)]",
      },
    },
    defaultVariants: { size: "default" },
  }
)

/** Pause before each repeat while a button is held: slow at first, then faster and faster. */
const pace = (turn: number) => Math.max(45, 220 - turn * 22)

/** Plus and minus around a number, made for carts. Hold a button to go faster, or type while the number has focus. */
function QuantityStepper({
  value,
  defaultValue = 1,
  onValueChange,
  onRemove,
  min = 1,
  max = 99,
  step = 1,
  maxNote,
  label = "Quantity",
  size = "default",
  disabled = false,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue" | "children"> &
  VariantProps<typeof quantityStepperVariants> & {
    /** The quantity. Use with `onValueChange`. */
    value?: number
    defaultValue?: number
    onValueChange?: (value: number) => void
    /** With this, minus becomes a bin at the lowest number and calls it. */
    onRemove?: () => void
    min?: number
    max?: number
    /** How much one press adds or takes away. */
    step?: number
    /** A short reason that shows when people reach `max`, such as "Only 6 left". */
    maxNote?: React.ReactNode
    /** Names the control for screen readers. */
    label?: string
    disabled?: boolean
  }) {
  const [inner, setInner] = React.useState(defaultValue)
  const [direction, setDirection] = React.useState(1)
  const [showNote, setShowNote] = React.useState(false)
  const current = value ?? inner
  const calm = useReducedMotion()
  const nudge = useAnimationControls()
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const typed = React.useRef({ text: "", at: 0 })
  const onBin = React.useRef(false)

  React.useEffect(() => () => clearTimeout(timer.current), [])

  /** Moves from a known number to the next one and gives back where it landed. */
  function go(from: number, to: number) {
    const next = Math.min(max, Math.max(min, to))
    if (to > max || next === max) setShowNote(true)
    else setShowNote(false)
    if (next === from) {
      if (!calm && to !== from)
        void nudge.start({
          x: [0, to > from ? 4 : -4, 0],
          transition: { duration: 0.25 },
        })
      return next
    }
    setDirection(next > from ? 1 : -1)
    setInner(next)
    onValueChange?.(next)
    return next
  }

  function hold(by: number) {
    let at = go(current, current + by)
    let turn = 0
    const again = () => {
      const next = go(at, at + by)
      if (next === at) return
      at = next
      turn += 1
      timer.current = setTimeout(again, pace(turn))
    }
    timer.current = setTimeout(again, 420)
  }

  const letGo = () => clearTimeout(timer.current)

  function onKeyDown(event: React.KeyboardEvent) {
    const to = {
      ArrowUp: current + step,
      ArrowRight: current + step,
      ArrowDown: current - step,
      ArrowLeft: current - step,
      PageUp: current + step * 10,
      PageDown: current - step * 10,
      Home: min,
      End: max,
    }[event.key]
    if (to !== undefined) {
      event.preventDefault()
      go(current, to)
      return
    }
    if (!/^\d$/.test(event.key)) return
    // Digits typed soon after each other belong to one number.
    const last = typed.current
    const text = (event.timeStamp - last.at < 900 ? last.text : "") + event.key
    typed.current = { text, at: event.timeStamp }
    go(current, Number(text))
  }

  const removes = onRemove !== undefined && current <= min
  const button =
    "flex w-(--side) shrink-0 cursor-default touch-manipulation items-center justify-center text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:z-1 focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-accent disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-3.5 group-data-[size=lg]/stepper:[&_svg]:size-4"
  return (
    <div
      data-slot="quantity-stepper"
      className={cn("relative inline-flex w-fit flex-col", className)}
      {...props}
    >
      <motion.div
        role="group"
        aria-label={label}
        data-size={size}
        data-disabled={disabled || undefined}
        animate={nudge}
        className={quantityStepperVariants({ size })}
      >
        <button
          type="button"
          aria-label={removes ? "Remove" : "One less"}
          disabled={disabled || (!onRemove && current <= min)}
          className={cn(
            button,
            "rounded-l-lg",
            removes && "hover:bg-destructive/10 hover:text-destructive"
          )}
          onPointerUp={letGo}
          onPointerLeave={letGo}
          onPointerCancel={letGo}
          onPointerDown={(event) => {
            onBin.current = removes
            if (!removes && event.button === 0) hold(-step)
          }}
          onClick={(event) => {
            // The press that brought the number down to the lowest one must not remove the line as well.
            if (removes && (event.detail === 0 || onBin.current)) onRemove?.()
            else if (event.detail === 0) go(current, current - step)
          }}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={removes ? "bin" : "minus"}
              initial={calm ? false : { scale: 0.4, rotate: -30, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={calm ? undefined : { scale: 0.4, rotate: 30, opacity: 0 }}
              transition={{ type: "spring", duration: 0.3, bounce: 0.3 }}
            >
              {removes ? <Trash2Icon /> : <MinusIcon />}
            </motion.span>
          </AnimatePresence>
        </button>
        <div
          role="spinbutton"
          tabIndex={disabled ? -1 : 0}
          aria-label={label}
          aria-valuenow={current}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-disabled={disabled || undefined}
          onKeyDown={disabled ? undefined : onKeyDown}
          className="relative grid min-w-(--side) place-items-center overflow-hidden border-x border-input px-2 font-medium tabular-nums outline-none"
        >
          {/* Holds the width of the largest number, so the control never grows. */}
          <span aria-hidden className="invisible col-start-1 row-start-1">
            {max}
          </span>
          <AnimatePresence initial={false} custom={direction}>
            <motion.span
              key={current}
              custom={direction}
              className="col-start-1 row-start-1"
              variants={{
                from: (way: number) => (calm ? { opacity: 1 } : { y: way * 16, opacity: 0 }),
                here: { y: 0, opacity: 1 },
                gone: (way: number) => (calm ? { opacity: 0 } : { y: way * -16, opacity: 0 }),
              }}
              initial="from"
              animate="here"
              exit="gone"
              transition={{ type: "spring", duration: calm ? 0 : 0.28, bounce: 0.15 }}
            >
              {current}
            </motion.span>
          </AnimatePresence>
        </div>
        <button
          type="button"
          aria-label="One more"
          disabled={disabled}
          aria-disabled={current >= max || undefined}
          className={cn(button, "rounded-r-lg aria-disabled:opacity-40")}
          onPointerDown={(event) => {
            if (event.button === 0) hold(step)
          }}
          onPointerUp={letGo}
          onPointerLeave={letGo}
          onPointerCancel={letGo}
          // A click without a pointer comes from the keyboard or a screen reader.
          onClick={(event) => {
            if (event.detail === 0) go(current, current + step)
          }}
        >
          <PlusIcon />
        </button>
      </motion.div>
      <span aria-live="polite" className="contents">
        <AnimatePresence>
          {maxNote && showNote && current >= max ? (
            <motion.span
              data-slot="quantity-stepper-note"
              initial={calm ? false : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="absolute top-full right-0 mt-1.5 text-xs whitespace-nowrap text-warning"
            >
              {maxNote}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </span>
    </div>
  )
}

export { QuantityStepper, quantityStepperVariants }
